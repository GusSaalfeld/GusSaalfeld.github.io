import type { Metadata } from "next";
import Link from "next/link";
import Band, { PAGE_TOP, SECTION_GAP } from "@/app/components/band";

export const metadata: Metadata = { title: "Page not found" };

const LINK = "text-quiet-link underline decoration-1 underline-offset-4 hover:decoration-2";

// For an address that doesn't exist: a mistyped link, or a project since renamed or hidden. Says
// what happened, without blaming anyone, and where to go instead. Each link takes in the words before
// "here", so it makes sense on its own to a screen reader. GitHub Pages serves it as 404.html.
// data-no-contact leaves off the contact sign-off: this page's one job is to send people back
export default function NotFound() {
  return (
    <Band className={`${PAGE_TOP} ${SECTION_GAP}`} data-no-contact>
      <h1 className="font-sans text-[2.625rem] font-bold leading-[1.15] tracking-[-0.02em] text-quiet-ink">404: Page not found</h1>
      <p className="mt-6 max-w-[44ch] md:max-w-[52ch] text-xl leading-[1.45] text-quiet-ink text-pretty">
        This page doesn&rsquo;t exist, or it&rsquo;s moved. You can read my{" "}
        <Link href="/portfolio" className={LINK}>writing samples here</Link>, see my{" "}
        <Link href="/experience" className={LINK}>experience here</Link>, or{" "}
        <Link href="/about" className={LINK}>learn more about me here</Link>.
      </p>
    </Band>
  );
}
