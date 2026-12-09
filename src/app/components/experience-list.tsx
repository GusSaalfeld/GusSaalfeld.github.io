import { isLive } from "@/app/data/projects";
import type { Role } from "@/app/types";

type ExperienceListProps = {
  title: string,
  roles: Role[],
  ruled?: boolean,   // a rule under the heading, like Selected work's
};

const LINK = "text-quiet-link underline decoration-1 underline-offset-4 hover:decoration-2";

// Roles on a timeline like Education's: the years in their own column, then the role and where on
// one line. Space alone separates the entries; Work (ruled) has a rule under its heading, like
// Selected work's, and Education none. Every entry is set the same, the role at Selected work's title size, so
// the entries read as equals; the ones with points simply run longer. On phones the years go above
export default function ExperienceList({ title, roles, ruled }: ExperienceListProps) {
  return (
    <section>
      <h2 className="mb-6 font-sans text-[2rem] font-bold leading-[1.15] tracking-[-0.01em] text-quiet-ink">
        {title}
      </h2>
      <ul className={`flex flex-col gap-6 ${ruled ? "border-t border-quiet-rule pt-5" : ""}`}>
        {roles.map((role) => {
          const points = role.points ?? [];
          return (
            <li key={role.title + role.organization} className="grid gap-x-6 gap-y-1 md:grid-cols-[9rem_minmax(0,1fr)]">
              {/* The years, in ink but regular weight, so they read as labels beside the bolder titles,
                  lined up with the first line of the role beside them */}
              <span className="pt-1 font-sans text-base font-normal leading-[1.3] text-quiet-ink md:pt-1.5">
                {role.dates}
              </span>
              <div>
                {/* The role, then where, on one line: the role bold in ink, where regular and muted, so the
                    titles are what a skimming reader picks up */}
                <h3 className="font-sans text-2xl font-semibold leading-[1.25] text-quiet-ink">
                  {role.title}
                  {role.organization && <span className="font-normal text-quiet-muted">, {role.organization}</span>}
                </h3>
                {/* One point reads as a sentence; more than one, as a list */}
                {points.length === 1 && (
                  <p className="mt-2 max-w-[62ch] text-lg leading-[1.55] text-quiet-ink text-pretty">{points[0]}</p>
                )}
                {points.length > 1 && (
                  <ul className="mt-2 flex max-w-[62ch] list-disc flex-col gap-2 pl-5 text-lg leading-[1.55] text-quiet-ink marker:text-quiet-muted">
                    {points.map((point) => (
                      <li key={point} className="text-pretty">{point}</li>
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
