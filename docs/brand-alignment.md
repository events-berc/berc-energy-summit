# 2027 brand alignment

Source: [BERC Summit 2027 brand toolkit](https://drive.google.com/file/d/11SU_TZiT3ExInLnCNPpLP6m20Z870h2Q/view), with the original logos, WOFF2 files, and SIL font licenses from the ZIP in the same Drive folder. Implemented December 22, 2026, using Tomas's accompanying instructions where they are more specific than the PDF. This document supersedes the initial design notes in `homepage-preview.md`.

## Shared settings

`src/components/summit/v1/summit.module.css` owns the exact brand palette, typography scale, button and date-pill treatment, focus styling, and photo overlay. A shared `lightSection` context changes text, heading, rule, and focus colors together, preventing yellow text on white. Dark Azure and white sections alternate. Only pills and buttons have rounded corners. BERC Orange appears once as the sponsorship callout rule; small dark-section rules use BERC Yellow. Eyebrows use the section text color so the two yellows are not placed next to one another.

`src/app/globals.css` loads six original toolkit WOFF2 files from `public/fonts` for Saira Expanded Black and Barlow Semi Condensed Regular, Medium, SemiBold, Bold, and Bold Italic. Font synthesis is disabled. Both font licenses are distributed under `public/fonts/licenses`.

The 2027 edition owns the intact white-text lockup and its intrinsic 1813 x 289 dimensions. It is shown at 300px on desktop and 240px on mobile, with proportional sizing and clear space. The original dark-text lockup is available locally for future use on white, at widths below 600px. The logo is never recolored or rebuilt with HTML text.

The hero uses the supplied 1920 x 1080 [HeroPhotoNoTreatment.png](https://drive.google.com/file/d/1jtKpbKu83goBH1e9OvxLWNbY86THimaG/view), saved unchanged at `public/images/2027/hero-pylons.png`. It was added after Tomas supplied the new photos on December 22, 2026. Both the hero and existing About BERC photograph receive the shared 66%-opacity Dark Azure layer plus a fade from transparent at 45% to solid Azure at 95%. The supplied pre-tinted HeroPhotoTreatment.png is a reference only, to avoid applying the tint twice. There is no text shadow. The previously generated pylon asset remains unused, and no photo was extracted from the PDF. Team headshots remain in full color, with square crops.

The main event location is written as University of California, Berkeley. Detailed Haas, Chou Hall, and Spieker Forum information is retained. The theme is presented with its subtitle and colon. Program content, all 11 team members and their profiles, map and email links, permanent year routes, and the external 2026 archive are retained. No speaker, ticket, or sponsor example from the PDF was added as confirmed content.

## Verification

- Production build, five existing edition tests, four production route tests, and targeted ESLint checks passed.
- Visually inspected the local production preview in Edge at desktop width and responsive widths of 390px and 320px.
- Checked the program button navigation, stacked program cards, venue/map layout, square mobile team portrait, and visible keyboard focus on the skip link.
- Text uses the brand's accessible Azure/white and Azure/yellow pairs. Orange is used as a decorative shape, not small text. Photo contrast is additionally covered by the shared tint and fade; the actual photo remains subject to visual checking when replaced.

## Exceptions and pending assets

- At Tomas's request, the mobile headline now keeps each phrase on its own line, including the complete "Mid-Transition:" phrase. It stays at 34px on standard phones and scales down to approximately 29px at 320px to avoid splitting the phrase or causing horizontal overflow. This narrow-phone size adjustment supersedes the PDF's fixed 34px mobile size.
- The supplied hero photograph replaces the interim solid background. The original files and pre-tinted reference are retained in the ignored local `.preview/brand/latest` folder. The newer square logo exports have large transparent margins; the existing toolkit lockups remain in use at their correct visible width.
- The migration session confirmed that BERC accepted a repository transfer and imported it into a new Vercel project. GitHub metadata independently identifies `events-berc/berc-energy-summit` as the transferred, non-fork repository. The local `origin` now uses that address. The branding and hero changes are prepared for `summit-2027-preview`; domain and hosting configuration remain separate from this update.
