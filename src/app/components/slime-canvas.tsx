// src/components/background/SlimeCanvas.tsx
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { SlimeSim } from "@/app/lib/slime/SlimeSim";
import { defaultSettings, type SlimeSettings } from "@/app/lib/slime/SlimeSettings";
import { FOCUS_EVENT, type FocusDetail } from "@/app/lib/slime/Dish";

// settings is optional. Anything you leave out uses the defaults in SlimeSettings.ts.
// Changing it while mounted updates the running simulation.
export default function SlimeCanvas({ settings }: { settings?: Partial<SlimeSettings> }) {
  const clipRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const showingRef = useRef(true); // whether any of the slime's windows is on screen
  const pathname = usePathname();
  const simRef = useRef<SlimeSim | null>(null);

  // Always holds the latest settings, so the effect below can read them without re-running.
  const settingsRef = useRef<Partial<SlimeSettings> | undefined>(settings);
  // Compare by content, because an inline object is new on every render.
  const settingsKey = JSON.stringify(settings ?? {});

  // Cut the slime off outside its windows (data-slime-window: the two banners and the name), so there's
  // none behind the rest of the page to flash through when a busy computer draws the page late. The
  // clip is in page coordinates, so it scrolls with the page without waiting for this code, and
  // only changes when the other end of the page comes near. If that's late, the banner is
  // plain paper for a moment. It uses the old clip property because that cuts off a fixed
  // element with a plain rectangle; clip-path would need a mask drawn, which could itself be late
  useEffect(() => {
    const clip = clipRef.current!;
    const update = () => {
      const boxes = [...document.querySelectorAll("[data-slime-window]")].map((el) => el.getBoundingClientRect());
      if (boxes.length < 2) return;
      const last = boxes.pop()!;
      const top = boxes[0].top;
      const bottom = Math.max(...boxes.map((box) => box.bottom));
      const firstShows = bottom > 0;
      const lastShows = last.top < window.innerHeight;
      showingRef.current = firstShows || lastShows;
      const nearLast = last.top < window.innerHeight * 2 && !firstShows;
      // On a page short enough to show both ends at once, everything between them too
      const from = nearLast ? last.top : top;
      const to = nearLast || (firstShows && lastShows) ? last.bottom + 200 : bottom; // past the end, for phones' address bars
      const origin = clip.getBoundingClientRect().top;
      const rect = `rect(${Math.round(from - origin)}px, 100vw, ${Math.round(to - origin)}px, 0px)`;
      if (clip.style.clip !== rect) clip.style.clip = rect;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  // Refs are written in an effect, not during render. This one is declared first,
  // so it runs before the effects below read the ref.
  useEffect(() => {
    settingsRef.current = settings;
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = hostRef.current!;

    // Sets the simulation going. Returns what undoes it
    const begin = () => {
      // A fresh canvas per mount, because dispose() loses the context for good.
      const canvas = document.createElement("canvas");
      canvas.style.display = "block";
      host.appendChild(canvas);

      let sim: SlimeSim;
      try {
        sim = new SlimeSim(canvas, host.clientWidth, host.clientHeight, settingsRef.current ?? undefined);
      } catch {
        canvas.remove(); // no WebGL2, or no graphics card: the page background shows instead
        return () => {};
      }
      simRef.current = sim;

      // Follow the container's size straight away, carrying the slime over, and redraw before the
      // browser paints. Waiting for a resize to settle would leave the old picture stretched meanwhile.
      // The observer fires at most once a frame, so a window drag costs a texture copy per frame
      const observer = new ResizeObserver(() => {
        if (host.clientWidth > 0 && host.clientHeight > 0) {
          sim.resize(host.clientWidth, host.clientHeight);
          sim.redraw();
        }
      });
      observer.observe(host);

      // Tell the simulation what the page covers, so starfish sit only where they can be seen.
      // Mark an element data-slime-cover to keep starfish out from behind it, or
      // data-slime-cover="column" for content that scrolls: it covers its full width from the top
      // of the screen to the bottom, since scrolling moves it over every height. Measured twice
      // a second, which also catches resizes and page changes.
      const measureCovers = () => {
        const boxes = [...document.querySelectorAll<HTMLElement>("[data-slime-cover]")].map((el) => {
          const r = el.getBoundingClientRect();
          return el.dataset.slimeCover === "column"
            ? { left: r.left, right: r.right, top: 0, bottom: host.clientHeight }
            : { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
        });
        sim.setCovers(boxes, host.clientWidth, host.clientHeight);

        // The petri dish fills the element marked data-slime-dish, a circle inside its box
        const dish = document.querySelector<HTMLElement>("[data-slime-dish]")?.getBoundingClientRect();
        if (dish) {
          sim.setDish(dish.left + dish.width / 2, dish.top + dish.height / 2, Math.min(dish.width, dish.height) / 2,
            host.clientWidth, host.clientHeight);
        }
      };
      measureCovers();
      const coverTimer = window.setInterval(measureCovers, 500);

      // The torch follows the pointer. The canvas fills the window, so client coordinates are canvas coordinates
      const onPointerMove = (e: PointerEvent) => sim.setPointer(e.clientX, e.clientY, host.clientWidth, host.clientHeight);
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      // Ring the oat for whichever project the page points to
      const onFocus = (e: Event) => sim.setFocus((e as CustomEvent<FocusDetail>).detail.index);
      window.addEventListener(FOCUS_EVENT, onFocus);

      // A device that can't keep up gets a still picture instead of a sluggish page. Frames are
      // counted over every two seconds, for as long as the page is open, and fewer than 12 a second
      // pauses the simulation where it is. The last picture stays, so the banners and the name still
      // show the slime (or the plain background, during the warmup). A computer that was only busy for
      // a moment, such as just after it starts, gets two more tries; after that the slime stays still
      let raf = 0;
      let retry = 0;
      let pauses = 0;
      let countFrom = 0; // when the current two seconds started, 0 = start them at the next frame
      let frames = 0;
      const root = document.documentElement.dataset; // data-slime says when it's paused, for testing
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        // Nothing to see in the middle of a page, so leave the computer free for scrolling
        if (!showingRef.current) {
          countFrom = 0;
          return;
        }
        if (sim.ready()) {
          sim.frame(now);
          frames++;
        }
        if (!countFrom) {
          countFrom = now + 1000; // the first second, when the shaders compile, doesn't count
        }
        if (now < countFrom) frames = 0;
        if (now - countFrom < 2000) return;
        if (frames < 24) pause();
        countFrom = now;
        frames = 0;
      };
      const play = () => {
        delete root.slime;
        countFrom = 0;
        raf = requestAnimationFrame(loop);
      };
      const pause = () => {
        cancelAnimationFrame(raf);
        pauses++;
        root.slime = pauses < 3 ? "paused" : "stopped";
        if (pauses < 3) retry = window.setTimeout(play, 5000 * pauses);
      };
      // A hidden tab gets no frames, which isn't slowness
      const onVisibility = () => { countFrom = 0; };
      document.addEventListener("visibilitychange", onVisibility);

      // The graphics driver can restart and take the picture with it. Show the plain background
      const onLost = () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(retry);
        root.slime = "stopped";
        canvas.style.transition = "none";
        canvas.style.opacity = "0";
      };
      canvas.addEventListener("webglcontextlost", onLost);

      play();

      return () => {
        window.clearInterval(coverTimer);
        window.clearTimeout(retry);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener(FOCUS_EVENT, onFocus);
        document.removeEventListener("visibilitychange", onVisibility);
        canvas.removeEventListener("webglcontextlost", onLost);
        observer.disconnect();
        cancelAnimationFrame(raf);
        sim.dispose();
        canvas.remove();
        simRef.current = null;
      };
    };

    // Wait until the page has loaded and been drawn, so setting up the slime doesn't hold that up or
    // make it flicker. It fades in from the plain background, so starting late doesn't show
    let end = () => {};
    let timer = 0;
    const beginSoon = () => { timer = window.setTimeout(() => { end = begin(); }, 300); };
    if (document.readyState === "complete") beginSoon();
    else window.addEventListener("load", beginSoon, { once: true });

    return () => {
      window.removeEventListener("load", beginSoon);
      window.clearTimeout(timer);
      end();
    };
  }, []);

  // Push settings changes into the running simulation.
  useEffect(() => {
    simRef.current?.updateSettings(settingsRef.current ?? {});
  }, [settingsKey]);

  // The host shows the slime's background colour, so anything designed to show the slime still
  // has a colour behind it when the simulation can't run (reduced motion, or no WebGL2)
  const [r, g, b] = (settings?.backgroundColour ?? defaultSettings.backgroundColour).map((c) => Math.round(c * 255));
  // As tall as the screen gets (lvh): on phones the browser's address bar slides in and out as the
  // page scrolls, and sizing to the largest height means that never counts as a resize
  return (
    <div ref={clipRef} aria-hidden className="absolute inset-x-0 top-0 -z-10">
      <div ref={hostRef} className="fixed inset-x-0 top-0 h-lvh" style={{ background: `rgb(${r} ${g} ${b})` }} />
    </div>
  );
}
