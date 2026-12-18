# Fixes to make in the writing-sample PDFs

Errors found when adding these samples (2026-12-08). Fix them in the source documents, export again,
replace the file in public/samples/, then run `python scripts/render-pages.py` (the pages shown on each project page)
and `python scripts/render-previews.py` (the Selected works thumbnails).

## What makes Anthropic’s research articles clear and information-rich?
public/samples/anthropic-research-articles-key-feature-analysis.pdf

- [ ] p.1: the title is still "Is Anthropic Communicating Its Research Clearly?". Change it to match the site: "What Makes Anthropic’s Research Articles Clear and Information-Rich?" Change the subtitle to match the site too: "Key Feature Analysis Comparing Anthropic’s Research Articles with Scientific Press Releases and Student Academic Writing".
- [ ] p.1: "7 different teams", but only 5 are listed.
- [ ] p.2: the page is two-thirds empty: its text stops after the results summary and the table of contents starts a new page. Remove that page break or move the table of contents up, as pages 1 and 2 are the first two shown in the site's row of pages on a laptop.
- [ ] p.7: "EurekaArticles" (twice) should be EurekAlert!.
- [ ] p.8, student academic writing section: opens "We collected a corpus of scientific press releases" (should be student academic writing).
- [ ] p.8: leftover "MICUSP's website EurekaArticles blocks automated access".
- [ ] p.8 says the papers were written in 2007; Table 1.2 says 2009.
- [ ] p.9: Table 1.2 title spells "Bachelor & Smith".
- [ ] p.9: "more successful in recreating the MICUSP corpus … than … the student academic writing": should probably say the press releases.
- [ ] p.10: "We divide each feature's count by 1000": rates are per 1,000 words, so divide by the text's length (then multiply by 1,000).
- [ ] p.15: the student academic writing section says "between the research articles and the scientific press releases".
- [ ] p.19, Table 2.5: bullet fragment "in press releases", and "because both genres were" is cut off.
- [ ] p.23: "Four of the themes" is followed by five.
- [ ] p.25, citation 1: "Clade" should be Claude.

## A beginner's guide to Balatro's ante mechanic
public/samples/balatro-ante-mechanic.pdf

- [ ] p.1: "the small, medium, and boss blind": the game (and the table) calls it the Big Blind.
- [ ] p.3: "avoid Jimbo … from taking" should be "stop Jimbo … from taking".
- [ ] p.2: "(Table generated using Google AI)" may read poorly in a writing portfolio. The values match the game's white stake.

## What happens when you type “youtube.com” into the web browser?
public/samples/what-happens-when-you-type-youtube-com.pdf

- [ ] p.2: "lets go through each step" should be "let's".
