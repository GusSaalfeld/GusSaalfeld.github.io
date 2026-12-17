import type { ReactNode } from "react";

// A full-width strip of paper holding the page's centred column. Pages are stacked from these,
// rather than set on one paper panel, so something between them (the name's .slime-letters) can
// reach the slime behind the page. A band's own padding spaces it from the next, in multiples of
// 24px; className sets it. Don't give bands layers of their own (will-change): on scaled screens, hairlines
// of slime show between them
export default function Band({ children, className = "", ...rest }: { children: ReactNode; className?: string; [data: `data-${string}`]: unknown }) {
  return (
    <div className={`bg-quiet-paper page-sides ${className}`} {...rest}>
      <div className="column">{children}</div>
    </div>
  );
}

// The space after a section, the same on every page: 48px, 72px from md up, and 48px on short
// screens so the first project's thumbnail shows on a laptop
export const SECTION_GAP = "pb-12 md:pb-18 short:pb-12 md:short:pb-12";
// The rule between a page's last section and Contact: END_RULE on the section, END_GAP on its band. The
// same 48px above as below, so it reads as a divider between the two, not an underline of the first
export const END_RULE = "border-b border-quiet-rule pb-12";
export const END_GAP = "pb-12";
// The space above a page's first band: 24px on short screens
export const PAGE_TOP = "pt-12 md:pt-18 short:pt-6 md:short:pt-6";
