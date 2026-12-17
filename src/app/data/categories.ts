import { VisibleProjects } from "@/app/data/projects";

// One page for each category, at /<slug>, listing only that kind of work: a link to send when a job
// wants just the UX writing, say. Nothing on the site links to them. The category must match the
// projects' category exactly. A category with no visible projects gets no page
export type Category = {
  slug: string,     // the address: /articles
  category: string, // as in the project data: "Article"
  heading: string,  // the page's title: "Articles"
};

const ALL: Category[] = [
  { slug: "articles", category: "Article", heading: "Articles" },
  { slug: "research", category: "Research", heading: "Research" },
  { slug: "documentation", category: "Documentation", heading: "Documentation" },
  { slug: "ux-writing", category: "UX writing", heading: "UX writing" },
  { slug: "creative-writing", category: "Creative writing", heading: "Creative writing" },
];

export const Categories: Category[] = ALL.filter((c) => VisibleProjects.some((p) => p.category === c.category));

export function projectsIn(category: Category) {
  return VisibleProjects.filter((p) => p.category === category.category);
}
