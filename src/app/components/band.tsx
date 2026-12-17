import type { ReactNode } from "react";

// A full-width strip of paper holding the page's centred column. Pages are stacked from these,
// rather than set on one paper panel, so something between them (the name's .slime-letters) can
// reach the slime behind the page. A band's own padding spaces it from the next, in multiples of
// 24px; className sets it
// .paper-backed (globals.css) keeps the slime from flashing through when the page scrolls faster than
// the browser can draw it
export default function Band({ children, className = "", ...rest }: { children: ReactNode; className?: string; [data: `data-${string}`]: unknown }) {
  return (
    <div className={`paper-backed bg-quiet-paper page-sides ${className}`} {...rest}>
      <div className="column">{children}</div>
    </div>
  );
}

// The space after a section, the same on every page: 48px, 72px from md up, and 48px on short
// screens so the first project's thumbnail shows on a laptop
export const SECTION_GAP = "pb-12 md:pb-18 short:pb-12 md:short:pb-12";
// The rule that closes a page's last section, setting it apart from Contact. Spaced like the one under
// Selected works' last row
export const END_RULE = "border-b border-quiet-rule pb-5";
// The space above a page's first band: 24px on short screens
export const PAGE_TOP = "pt-12 md:pt-18 short:pt-6 md:short:pt-6";
