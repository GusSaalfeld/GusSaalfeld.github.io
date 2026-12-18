import { isLive } from "@/app/data/projects";
import type { Role } from "@/app/types";
import { withItalics } from "@/app/lib/italics";

type ExperienceListProps = {
  title: string,
  roles: Role[],
  ruled?: boolean,   // a rule between entries, like Selected works'
};

const LINK = "text-quiet-link underline decoration-1 underline-offset-4 hover:decoration-2";

// Roles on a timeline: the years in their own column, then the role and where. A rule sits under the
// heading. Work (ruled) has one between entries too, spaced like Selected works', but none after the
// last: the space before Education ends the list. In Education, space alone separates them. Every
// entry is set the same, the role at Selected works' title size, so the entries read as equals; the
// ones with points simply run longer. On phones the years go above
export default function ExperienceList({ title, roles, ruled }: ExperienceListProps) {
  return (
    <section>
      <h2 className="mb-4 font-sans text-2xl font-bold leading-[1.25] tracking-[-0.01em] text-quiet-ink">
        {title}
      </h2>
      <ul className={`flex flex-col border-quiet-rule ${ruled ? "divide-y divide-quiet-rule border-t" : "gap-6 border-t pt-5"}`}>
        {roles.map((role) => {
          const points = role.points ?? [];
          return (
            <li key={role.title + role.organization} className={`grid gap-x-6 gap-y-1 md:grid-cols-[9rem_minmax(0,1fr)] ${ruled ? "py-5 last:pb-0" : ""}`}>
              {/* The years, in ink but regular weight, so they read as labels beside the bolder titles,
                  lined up with the first line of the role beside them */}
              <span className="pt-1 font-sans text-base font-normal leading-[1.3] text-quiet-ink">
                {role.dates}
                {/* Where, when it's not Pittsburgh: under the years, muted, like the resume's location tag */}
                {role.location && <span className="block text-quiet-muted">{role.location}</span>}
              </span>
              <div>
                {/* The role, then where: the role bold in ink, where regular and muted, so the titles are
                    what a skimming reader picks up. On one line with a comma from md up. Narrower, that line
                    often broke with one word left over, so where gets its own line, a step smaller */}
                <h3 className="font-sans text-xl font-semibold leading-[1.3] text-quiet-ink text-balance md:text-pretty">
                  {role.title}
                  {role.organization && (
                    <span className="block text-lg font-normal leading-[1.3] text-quiet-muted md:inline md:text-xl md:leading-[1.3]">
                      <span className="hidden md:inline">, </span>
                      {role.organization}
                    </span>
                  )}
                </h3>
                {/* One point reads as a sentence; more than one, as a list */}
                {points.length === 1 && (
                  <p className="mt-2 max-w-[62ch] text-lg leading-[1.55] text-quiet-ink text-pretty">{withItalics(points[0])}</p>
                )}
                {points.length > 1 && (
                  <ul className="mt-2 flex max-w-[62ch] list-disc flex-col gap-2 pl-5 text-lg leading-[1.55] text-quiet-ink marker:text-quiet-muted">
                    {points.map((point) => (
                      <li key={point} className="text-pretty">{withItalics(point)}</li>
                    ))}
                  </ul>
                )}
                {role.link && isLive(role.link.href) && (
                  <p className="mt-2 text-lg leading-[1.55]">
                    <a href={role.link.href} className={LINK}>{role.link.label}</a>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
