"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

type PageRowProps = {
  href: string,  // the PDF in public/samples/. Its pages' pictures come from scripts/render-pages.py
  count: number, // how many pages it has
};

// A writing sample's pages in a row, each one whole, that scrolls sideways: two at a time on a laptop, as
// large as fit its screen with the controls, and part of the next to show there's more. Each opens the
// PDF at that page. Underneath, a bar shows how far along the row is and can be dragged, as a mouse
// can't swipe, then which pages are showing, and two arrows to move on by as many as fit. The bar is our
// own because phones and Macs hide the browser's
export default function PageRow({ href, count }: PageRowProps) {
  const rowRef = useRef<HTMLUListElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(true);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [showing, setShowing] = useState([1, Math.min(2, count)]); // the first and last page in view
  const name = href.split("/").pop()!.replace(".pdf", "");

  // Keep the bar in step with the row
  useEffect(() => {
    const row = rowRef.current!;
    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = row;
      const thumb = thumbRef.current;
      if (thumb) {
        thumb.style.width = `${(clientWidth / scrollWidth) * 100}%`;
        thumb.style.left = `${(scrollLeft / scrollWidth) * 100}%`;
      }
      setScrolls(scrollWidth > clientWidth + 1);
      setAtStart(scrollLeft < 2);
      setAtEnd(scrollLeft + clientWidth > scrollWidth - 2);
      // A page counts as showing with most of it in view
      const inView = [...row.children].flatMap((el, i) => {
        const { offsetLeft, offsetWidth } = el as HTMLElement;
        const seen = Math.min(offsetLeft + offsetWidth, scrollLeft + clientWidth) - Math.max(offsetLeft, scrollLeft);
        return seen > offsetWidth * 0.6 ? [i + 1] : [];
      });
      if (inView.length) setShowing([inView[0], inView[inView.length - 1]]);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    // A sideways swipe past either end of the row stops there. Unstopped, Chrome and Edge on a laptop
    // touchpad take it as Back or Forward and the reader leaves the page; overscroll-behavior alone
    // didn't stop that on Windows. Only a swipe that's mostly sideways, and only at the end it heads for
    const stopAtEnds = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const atLeft = row.scrollLeft < 2;
      const atRight = row.scrollLeft + row.clientWidth > row.scrollWidth - 2;
      if ((e.deltaX < 0 && atLeft) || (e.deltaX > 0 && atRight)) e.preventDefault();
    };
    row.addEventListener("wheel", stopAtEnds, { passive: false });
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
      row.removeEventListener("wheel", stopAtEnds);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const row = rowRef.current!;
    const [first, second] = row.children as unknown as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({
      left: direction * step * Math.max(1, Math.floor(row.clientWidth / step)),
      behavior: still ? "instant" : "smooth",
    });
  };

  // Dragging the bar, or pressing anywhere along it, centres the dark part under the pointer. The row
  // stops snapping to pages meanwhile, or it would jump from one to the next
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const row = rowRef.current!;
    const track = trackRef.current!.getBoundingClientRect();
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    row.style.scrollSnapType = "none";
    row.scrollTo({ left: ((e.clientX - track.left) / track.width) * row.scrollWidth - row.clientWidth / 2, behavior: "instant" });
  };
  const drop = () => { rowRef.current!.style.scrollSnapType = ""; };

  const arrow = "flex size-11 shrink-0 items-center justify-center border border-quiet-link text-quiet-link hover:border-quiet-ink hover:text-quiet-ink aria-disabled:border-quiet-rule aria-disabled:text-quiet-muted";

  return (
    <div className="mt-12">
      <ul
        ref={rowRef}
        aria-label="Pages"
        className="relative flex snap-x snap-proximity gap-6 overflow-x-auto overscroll-x-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
          <li key={n} className="w-[85%] shrink-0 snap-start sm:w-[22.5rem]">
            <a href={`${href}#page=${n}`} draggable={false} className="block focus-visible:outline-offset-[-2px]">
              <Image
                src={`/samples/pages/${name}/${n}.webp`}
                alt={`Page ${n}`}
                width={800}
                height={1035}
                draggable={false}
                className="block h-auto w-full border border-quiet-rule bg-white hover:border-quiet-link"
              />
            </a>
          </li>
        ))}
      </ul>
      {scrolls && (
        <div className="mt-3 flex items-center gap-4">
          {/* Taller than it looks, so it's easy to catch. Hidden from screen readers, which move
              through the pages' links instead */}
          <div
            aria-hidden
            onPointerDown={drag}
            onPointerMove={drag}
            onPointerUp={drop}
            onPointerCancel={drop}
            className="flex h-11 grow cursor-grab touch-none items-center active:cursor-grabbing"
          >
            <div ref={trackRef} className="relative h-1.5 w-full bg-quiet-rule">
              <div ref={thumbRef} className="absolute inset-y-0 left-0 bg-quiet-ink" />
            </div>
          </div>
          <span className="shrink-0 font-sans text-base tabular-nums text-quiet-muted">
            {showing[0] === showing[1] ? `Page ${showing[0]}` : `Pages ${showing[0]}–${showing[1]}`} of {count}
          </span>
          <button type="button" aria-label="Earlier pages" aria-disabled={atStart} onClick={() => move(-1)} className={arrow}>
            <Arrow d="M15 5l-7 7 7 7" />
          </button>
          <button type="button" aria-label="Later pages" aria-disabled={atEnd} onClick={() => move(1)} className={`-ml-1 ${arrow}`}>
            <Arrow d="M9 5l7 7-7 7" />
          </button>
        </div>
      )}
    </div>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
