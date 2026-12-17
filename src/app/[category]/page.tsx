import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Band, { END_GAP, END_RULE, PAGE_TOP, SECTION_GAP } from "@/app/components/band";
import DownloadLink from "@/app/components/download-link";
import SelectedWork from "@/app/components/selected-work";
import { Categories, projectsIn } from "@/app/data/categories";

// A page for one category of work, such as /ux-writing, to send when only that kind is wanted. Not
// linked from the site. Set like the Experience page: a title with the resume beside it,
// then the same list as the portfolio, cut to this category, each row led by its detail
export const dynamicParams = false;
export function generateStaticParams() {
  return Categories.map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const found = Categories.find((c) => c.slug === category);
  return found ? { title: found.heading } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const found = Categories.find((c) => c.slug === category);
  if (!found) notFound();
  return (
    <>
      <Band className={`${PAGE_TOP} ${SECTION_GAP}`}>
        {/* Where a project page has Back to portfolio, in the same style, so someone sent straight
            here sees there's more. "See", not "Back": they haven't been to the portfolio yet */}
        <nav aria-label="Portfolio navigation" className="font-sans text-base text-quiet-ink">
          <Link href="/portfolio" className="underline decoration-1 underline-offset-4 hover:text-quiet-link hover:decoration-2">See full portfolio</Link>
        </nav>
        {/* The title, with the resume beside it from md up, lined up with its baseline, and under it below */}
        <div className="mt-6 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <h1 className="font-sans text-[2.625rem] font-bold leading-[1.15] tracking-[-0.02em] text-quiet-ink">
            {found.heading}
          </h1>
          <DownloadLink primary href="/Augustus-Saalfeld-resume.pdf">Download resume (PDF)</DownloadLink>
        </div>
      </Band>
      <Band className={END_GAP}>
        <div className={END_RULE}>
          <SelectedWork projects={projectsIn(found)} byDetail />
        </div>
      </Band>
    </>
  );
}
