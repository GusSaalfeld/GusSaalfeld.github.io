import type { Project } from "@/app/types";

// The projects, in the order the portfolio lists them. To take one off the site, add hidden: true.
// The order: the Anthropic research report leads, as the user's chosen first piece; then work with real readers, since hiring
// managers weigh real use above practice pieces, and the first rows get the most attention.
// Thumbnails show the work itself: a writing sample's is the top of its first page. A project
// without a real picture has none, rather than a stock photo that doesn't match it.
// Each description is one sentence: what it is, who it was for, and what it achieved, in about
// 15 to 20 words, like the barista manual's. The rest still need rewriting to that pattern.
// Titles and genres are in sentence case: only the first word and proper nouns capitalised.
// Lists of three or more take the Oxford comma: "a, b, and c".
// Apostrophes are curly (’), not straight ('), as everywhere on the site.
// In a description, *asterisks* set the words between them in italics, for titles of books and the like
export const ProjectList: Project[] = [
    {
        path: "anthropic-research-writing",
        ready: true,
        title: "Is Anthropic communicating its research clearly?",
        hoverDescription: "A recommendation report that uses key feature analysis to show how Anthropic’s research articles make science plain and accessible.",
        thumbnail: "/samples/anthropic-research/plot-thumb.png", // the lower right of the study’s chart (scripts/split-thumbs.py)
        thumbnailTopic: "/samples/topics/anthropic-wordmark.png", // Anthropic’s wordmark, pale on near-black, from Wikipedia (public domain; Anthropic’s trademark)
        genre: "Recommendation report",
        // DRAFT: from the report itself. Check each line. The study's code and data are public on GitHub
        page: {
            kind: "writing",
            date: "2026",
            purpose: "Find what makes Anthropic’s research articles plain and accessible, and recommend how its research teams can use that.",
            audience: "Anthropic’s research teams, and the writers and editors who work with them.",
            format: "25 pages, PDF",
            previews: [
                { src: "/samples/previews/anthropic-research-articles-key-feature-analysis-1.png", page: 1, alt: "Page 1 of the report: its title and introduction" },
                { src: "/samples/previews/anthropic-research-articles-key-feature-analysis-2.png", page: 2, alt: "Page 2 of the report: the six themes it found, as a numbered list" },
            ],
            // The study's first chart, from its GitHub repo (analysis/1-core/figures/fig1_chapter_features.png)
            figure: {
                src: "/samples/anthropic-research/chapter-features-chart.png",
                width: 2160,
                height: 2460,
                alt: "A chart of 22 language features, each with three effect sizes: Anthropic’s articles against science press releases, student science reports, and the research papers they present. Anthropic’s articles use fewer nouns, passives, and long words, and more prediction modals",
                caption: "How Anthropic’s articles compare on the 22 features Batchelor and Smith found key. Points left of zero are features Anthropic’s articles use less; right of zero, more. The shaded band is too small a difference to count.",
                href: "/samples/anthropic-research-articles-key-feature-analysis.pdf#page=13",
                group: "The six themes",
            },
            subtitle: "Key feature analysis of Anthropic’s research articles vs. scientific press releases and student academic writing",
            summaryLink: { text: "View the full study here", href: "https://github.com/GusSaalfeld/anthropic-key-feature-analysis" },
            summary: "A 25-page report that compares 110 of Anthropic’s research articles with science press releases and student papers, and finds six themes that keep its science writing plain. It replicates Batchelor and Smith’s (2026) key feature analysis of science writing, then extends it to Anthropic’s articles.",
            // What the study found, then how to check it, each its own section. No challenges: the themes say it
            documentsHeading: "",
            groupIntros: {
                "The six themes": "Six themes set Anthropic’s research articles apart from science press releases and student academic writing. Each theme is a group of language features that work together to communicate something.",
                "Reproduce the study": "Click here to access the full study: [anthropic-key-feature-analysis](https://github.com/GusSaalfeld/anthropic-key-feature-analysis). The GitHub page summarizes the study. The study’s scripts and results are public. A file is included on how to download and run the study for yourself.\n\nYou can also run the study in Docker, using the [Dockerfile](https://github.com/GusSaalfeld/anthropic-key-feature-analysis/blob/main/Dockerfile) it includes.",
            },
            documents: [
                { group: "The six themes", name: "First-hand reporting", description: "The articles report their own research in their own voice: far more first person than press releases, and few quotations (2.6% of words, against 22%)." },
                { group: "The six themes", name: "Conversational involvement", description: "The strongest theme. The articles talk to the reader, with more contractions, adverbs, pronouns, and imperatives such as “see” and “imagine”." },
                { group: "The six themes", name: "Less nominal, more clausal", description: "Ideas are spread across whole sentences instead of packed into noun phrases: fewer nouns, prepositions, and attributive adjectives." },
                { group: "The six themes", name: "Shorter words, varied vocabulary", description: "Much shorter words than in press releases, with a vocabulary at least as varied." },
                { group: "The six themes", name: "No “scientific style”", description: "Fewer passives, and fewer uses of *the*, than in either press releases or student reports." },
                { group: "The six themes", name: "Stance about forecasts and plans", description: "More *will* and *would* than in press releases, about what will or would happen. About half describe how an AI system behaves." },
            ],
            sample: { label: "Download the report (PDF)", href: "/samples/anthropic-research-articles-key-feature-analysis.pdf" },
        },
    },
    {
        path: "capstone-project",
        ready: true,
        title: "Designing a feedback system for Dietrich College’s DEI office",
        hoverDescription: "A form and Tableau dashboards for Dietrich College’s DEI office, built with two teammates through stakeholder interviews and user testing, and still in use today.",
        thumbnail: "/samples/dei/previews/dashboard-thumb.png", // the Events per Goal chart from the overview dashboard (scripts/split-thumbs.py)
        thumbnailTopic: "/samples/dei/previews/team-thumb.jpg", // the team photo, framed to keep all four faces above the cut (scripts/split-thumbs.py)
        genre: "UX research and writing",
        // DRAFT: from the team's final report and handover. Check each line, especially what's said to be
        // mine. Documents are in public/samples/dei/, with participants' names and staff emails redacted
        page: {
            kind: "other",
            date: "Spring 2022",
            summary: "For my capstone project, I helped the Dietrich DEI office improve how it gathered feedback on volunteer-led events. My team designed a form, spreadsheet, and Tableau dashboards to collect, store, and graph data on DEI events across Dietrich College.",
            audience: "The associate dean for DEI, and the department volunteers who run DEI events and report on them.",
            builtWith: "Google Forms, Google Sheets, Tableau",
            role: "Documentation manager. I wrote many of our reports and the handover documentation, and helped design the form and revise it after each round of user testing. I also co-wrote the testing script and put the form on the office’s website.",
            team: "Gloria Moon, project manager, and Neha Choudhari, client relationship manager. Together they also built the Tableau dashboards.",
            teamPhoto: {
                src: "/samples/dei/team.jpg",
                alt: "Augustus, Neha, Ayana, and Gloria standing together in a doorway, smiling",
                caption: "Our team with Ayana Ledford, associate dean for DEI, at the end of the project.",
            },
            sample: { label: "Download the reports and handover guide (PDF)", href: "/samples/dei/reports-and-handover-guide.pdf" },
            video: {
                src: "/samples/dei/pitch-video.mp4",
                poster: "/samples/dei/pitch-video-poster.jpg",
                captions: "/samples/dei/pitch-video.vtt",
                caption: "Our one-minute pitch video: Neha walks through the form.",
            },
            outcomesImage: {
                src: "/samples/dei/previews/website-form-box.png",
                width: 601,
                height: 543,
                alt: "A box on the DEI office’s web page titled “DEI Post-Event Data Collection Form”, saying it takes no more than 5 minutes, with a link to complete the form",
                caption: "The form’s box on the office’s website at handover.",
                href: "/samples/dei/website-integration.png",
            },
            documents: [
                { group: "Handed over to the office", name: "Executive summary", href: "/samples/dei/executive-summary.pdf", description: "The project on two pages. PDF." },
                { group: "Handed over to the office", name: "Final report", href: "/samples/dei/final-report.pdf", description: "What the office needed, what we built, and what we recommend next, with our sketches, flowchart, and dashboards. 14 pages, PDF." },
                { group: "Handed over to the office", name: "Handover guide", href: "/samples/dei/handover-guide.pdf", description: "How to update the form, who owns each part of the system, and how to extend it. 5 pages, PDF." },
                {
                    group: "Handed over to the office",
                    name: "Data visualization dashboards",
                    description: "Events and attendance across the college, by department, and by goal. On Tableau Public, with test data.",
                    links: [
                        { label: "Overall", href: "https://public.tableau.com/app/profile/gloria.moon2530/viz/final_dashboard_1_16513499829850/Dashboard1" },
                        { label: "Departments", href: "https://public.tableau.com/app/profile/gloria.moon2530/viz/final_dashboard_2_16513500162100/Dashboard2" },
                        { label: "Goals", href: "https://public.tableau.com/app/profile/gloria.moon2530/viz/final_dashboard_3/Dashboard3" },
                    ],
                },
                { group: "Handed over to the office", name: "Research findings", href: "/samples/dei/research-findings.pdf", description: "The four pain points our interviews found, and who’s who in the college’s DEI work, for whoever works with the office next. 3 pages, PDF." },
                { group: "Handed over to the office", name: "User testing script", href: "/samples/dei/user-testing-script.pdf", description: "A script for testing future changes to the form with the people who fill it in. 1 page, PDF." },
                { group: "Research, testing, and progress reports", name: "Client context analysis", href: "/samples/dei/client-context-analysis.pdf", description: "Our first look at the office and its work, with five user stories. 5 pages, PDF." },
                { group: "Research, testing, and progress reports", name: "Revised proposal", href: "/samples/dei/revised-proposal.pdf", description: "The problem we chose to solve, the solution we proposed, and the alternatives we ruled out. 17 pages, PDF." },
                { group: "Research, testing, and progress reports", name: "Strategic plan lessons", href: "/samples/dei/strategic-plan-lessons.pdf", description: "How the form’s data could support the goals in the college’s DEI strategic plan. 4 pages, PDF." },
                { group: "Research, testing, and progress reports", name: "Dashboard plan", href: "/samples/dei/dashboard-plan.pdf", description: "The questions each dashboard had to answer. 2 pages, PDF." },
                { group: "Research, testing, and progress reports", name: "User testing findings", href: "/samples/dei/user-testing-findings.pdf", description: "Two rounds of feedback on the form, and what we changed. 4 pages, PDF." },
                { group: "Research, testing, and progress reports", name: "MVP presentation", href: "/samples/dei/mvp-presentation.pdf", description: "The first working version, presented to the class. 9 slides, PDF." },
                { group: "Research, testing, and progress reports", name: "Final presentation", href: "/samples/dei/final-presentation.pdf", description: "The finished system and what it changed for the office. 15 slides, PDF." },
                { group: "Research, testing, and progress reports", name: "Sprint reports", href: "/samples/dei/sprint-reports.pdf", description: "Nine reports, February to April: what we did, who did it, and what came next. 40 pages, PDF." },
            ],
            outcomes: [
                "The office still uses the form to collect data on DEI events from across the college.",
                "Organizers report an event in three to five minutes, instead of answering the associate dean’s emails one by one.",
                "Every response lands in one spreadsheet in a standard format, and three dashboards graph it by department and goal, so events can be compared.",
            ],
            challenges: [
                {
                    problem: "DEI work is spread across the college’s departments and run by volunteers, and each reported its events its own way, if at all.",
                    solution: "We interviewed stakeholders across the college to find the problem worth solving: getting event data into one place. Then we built on the Google tools staff already used, rather than a database they’d have to learn and maintain.",
                },
                {
                    problem: "A form people found confusing wouldn’t get filled in.",
                    solution: "We tested it in two rounds, with people thinking aloud as they reported a real event, and changed it after each: clearer questions, a description of each goal, and a note that it takes three to five minutes.",
                },
                {
                    problem: "Volunteers might stop filling in the form once we left.",
                    solution: "With the associate dean, we named one person in each department to answer for it, with a monthly reminder and awards for departments that report. I wrote down who does what in the handover guide.",
                },
            ],
        },
    },
    {
        path: "barista-training",
        ready: true,
        title: "Barista training manual",
        hoverDescription: "A training manual my café uses to train new baristas.",
        thumbnail: "/samples/previews/barista-training-manual-thumb.png", // the top of its first page
        thumbnailTopic: "/samples/topics/espresso-machine.jpg", // a barista at a La Marzocco machine, a stock photo whose license allows this use (confirmed by Augustus, 2026-12-17)
        genre: "Training documentation",
        // DRAFT: from the manual itself. Check each line, and replace the placeholder picture
        page: {
            kind: "writing",
            date: "2026",
            purpose: "Teach a new barista to make a latte, and with it how to use the espresso machine.",
            audience: "New baristas at La Prima’s Gates and Wean cafés on Carnegie Mellon’s campus.",
            format: "7 pages, PDF",
            previews: [{ src: "/samples/previews/barista-training-manual-1.png", page: 1, alt: "Page 1 of the manual" }, { src: "/samples/previews/barista-training-manual-2.png", page: 2, alt: "Page 2 of the manual" }],
            summary: "A seven-page training manual that takes a new barista through one drink, a hot 16 oz double latte, from cup to counter.",
            outcomes: [
                "The café uses the manual to train new baristas.",
                "New baristas can follow one drink from cup code to counter in four steps, without a supervisor beside them.",
                "Tables show what good and bad results look like, for tamping espresso and steaming milk, so baristas can check their own work.",
            ],
            challenges: [
                {
                    problem: "New baristas learn mid-shift, with no time to read ahead.",
                    solution: "Organized the manual around one drink, so each step is the next thing they do.",
                },
                {
                    problem: "“Good espresso” and “well-steamed milk” are hard to describe in words.",
                    solution: "Added tables comparing too little, too much, and just right, by how each looks, sounds, and tastes.",
                },
                {
                    problem: "Some mistakes, like caffeine in a decaf order, could hurt a customer.",
                    solution: "Flagged the decaf and milk-allergy risks at the steps where they happen, not in a separate safety section.",
                },
            ],
            sample: { label: "Download the manual (PDF)", href: "/samples/barista-training-manual.pdf" },
        },
    },
    {
        path: "scientific-explainer",
        ready: true,
        title: "What happens when you type youtube.com into the web browser?",
        hoverDescription: "A beginner’s guide to what goes on behind the scenes whenever you look up a website in your web browser.",
        thumbnail: "/samples/previews/what-happens-when-you-type-youtube-com-thumb.png", // the top of its first page
        thumbnailTopic: "/samples/topics/network-switch.jpg", // placeholder: “EthernetSwitch”, CC0, Wikimedia Commons
        genre: "Science and tech explainer",
        // DRAFT: from the piece itself. Check each line, and replace the placeholder picture
        page: {
            kind: "writing",
            date: "2026",
            purpose: "Explain what a browser does to load a website, without the jargon that makes most explanations impenetrable.",
            audience: "Curious readers with no technical background who use the internet every day.",
            format: "7 pages, PDF",
            previews: [{ src: "/samples/previews/what-happens-when-you-type-youtube-com-1.png", page: 1, alt: "Page 1 of the explainer" }, { src: "/samples/previews/what-happens-when-you-type-youtube-com-2.png", page: 2, alt: "Page 2 of the explainer" }],
            summary: "A seven-page explainer that walks a beginner through what happens between typing a web address and seeing the page.",
            challenges: [
                {
                    problem: "Most readers stop at the first unfamiliar term.",
                    solution: "Introduced each term, from DNS to HTTP, only at the step that needs it, and defined it in the same sentence.",
                },
                {
                    problem: "The process is invisible, so it’s hard to picture.",
                    solution: "Gave each step an everyday comparison: a phone book, the post, a house’s blueprint and wiring.",
                },
                {
                    problem: "Four steps, each with its own detail, make it easy to lose the thread.",
                    solution: "Summarized all four steps up front, then recapped them in one sentence at the end.",
                },
            ],
            sample: { label: "Download the explainer (PDF)", href: "/samples/what-happens-when-you-type-youtube-com.pdf" },
        },
    },
    {
        path: "ux-writing",
        ready: true,
        title: "Adding a new course export feature to Canvas",
        hoverDescription: "Research, a feature announcement, and microcopy for a proposed Canvas feature that lets students export a course to their own device.",
        thumbnail: "/samples/previews/canvas-export-form-thumb.png", // the export form mockup (scripts/split-thumbs.py)
        thumbnailTopic: "/samples/topics/canvas-wordmark.png", // the word from Canvas’s logo, in white on its red, from Wikimedia Commons (public domain; Instructure’s trademark)
        genre: "UX writing",
        page: {
            kind: "writing",
            date: "2026",
            summary: "Research, a feature announcement, and microcopy for a proposed Canvas feature that lets students export a whole course to their own device or cloud storage.",
            purpose: "Propose a feature that lets students keep their course content, and write what it takes to launch it: the announcement and the interface text.",
            audience: "University students and alumni who use Canvas.",
            format: "7 pages, PDF",
            previews: [{ src: "/samples/previews/canvas-course-export-1.png", page: 6, alt: "The export course form mockup, with its checkboxes and destination choices" }, { src: "/samples/previews/canvas-course-export-2.png", page: 1, alt: "Page 1 of the project: its title and executive summary" }],
            // Each part opens the PDF at its page
            documents: [
                { name: "Research", description: "Personas, an empathy map, and an interview, turned into pain points and “how might we” statements, then a prototype tested with classmates.", href: "/samples/canvas-course-export.pdf#page=1" },
                { name: "Feature announcement", description: "The launch post that tells students what the feature does, how to use it, and why it’s worth trying.", href: "/samples/canvas-course-export.pdf#page=3" },
                { name: "Microcopy", description: "The tooltip, form, progress, success and error messages, and legal notice for the export flow.", href: "/samples/canvas-course-export.pdf#page=4" },
                { name: "UX mockups", description: "The export button on a course homepage, the export form, the download in progress, and the success message.", href: "/samples/canvas-course-export.pdf#page=5" },
            ],
            challenges: [
                {
                    problem: "Canvas’s interface is already cluttered, so a new feature could go unnoticed.",
                    solution: "Wrote a two-sentence tooltip for the export button that says what it does and how, and an announcement that points students to it.",
                },
                {
                    problem: "Downloading a course file by file takes too long to be worth it.",
                    solution: "Designed the export as one button and a short form, so a whole course downloads in as few as five clicks.",
                },
                {
                    problem: "Sharing downloaded course content can be illegal, but a stern warning puts people off.",
                    solution: "Wrote a short legal notice that warns plainly without sounding restrictive, with a link for more information.",
                },
            ],
            sample: { label: "Download the project (PDF)", href: "/samples/canvas-course-export.pdf" },
        },
    },
    {
        path: "home-server",
        ready: true,
        title: "Building a home server and self-hosting services",
        hoverDescription: "A home server on Proxmox that runs its own router, network storage, and the open-source apps used every day, in place of commercial services.",
        thumbnail: "/samples/home-server/thumb.png", // the top-left of the system diagram
        thumbnailTopic: "/samples/topics/dell-optiplex.jpg", // placeholder: “Dell Optiplex Tower” (an OptiPlex Micro), CC0, Wikimedia Commons
        genre: "Self-hosting",
        // From the 2026-11 rebuild: the layout and numbers are real. Addresses, ports, and hostnames
        // stay off the page; so does the download VM and the unused WireGuard server
        page: {
            kind: "other",
            date: "2025–present",
            summary: "A home server on one small PC that runs its own router and firewall, network storage, and the open-source apps used every day, in place of commercial services.",
            builtWith: "Proxmox, OpenWrt, OpenMediaVault, Docker, Tailscale",
            diagrams: "home-server",
            outcomes: [
                "Devices on the network browse without ads or trackers, blocked at the router by AdGuard Home.",
                "Media, passwords, recipes, and ebooks run on self-hosted, open-source apps, so personal data stays at home instead of with commercial services.",
                "Every app works from anywhere through Tailscale, while nothing on the server is open to the internet.",
                "Every virtual machine is backed up nightly to the hard drive and twice a week off-site to Proton Drive, and a failed backup sends a push notification and an email.",
                "Jellyfin converts 4K video on the processor’s built-in graphics, passed through to its virtual machine, so streams play smoothly on any device while the processor stays mostly idle.",
                "The whole setup is documented in a maintenance and recovery guide: every custom script and setting, known problems and their fixes, a monthly update routine, and how to rebuild on new hardware.",
            ],
            challenges: [
                {
                    problem: "The whole server froze whenever its media drive got busy.",
                    solution: "Found the 2 TB drive sitting in a USB 2 enclosure, moved it inside onto SATA, and moved the last part of the apps’ system disk onto the SSD. The drive now reads at 108 MB/s instead of being capped by USB 2, and the freezes stopped.",
                },
                {
                    problem: "The SSD filled up, and every virtual machine paused at once.",
                    solution: "Traced the space to one storage disk, moved it to the larger drive, and turned on discard so deleted files free their space again. SSD use fell from 100% to 54%, and every app came back without losing data.",
                },
                {
                    problem: "Shutting down the apps took over a minute, and a full start took nearly 2½ minutes.",
                    solution: "Read the shutdown logs and found services waiting out timeouts on the network share and the clock service, fixed the order things stop in, and trimmed fixed delays at startup. The apps now shut down in about 15 seconds instead of 75, and the server is ready about 50 seconds sooner.",
                },
            ],
        },
    },
    {
        path: "growing-mushrooms",
        ready: true,
        title: "How to grow oyster mushrooms at home",
        hoverDescription: "A how-to guide that walks beginners through growing oyster mushrooms at home.",
        thumbnail: "/samples/previews/growing-oyster-mushrooms-at-home-thumb.png", // the top of its first page
        thumbnailTopic: "/samples/topics/oyster-mushrooms.jpg", // placeholder: “Pleurotus ostreatus” by Bernard Spragg, public domain, Wikimedia Commons
        genre: "How-to guide",
        // DRAFT: from the guide itself. Check each line, and replace the placeholder picture
        page: {
            kind: "writing",
            date: "2026",
            purpose: "Show beginners that growing gourmet mushrooms at home is cheap and manageable, then walk them through it.",
            audience: "Beginners with no gardening or lab experience who want a cheap, low-effort project at home.",
            format: "5 pages, PDF",
            previews: [{ src: "/samples/previews/growing-oyster-mushrooms-at-home-1.png", page: 1, alt: "Page 1 of the guide" }, { src: "/samples/previews/growing-oyster-mushrooms-at-home-2.png", page: 2, alt: "Page 2 of the guide" }],
            summary: "A five-page how-to guide to growing blue oyster mushrooms at home, from a syringe of spores to the first harvest.",
            challenges: [
                {
                    problem: "Growers’ guides assume you know terms like spawn, substrate, and pins.",
                    solution: "Explained each term in plain words the first time it appears.",
                },
                {
                    problem: "Beginners give up when a grow gets contaminated.",
                    solution: "Chose blue oysters, the most forgiving species, and covered keeping things clean before the first step.",
                },
                {
                    problem: "A grow takes about six weeks, so it’s hard to tell if it’s on track.",
                    solution: "Gave a timeline for each stage, and what to look for before moving on.",
                },
            ],
            sample: { label: "Download the guide (PDF)", href: "/samples/growing-oyster-mushrooms-at-home.pdf" },
        },
    },
    {
        path: "balatro-ante-mechanic",
        ready: true,
        title: "A beginner’s guide to Balatro’s ante mechanic",
        hoverDescription: "A game mechanics explainer that teaches new *Balatro* players how antes work, so their runs last longer.",
        thumbnail: "/samples/previews/balatro-ante-mechanic-thumb.png", // the top of its first page
        thumbnailTopic: "/samples/balatro/cover-thumb.jpg", // the game’s logo, from its cover art on Wikipedia
        genre: "Game mechanics explainer",
        // DRAFT: from the guide itself. Check each line, and the date
        page: {
            kind: "writing",
            date: "2026",
            purpose: "Explain *Balatro*’s ante mechanic, so new players plan for the later antes instead of losing to them.",
            audience: "New *Balatro* players still learning how a run works.",
            format: "3 pages, PDF",
            previews: [
                { src: "/samples/previews/balatro-ante-mechanic-1.png", page: 1, alt: "Page 1 of the guide" },
                { src: "/samples/previews/balatro-ante-mechanic-2.png", page: 2, alt: "The guide’s table of the score to beat in each blind of each ante" },
            ],
            summary: "A three-page explainer of how *Balatro*’s antes work, how fast their scores climb, and what that means for how to play.",
            decisions: [
                "Define terms early: ante, blind, and stake.",
                "Point readers to related topics using hyperlinks to other articles, tightening the focus of the article.",
                "Convey to readers that the game gets exponentially more difficult.",
                "Leave just enough out to tempt the reader into playing.",
            ],
            sample: { label: "Download the guide (PDF)", href: "/samples/balatro-ante-mechanic.pdf" },
        },
    },
    {
        path: "creative-writing",
        ready: true,
        title: "Short stories and a research project on computer science fiction",
        hoverDescription: "Two short stories, and a research project on writing fiction that turns computer science concepts into stories.",
        thumbnail: "/samples/previews/short-stories-thumb.png", // the top of the first story
        thumbnailTopic: "/samples/topics/amazing-stories-1926.jpg", // placeholder: Amazing Stories, April 1926, cover by Frank R. Paul, public domain
        genre: "Creative writing",
        // Two things on one page, as creative writing is a side note here: two stories, and the research
        // grant, shown by its proposal and talk (the story written for it is lost). No outcomes or
        // challenges: on creative work they read as forced
        page: {
            kind: "writing",
            date: "2021–2022",
            summary: "Two of my short stories, and a research project on writing fiction that turns computer science concepts into stories.",
            sample: { label: "Download the stories (PDF)", href: "/samples/short-stories.pdf" },
            youtube: {
                id: "hb2u9kJPV4E",
                title: "Experimenting with Computer Science Fiction, CMU Meeting of the Minds 2022",
                poster: "/samples/creative/surf-video-poster.jpg",
                caption: "My research presentation at Carnegie Mellon’s Meeting of the Minds, 2022.",
                group: "Research project",
            },
            previews: [
                { src: "/samples/previews/short-stories-1.png", page: 1, alt: "The opening of “Views From East 1st to Marble Hill”" },
                { src: "/samples/previews/short-stories-2.png", page: 7, alt: "The opening of “Shower Thought”" },
            ],
            documentsHeading: "", // two parts, each its own section
            groupIntros: {
                "Research project": "In 2021, Carnegie Mellon gave me a Summer Undergraduate Research Fellowship to write short stories that turn computer science concepts into fiction, in the style of Italo Calvino’s *Cosmicomics*. I presented what I found at Meeting of the Minds in 2022.",
            },
            documents: [
                { group: "Short stories", name: "“Views From East 1st to Marble Hill”", href: "/samples/creative/views-from-east-1st-to-marble-hill.pdf", description: "A day in New York, minute by minute, where the ordinary keeps tipping into the absurd. 6 pages, PDF." },
                { group: "Short stories", name: "“Shower Thought”", href: "/samples/creative/shower-thought.pdf", description: "A guided meditation that leads from a hot shower to the court of the Border Princes, where every visitor must choose whether to stay. 11 pages, PDF." },
                { group: "Research project", name: "Research proposal", href: "/samples/creative/surf-research-proposal.pdf", description: "Why there’s so little fiction about computer science, what Calvino’s stories offer, and how I planned to write my own. 4 pages, PDF." },
            ],
        },
    },
];

// The projects on the site: every one not marked hidden. Everything that lists or links to projects
// starts from this, so hiding one takes it off the site in one step
export const VisibleProjects: Project[] = ProjectList.filter((project) => !project.hidden);

// Whether a project's page can be linked to: it's on the site, marked ready, and has a page. A link that leads
// to "page not found" is worse than no link at all
export function hasLivePage(project: Project): boolean {
    return Boolean(!project.hidden && project.ready && project.page);
}

// Whether a link goes somewhere: any link outside the project pages does; a project page only once
// it can be linked to
export function isLive(href: string): boolean {
    const path = href.match(/^\/portfolio\/(.+)$/)?.[1];
    return !path || VisibleProjects.some((project) => project.path === path && hasLivePage(project));
}
