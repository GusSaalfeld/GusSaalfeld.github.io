"use client";

import { useEffect } from "react";

// Marks the page data-scrolled once it's away from its top, which turns off the stretch past its end
// on phones (globals.css). At the top the mark is off, so pulling down still refreshes the page
export default function EndStop() {
  useEffect(() => {
    const mark = () => document.documentElement.toggleAttribute("data-scrolled", window.scrollY > 50);
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, []);
  return null;
}
