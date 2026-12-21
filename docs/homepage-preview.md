# 2027 homepage preview notes

## Reference and content

Reviewed the existing Git diff and `../berc-summit-transfer-plan.pdf` before modifying the homepage. No AGENTS.md files were found in the repo or its ancestor directories. The transfer plan describes prior domain and ownership handoffs; this session follows Tomas's requested future domain, `bercenergysummit.com`, and makes no external changes.

Design reference: Theme 3, slides 7–9 of [BERC Energy Summit Website Themes.pdf](https://drive.google.com/file/d/1gOKydBpVw4Wsznmhtifusflvcju-wIRP/view). Used dusk transmission towers, navy sections, yellow headlines and program bars, and numbered theme cards. The PDF contains flattened mockups with text, so it is not used as a page background. Existing logo assets are reused.

Dates: February 24–25, 2027, confirmed by Tomas on December 21, 2026. The program follows the selected concept A: subjects grouped by day, with a visible notice that the agenda is developing. Subjects are drawn from slides 1 and 3 of the [current planning deck](https://docs.google.com/presentation/d/1YYJhXlcfzLfpchyVN1pomHfJ5Cxut9UC/edit). Titles are shortened and related subjects are grouped for the public preview. Tentative times, session formats, candidate organizations, and unannounced speaker names are omitted. The deck's career mixer wording replaces the older career-fair heading. Detailed agenda and speakers remain to be announced.

## Hero asset

Saved asset: `public/images/2027-grid-dusk.png`. Its path is configured in `src/content/editions/2027.ts`; page and styles now live in `src/components/summit/v1/`.

Created with the built-in image generation tool using this final prompt:

> Create a clean website background photo only, no typography, no logos, no UI. Wide landscape 16:9. Three tall steel lattice electricity transmission towers in silhouette at dusk, one tall near center, one on each side, power lines converge into the distance. Deep navy and teal blue clouded sky, muted golden amber sunset near the lower horizon, dark vegetation and distant city silhouettes at bottom. Cinematic photographic realism, restrained contrast suitable behind a large yellow headline centered over the image. Inspired by an energy summit theme about managing today's energy system and building the future. Must be only the landscape photo. No text, letters, watermark, labels, borders, buttons or layout elements.

## Verification

The homepage includes the theme narrative and five guiding questions, the 20th-Summit introduction, Sponsors & Partners, Event Details, About BERC, and an Organizing Team section. The campus photo, address, Google map, and BERC background are adapted from the preserved 2026 source. Daily hours and check-in remain forthcoming; 2026's April dates, Earth Day label, hours, sponsor logos, and team profiles are not carried onto the 2027 page. The travel cards retain transit, parking, and accommodation guidance without repeating an unverified walking time or potentially outdated hotel names. Sponsors can be supplied later in the 2027 content record. The team now lists the 11 people supplied by Tomas, with roles and LinkedIn links. Lukin and Tomas reuse their existing local headshots; the other nine headshots were saved from the supplied LinkedIn profiles through the browser. All photos are served locally, and optional missing photos fall back to initials. Academic programs and affiliations were treated as background notes, not added to public titles.

- Production build passed (`next build`).
- ESLint passed for the app, edition content, shared helpers, Summit components, and tests.
- Visually checked desktop in Edge and responsive widths of 390px and 320px.
- Clicked “Explore the program” at desktop and mobile widths; the URL changed to `#program` and the two-day overview scrolled into view.
- Checked mobile program stacking, text wrapping, footer contact, and the 2026 archive link destination.
- Event Details shows an embedded map on wider screens and keeps the direct Google Maps link on phones.
- Repaired the npm lockfile's inconsistent `commander` dependency resolution to enable local installation; application dependency declarations are unchanged.

## Remaining launch decisions

- Detailed program, speakers, sponsors, registration URL and timing.
- Approval of generated hero artwork or replacement with a licensed photograph.
- Which external past editions to migrate locally. Annual year routes and template versioning are now documented in `annual-editions.md`.
- Hosting ownership and domain setup for `bercenergysummit.com`, separate from this local preview.

Temporary reference PDFs, extracted images, PDF tooling, and server logs are ignored in `.preview/`.
