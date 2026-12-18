import type { Role } from "@/app/types";

// The tools, grouped so a recruiter can scan for them. Only what you'd use in an interview task.
// Plain commas, one tool each, no "and": these are lists to scan, not sentences
export const ToolGroups: { name: string, tools: string }[] = [
    { name: "Writing and publishing", tools: "Oxygen XML, Confluence, Markdown, Git, GitHub" },
    { name: "Programming", tools: "Python, C#, JavaScript, React" },
    { name: "Build and deploy", tools: "Docker, Jenkins, GitHub Actions" },
    { name: "Project tracking", tools: "Jira, GitHub Issues" },
    { name: "AI", tools: "Claude Code" },
];

// The work history and education. Dates are years: "2023", or "2025–2026" for a span (an en
// dash). Kept close to the resume's wording, in the site's style: sentence case, the Oxford comma,
// and curly apostrophes (’). A role with points gets a full entry; one without is a single compact
// line. A link goes after the points, or at the end of a compact line: to a portfolio piece, say.
// Within a role, the writing comes first: these pages are read for writing jobs. At most three points
// a role, so the page stays short enough to skim

// All the work on one timeline, newest first, so the years read as continuous. The roles with writing
// or engineering are full entries and stand out by size; the others are compact lines
export const WorkList: Role[] = [
    {
        // Not a job: the writing done since the last one, so the page shows what's recent
        title: "Independent writing projects",
        organization: "",
        dates: "2026",
        points: [
            "Wrote guides explaining what happens when a website loads and how to grow oyster mushrooms at home.",
        ],
        link: { label: "See the portfolio", href: "/portfolio" },
    },
    {
        title: "Barista",
        organization: "La Prima Espresso Company",
        dates: "2025–2026",
        link: { label: "See the training manual I wrote", href: "/portfolio/barista-training" },
    },
    {
        title: "Assistant store manager",
        organization: "Gaby et Jules",
        dates: "2024",
    },
    {
        title: "Voter registration canvasser",
        organization: "", // left out on purpose: the organization can read as partisan
        dates: "2024",
    },
    {
        title: "Assistant software engineer",
        organization: "Software Engineering Institute",
        dates: "2023–2024",
        points: [
            "Rewrote the team’s Confluence wiki, including the onboarding process new members still use, and gave the team writing support.",
            "Turned each goal I was given, such as migrating a server, into a timeline of Jira tickets with step-by-step instructions and a definition of done.",
            "Upgraded the software used by a federal government client to monitor cyberattacks, then deployed the new version and coordinated the switch-over with the client’s team.",
        ],
    },
    {
        title: "Technical consultant",
        organization: "CMU Dietrich Office of Diversity, Equity, and Inclusion",
        dates: "2022",
        points: [
            "Interviewed 30+ stakeholders, co-led user testing, and wrote the handover documentation and product ownership manual.",
            "With two teammates, built a form and Tableau dashboards for collecting and graphing feedback on DEI events, still in use today.",
        ],
        link: { label: "See the project", href: "/portfolio/capstone-project" },
    },
    {
        title: "SURF research grant",
        organization: "Carnegie Mellon University",
        dates: "2021",
        points: [
            "Addressed the lack of computer science fiction by writing a short story that dramatizes the computer science concept of abstraction, showing readers how it quietly shapes our world.",
        ],
        link: { label: "See the research project", href: "/portfolio/creative-writing#research-project" },
    },
    {
        title: "Video game software engineer",
        organization: "Ichigoichie Games",
        dates: "2020",
        location: "Stockholm, Sweden",
        points: [
            "Researched how to launch a game on Xbox and Steam, summarized it in the team wiki, and presented it to the team.",
            "Led the project to pass QA certification for the Xbox, Steam, and Nintendo stores: wrote a QA checklist, logged bugs as GitHub issues for the team, and set up an automated test server with Jenkins. We passed every certification on the first try, ahead of schedule.",
            "Ported the game Hexagroove from the Nintendo Switch to Xbox and Steam, rewriting its single-platform C# systems to work on all three.",
        ],
    },
];

// Newest first, on the same timeline as the work. An entry with points is set like a job: the degree,
// and the graduate course, whose point is the class work it produced (the Anthropic study, the
// Balatro guide, the Canvas UX writing), as it isn’t independent work. The other course is a compact line
export const EducationList: Role[] = [
    {
        title: "Professional and Technical Writing (graduate course)",
        organization: "Carnegie Mellon University",
        dates: "2026",
        points: [
            "Used key feature analysis to compare 110 of Anthropic’s research articles with science press releases and student papers, and found six themes that make them clear and information-rich.",
            "Published the study’s code and data on GitHub, where the full analysis reruns automatically with every change.",
            "Wrote a beginner’s guide to *Balatro*’s ante mechanic and the UX copy for a proposed Canvas feature.",
        ],
    },
    {
        title: "AI and Ethics (course)",
        organization: "London School of Economics",
        dates: "2025",
    },
    {
        title: "B.S., double major in Information Systems and Creative Writing",
        organization: "Carnegie Mellon University",
        dates: "2022",
        points: [
            "Took courses in technical writing and software documentation.",
        ],
    },
];
