import Band, { END_GAP, END_RULE, PAGE_TOP, SECTION_GAP } from "@/app/components/band";
import DownloadLink from "@/app/components/download-link";
import SelectedWork from "@/app/components/selected-work";
import { VisibleProjects } from "@/app/data/projects";

// The name's layout and type, shared by the heading and the tint laid over it so their letters
// line up exactly. The top of a 1.333 type scale: 18 body, 24 lede and project titles, 32 headings, 42, 57, 76.
// The bottom padding keeps descenders (the g) inside the box: the slime only shows within it
const NAME = `page-sides ${PAGE_TOP} pb-[0.2em] font-sans text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1] tracking-[-0.025em]`;

// Work first: the name and a short lede that says what you write and why you, then the projects.
// The longer story and the photo are on the About page
export default function Portfolio() {
  return (
    <>
      {/* The name shows the slime through its letters (.slime-letters), tinted deep sage by
          an exact copy laid over it (.slime-tint). The heading is its own full-width paper strip,
          so its letters reach the slime behind the page */}
      <div data-slime-window className="relative">
        <h1 className={`slime-letters ${NAME}`}>
          <span className="column block">Augustus Saalfeld</span>
        </h1>
        <div aria-hidden className={`slime-tint pointer-events-none absolute inset-0 ${NAME}`}>
          <span className="column block">Augustus Saalfeld</span>
        </div>
      </div>
      {/* The lede, with the two downloads beside it from md up, lined up with its last line,
          and under it below. What a hiring manager most wants, in the first screen */}
      {/* 8px here plus the name's descender room (0.2em) keeps the lede about 24px below the name */}
      <Band className={`pt-2 ${SECTION_GAP}`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          {/* Set in the reading face, as the first line of the writing. Room for two sentences,
              about 30 to 45 words, at up to 52 characters beside the buttons. A step down the type
              scale, to 20px, on phones and short screens, so the first project comes sooner */}
          <p className="max-w-[44ch] md:max-w-[52ch] text-xl leading-[1.45] text-quiet-ink text-pretty">
            As a programmer turned technical writer, I can simplify complex topics. I write
            documentation that helps people use software, and articles that help research gain a wider
            audience.
          </p>
          {/* The files go in public/ */}
          <div className="flex shrink-0 flex-wrap gap-3 md:flex-col">
            <DownloadLink primary href="/Augustus-Saalfeld-resume.pdf">Download resume (PDF)</DownloadLink>
            <DownloadLink href="/Augustus-Saalfeld-portfolio.pdf">Download portfolio (PDF)</DownloadLink>
          </div>
        </div>
      </Band>
      <Band className={END_GAP}>
        <div className={END_RULE}>
          <SelectedWork projects={VisibleProjects} />
        </div>
      </Band>
    </>
  );
}
