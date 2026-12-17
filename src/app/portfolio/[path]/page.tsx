import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Band, { PAGE_TOP, SECTION_GAP } from "@/app/components/band";
import DownloadLink from "@/app/components/download-link";
import ResultsAndChallenges from "@/app/components/results-and-challenges";
import YouTubeVideo from "@/app/components/youtube-video";
import HomeServerDiagrams from "@/app/components/home-server-diagrams";
import { VisibleProjects } from "@/app/data/projects";
import { plain, withItalics } from "@/app/lib/italics";
import type { Project, ProjectPage as ProjectPageData } from "@/app/types";

// A project's own page, one for each project with a page in the data. Writing samples and other
// work share the layout; a writing sample adds its purpose and audience. The writing itself comes
// before anything said about it: previews of its first pages, and the whole piece to download.
// Previous and Next, small at the top for skimmers and titled at the end for readers who finish,
// step through every project page in Selected works' order, wrapping round at either end

const WITH_PAGES = VisibleProjects.filter((project) => project.page);

// Built ahead of time, as the site is exported as static files: only these paths exist
export const dynamicParams = false;
export function generateStaticParams() {
  return WITH_PAGES.map((project) => ({ path: project.path }));
}

type Props = { params: Promise<{ path: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const project = WITH_PAGES.find((p) => p.path === path);
  return project ? { title: project.title, description: project.page && plain(project.page.summary) } : {};
}

const HEADING = "font-sans text-2xl font-bold leading-[1.25] tracking-[-0.01em] text-quiet-ink";
const LINK = "underline decoration-1 underline-offset-4 hover:text-quiet-link hover:decoration-2";

export default async function ProjectPage({ params }: Props) {
  const { path } = await params;
  const project = WITH_PAGES.find((p) => p.path === path);
  if (!project) notFound();
  const page = project.page!;

  // This page's place among all the project pages. With only one, there's nowhere to go
  const at = WITH_PAGES.indexOf(project);
  const count = WITH_PAGES.length;
  const previous = count > 1 ? WITH_PAGES[(at - 1 + count) % count] : undefined;
  const next = count > 1 ? WITH_PAGES[(at + 1) % count] : undefined;
  const noun = "project";

  // What it's for, who for, how long it is, what it's made with, and who made it: short facts to scan
  const facts = [
    ["Purpose", page.purpose],
    ["Audience", page.audience],
    ["Length", page.length],
    ["Built with", page.builtWith],
    ["My role", page.role],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  // The documents in their groups, in the order the groups first appear; ungrouped ones in one
  // group without a name
  const groups: { name?: string, documents: NonNullable<typeof page.documents> }[] = [];
  for (const doc of page.documents ?? []) {
    const group = groups.find((g) => g.name === doc.group);
    if (group) group.documents.push(doc);
    else groups.push({ name: doc.group, documents: [doc] });
  }
  // A group can be text alone, with an intro and no documents: it follows the others
  for (const name of Object.keys(page.groupIntros ?? {})) {
    if (!groups.some((g) => g.name === name)) groups.push({ name, documents: [] });
  }

  // The decisions behind the piece: each problem in bold, with what I did about it beneath
  const challenges = page.challenges && (
    <section>
      <h2 className={`mb-4 ${HEADING}`}>Challenges</h2>
      <ul className="flex max-w-[62ch] flex-col gap-6">
        {page.challenges.map(({ problem, solution }) => (
          <li key={problem}>
            <p className="font-sans text-lg font-semibold leading-[1.35] text-quiet-ink text-pretty">{withItalics(problem)}</p>
            <p className="mt-1 text-lg leading-[1.55] text-quiet-ink text-pretty">{withItalics(solution)}</p>
          </li>
        ))}
      </ul>
    </section>
  );

  // A chart from the work, whole rather than cropped like the previews, so it can be read at a
  // glance. Narrower than the page and centred in it, so a tall chart stays within about a screen.
  // Under the previews, or under the documents of the group it belongs to
  const figure = page.figure && (
    <figure className="mx-auto mt-12 max-w-[36rem]">
      <a href={page.figure.href ?? page.figure.src} className="block border border-quiet-rule bg-white hover:border-quiet-link">
        <Image
          src={page.figure.src}
          alt={page.figure.alt}
          width={page.figure.width}
          height={page.figure.height}
          sizes="(min-width: 768px) 576px, 100vw"
          className="block h-auto w-full"
        />
      </a>
      <figcaption className="mt-2 max-w-[62ch] text-base leading-[1.45] text-quiet-muted text-pretty">{withItalics(page.figure.caption)}</figcaption>
    </figure>
  );

  // A last sentence for the summary that is itself a link, such as to the study behind a report
  const summaryLink = page.summaryLink && (
    <> <a href={page.summaryLink.href} className={LINK}>{page.summaryLink.text}</a>.</>
  );

  return (
    <>
      <Band className={`${PAGE_TOP} ${SECTION_GAP}`}>
        {/* In ink and underlined, so they read as links at a glance: back to the list, and a quick
            way on for someone skimming samples. The titled links at the end are for readers who finish */}
        <nav aria-label="Project navigation" className="flex flex-wrap justify-between gap-x-6 gap-y-2 font-sans text-base text-quiet-ink">
          <Link href="/portfolio" className={LINK}>Back to portfolio</Link>
          {(previous || next) && (
            <span className="flex gap-6">
              {previous && <Link href={`/portfolio/${previous.path}`} className={LINK}>Previous {noun}</Link>}
              {next && <Link href={`/portfolio/${next.path}`} className={LINK}>Next {noun}</Link>}
            </span>
          )}
        </nav>

        {/* A step smaller on the narrowest phones, where a long word such as "communicating" ran off the side */}
        <h1 className="mt-6 max-w-[30ch] font-sans text-[2.625rem] max-[350px]:text-4xl font-bold leading-[1.15] tracking-[-0.02em] text-quiet-ink text-balance">
          {project.title}
          {/* A long title's second part, on its own line, smaller and muted, so the title still reads first */}
          {page.subtitle && (
            <span className="mt-2 block text-xl font-semibold leading-[1.3] tracking-normal text-quiet-muted">{page.subtitle}</span>
          )}
        </h1>
        {/* The kind of work in ink, then when, muted, as in the lists */}
        <p className="mt-3 font-sans text-base leading-[1.3]">
          <span className="text-quiet-ink">{project.genre}</span>
          <span className="text-quiet-muted">, {page.date}</span>
        </p>

        {/* What it is, with the whole piece beside it from md up, as on the other pages. A project
            with a video shows it beside the summary instead, the quickest way in: the whole video,
            play button and all, stays in the first screen on laptops. Two equal columns with the
            facts' 32px gutter; on phones the video follows the summary */}
        {page.video || (page.youtube && !page.youtube.group) ? (
          <div className="mt-6 grid items-start gap-6 md:grid-cols-2 md:gap-x-8">
            <div>
              <p className="max-w-[44ch] text-xl leading-[1.45] text-quiet-ink text-pretty">{withItalics(page.summary)}{summaryLink}</p>
              {/* Under the summary, filling the space beside the taller video: the writing to
                  download, then a way down to every document, for a page with a list of them */}
              {(page.sample || page.documents) && (
                <div className="mt-6 flex flex-col items-start gap-4">
                  {page.sample && <DownloadLink primary href={page.sample.href}>{page.sample.label}</DownloadLink>}
                  {page.documents && <a href="#documents" className={`font-sans text-base text-quiet-ink ${LINK}`}>See all deliverables</a>}
                </div>
              )}
            </div>
            {page.video ? <VideoFigure video={page.video} /> : page.youtube && (
              <figure>
                <YouTubeVideo id={page.youtube.id} title={page.youtube.title} poster={page.youtube.poster} />
                <figcaption className="mt-2 text-base leading-[1.45] text-quiet-muted text-pretty">{page.youtube.caption}</figcaption>
              </figure>
            )}
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
            <p className="max-w-[44ch] md:max-w-[52ch] text-xl leading-[1.45] text-quiet-ink text-pretty">
              {withItalics(page.summary)}{summaryLink}
            </p>
            {page.sample && (
              <div className="flex shrink-0">
                <DownloadLink primary href={page.sample.href}>{page.sample.label}</DownloadLink>
              </div>
            )}
          </div>
        )}

        {/* With a photo of the team, the facts stack in the left column and the photo takes the right, the
            same two columns as the summary and video above, so its edges line up with the video's.
            Without one, the facts go three across */}
        {(facts.length > 0 || page.services || page.team) && (
          <div className={`${page.video || (page.youtube && !page.youtube.group) ? "mt-12" : "mt-8"} ${page.teamPhoto ? "grid items-start gap-6 md:grid-cols-2 md:gap-x-8" : ""}`}>
            <dl className={page.teamPhoto ? "flex flex-col gap-6" : "grid gap-x-8 gap-y-4 md:grid-cols-3"}>
              {facts.map(([name, text]) => (
                <div key={name}>
                  <dt className="font-sans text-base font-semibold leading-[1.3] text-quiet-ink">{name}</dt>
                  <dd className="mt-1 text-base leading-[1.55] text-quiet-ink text-pretty">{withItalics(text)}</dd>
                </div>
              ))}
              {page.team && (
                <div>
                  <dt className="font-sans text-base font-semibold leading-[1.3] text-quiet-ink">Team</dt>
                  <dd className="mt-1 text-base leading-[1.55] text-quiet-ink text-pretty">{withItalics(page.team)}</dd>
                </div>
              )}
              {/* What it runs, one app a line, the app in ink and what it's for muted. Two of the
                  three columns, in two columns of its own from sm up */}
              {page.services && (
                <div className="md:col-span-2">
                  <dt className="font-sans text-base font-semibold leading-[1.3] text-quiet-ink">Services</dt>
                  <dd className="mt-1">
                    <ul className="grid gap-x-8 text-base leading-[1.55] sm:grid-cols-2">
                      {page.services.map((service) => (
                        <li key={service.name}>
                          <span className="text-quiet-ink">{service.name}</span>
                          <span className="text-quiet-muted">, {service.role}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>
            {/* Landscape, framed on the faces. Graded like the About photos */}
            {page.teamPhoto && (
              <figure>
                <div className="photo-grade relative aspect-[4/3] overflow-hidden bg-quiet-rule">
                  <Image
                    src={page.teamPhoto.src}
                    alt={page.teamPhoto.alt}
                    fill
                    sizes="(min-width: 1024px) 448px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: "50% 28%" }}
                  />
                </div>
                <figcaption className="mt-2 text-base leading-[1.45] text-quiet-muted text-pretty">{page.teamPhoto.caption}</figcaption>
              </figure>
            )}
          </div>
        )}

        {/* How the work is built, for work best shown as diagrams: straight after the facts, so the
            first diagram starts in the first screen */}
        {page.diagrams === "home-server" && (
          <div className="mt-12">
            <HomeServerDiagrams />
          </div>
        )}

        {/* The piece itself: the top of its first pages, margins trimmed, large enough to read,
            each opening the whole piece at the page it shows. Side by side from sm up. A thin edge keeps the white pages
            from melting into the paper */}
        {page.previews && page.previews.length > 0 && (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {page.previews.map((preview) => (
              <li key={preview.src}>
                <a
                  href={page.sample ? `${page.sample.href}${preview.page ? `#page=${preview.page}` : ""}` : preview.src}
                  className="block border border-quiet-rule bg-white hover:border-quiet-link"
                >
                  <Image
                    src={preview.src}
                    alt={preview.alt}
                    width={1000}
                    height={553}
                    sizes="(min-width: 1024px) 452px, (min-width: 640px) 45vw, 100vw"
                    className="block h-auto w-full"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* A chart with no group of its own goes under the previews */}
        {page.figure && !page.figure.group && figure}
      </Band>

      {/* The problems and what I did about them, then the results, side by side on wide screens; a page
          with no results shows the problems alone. Before the documents: a skimmer needs these more */}
      {challenges && (page.outcomes ? (
        <ResultsAndChallenges
          outcomes={
            <section>
              <h2 className={`mb-4 ${HEADING}`}>Outcomes</h2>
              <ul className="flex max-w-[62ch] list-disc flex-col gap-2 pl-5 text-lg leading-[1.55] text-quiet-ink marker:text-quiet-muted">
                {page.outcomes.map((outcome) => (
                  <li key={outcome} className="text-pretty">{withItalics(outcome)}</li>
                ))}
              </ul>
              {/* A picture that shows a result: proof beside the claim */}
              {page.outcomesImage && (
                <figure className="mt-6">
                  <a href={page.outcomesImage.href ?? page.outcomesImage.src} className="block border border-quiet-rule bg-white hover:border-quiet-link">
                    <Image
                      src={page.outcomesImage.src}
                      alt={page.outcomesImage.alt}
                      width={page.outcomesImage.width}
                      height={page.outcomesImage.height}
                      sizes="(min-width: 1024px) 288px, 100vw"
                      className="block h-auto w-full"
                    />
                  </a>
                  <figcaption className="mt-2 text-base leading-[1.45] text-quiet-muted text-pretty">{page.outcomesImage.caption}</figcaption>
                </figure>
              )}
            </section>
          }
          challenges={challenges}
        />
      ) : (
        // No results to report, as for most writing samples: the decisions alone, full width
        <Band className={SECTION_GAP}>{challenges}</Band>
      ))}

      {/* For a piece better told by its choices than by problems solved: a few short bullets, one
          plain sentence each. In the challenges' place */}
      {page.decisions && (
        <Band className={SECTION_GAP}>
          <section>
            <h2 className={`mb-4 ${HEADING}`}>Writing decisions</h2>
            <ul className="flex max-w-[62ch] list-disc flex-col gap-2 pl-5 text-lg leading-[1.55] text-quiet-ink marker:text-quiet-muted">
              {page.decisions.map((decision) => (
                <li key={decision} className="text-pretty">{withItalics(decision)}</li>
              ))}
            </ul>
          </section>
        </Band>
      )}

      {/* What the project produced: each document named, with what it is; a link once its file is
          added. In groups, each under its own heading, when the documents are many */}
      {groups.length > 0 && (
        <Band className={SECTION_GAP}>
          <section id="documents" className="scroll-mt-32">
            {/* An empty heading leaves the overall one out, and the groups become the main headings:
                a page of separate parts, such as stories and a research project */}
            {page.documentsHeading !== "" && (
              <h2 className={`mb-4 ${HEADING}`}>{page.documentsHeading ?? (page.team ? "What we delivered" : "What I delivered")}</h2>
            )}
            <div className={`flex flex-col ${page.documentsHeading === "" ? "gap-18" : "gap-12"}`}>
              {groups.map((group) => {
                // A group can open with a few sentences, and hold the YouTube video: its documents then
                // take the left column and the video the right, as the summary and video do up top
                const intro = group.name ? page.groupIntros?.[group.name] : undefined;
                const video = page.youtube?.group && page.youtube.group === group.name ? page.youtube : undefined;
                const list = group.documents.length > 0 && (group.documents.some((doc) => doc.length) ? (
                  <ul className="divide-y divide-quiet-rule border-t border-quiet-rule">
                    {group.documents.map((doc) => <DocumentRow key={doc.name} doc={doc} />)}
                  </ul>
                ) : (
                  <ul className={`grid gap-x-8 gap-y-6 ${video ? "" : "max-w-[62rem] md:grid-cols-2"}`}>
                    {group.documents.map((doc) => <DocumentItem key={doc.name} doc={doc} />)}
                  </ul>
                ));
                // Paragraphs split at blank lines; links written [like this](href)
                const introText = intro && (
                  <div className={`flex max-w-[62ch] flex-col gap-4 ${list ? "mb-6" : ""}`}>
                    {intro.split(/\n\s*\n/).map((paragraph) => (
                      <p key={paragraph} className="text-lg leading-[1.55] text-quiet-ink text-pretty">{withItalics(paragraph)}</p>
                    ))}
                  </div>
                );
                return (
                  <div key={group.name ?? ""}>
                    {group.name && (page.documentsHeading === "" ? (
                      <h2 className={`mb-4 ${HEADING}`}>{group.name}</h2>
                    ) : (
                      <h3 className="mb-4 font-sans text-xl font-semibold leading-[1.3] text-quiet-ink">{group.name}</h3>
                    ))}
                    {video ? (
                      <div className="grid items-start gap-6 md:grid-cols-2 md:gap-x-8">
                        <div>{introText}{list}</div>
                        <figure>
                          <YouTubeVideo id={video.id} title={video.title} poster={video.poster} />
                          <figcaption className="mt-2 text-base leading-[1.45] text-quiet-muted text-pretty">{video.caption}</figcaption>
                        </figure>
                      </div>
                    ) : (
                      <>{introText}{list}{page.figure?.group === group.name && figure}</>
                    )}
                  </div>
                );
              })}
              {/* The rest, by name alone, read down one column and then the next */}
              {page.moreDocuments && (
                <div>
                  <h3 className="mb-4 font-sans text-xl font-semibold leading-[1.3] text-quiet-ink">More documents</h3>
                  <ul className="gap-x-8 text-lg leading-[1.55] md:columns-2">
                    {page.moreDocuments.map((doc) => (
                      <li key={doc.name} className="break-inside-avoid pb-2">
                        <a href={doc.href} className={`text-quiet-ink ${LINK}`}>{doc.name}</a>
                        <span className="text-quiet-muted">, {doc.length}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        </Band>
      )}

      {/* The neighbours, with their titles to give a reason to go on. Ruled, as rows you can click */}
      {(previous || next) && (
        <Band className={SECTION_GAP}>
          <nav aria-label={`More ${noun}s`} className="grid gap-6 border-y border-quiet-rule py-6 md:grid-cols-2">
            {previous && <Neighbour project={previous} label={`Previous ${noun}`} />}
            {next && <Neighbour project={next} label={`Next ${noun}`} alignEnd />}
          </nav>
        </Band>
      )}
    </>
  );
}

function Neighbour({ project, label, alignEnd }: { project: Project, label: string, alignEnd?: boolean }) {
  return (
    <Link href={`/portfolio/${project.path}`} className={`group flex flex-col gap-1 ${alignEnd ? "md:items-end md:text-right" : ""}`}>
      <span className="font-sans text-base leading-[1.3] text-quiet-muted">{label}</span>
      <span className="max-w-[28ch] font-sans text-xl font-semibold leading-[1.3] text-quiet-ink text-balance group-hover:text-quiet-link group-hover:underline underline-offset-4">
        {project.title}
      </span>
    </Link>
  );
}

// A short video of the work, with its caption. It loads only when played, and shows a frame from it
// until then. Captions are on from the start, for anyone watching with the sound off. The player
// keeps only play, time, volume, captions, and full screen: turning off download, speed,
// picture-in-picture, and casting drops the browser's "more options" menu, which held only those
function VideoFigure({ video }: { video: NonNullable<ProjectPageData["video"]> }) {
  return (
    <figure>
      <video
        controls
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        preload="none"
        poster={video.poster}
        width={1280}
        height={800}
        className="block h-auto w-full border border-quiet-rule bg-quiet-ink"
      >
        <source src={video.src} type="video/mp4" />
        {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
      </video>
      <figcaption className="mt-2 text-base leading-[1.45] text-quiet-muted text-pretty">{video.caption}</figcaption>
    </figure>
  );
}

// A document as a row in a ruled list
function DocumentRow({ doc }: { doc: NonNullable<ProjectPageData["documents"]>[number] }) {
  return (
    <li className="py-4 last:pb-0"><DocumentText doc={doc} /></li>
  );
}

function DocumentItem({ doc }: { doc: NonNullable<ProjectPageData["documents"]>[number] }) {
  return <li><DocumentText doc={doc} /></li>;
}

// One document: its name, linked to its file, and what it is beneath. One made of several files links
// each by its label, in a row
function DocumentText({ doc }: { doc: NonNullable<ProjectPageData["documents"]>[number] }) {
  return (
    <div>
      <p className="font-sans text-lg font-semibold leading-[1.35] text-quiet-ink">
        {doc.href ? <a href={doc.href} className={LINK}>{withItalics(doc.name)}</a> : withItalics(doc.name)}
        {doc.length && <span className="text-base font-normal text-quiet-muted">, {doc.length}</span>}
      </p>
      <p className="mt-1 text-base leading-[1.55] text-quiet-muted text-pretty">{withItalics(doc.description)}</p>
      {doc.links && (
        <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1 font-sans text-base leading-[1.5] text-quiet-ink">
          {doc.links.map((link) => (
            <li key={link.href}><a href={link.href} className={LINK}>{link.label}</a></li>
          ))}
        </ul>
      )}
    </div>
  );
}
