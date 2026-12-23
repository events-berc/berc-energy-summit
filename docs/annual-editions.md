# Annual editions

## Routes and ownership

`/` renders `currentEdition` from `src/content/editions/index.ts`. The selection is explicit, not based on the system clock. `/2027` renders the same data and template through `src/app/[year]/page.tsx`. Only registered years are generated; unpublished years and arbitrary slugs return 404.

Each edition owns its copy, dates, program, contact email, hero path, and template version in a separate typed file. The root layout owns only shared site metadata. A single metadata helper creates year-specific page titles, descriptions, Open Graph metadata, and canonical URLs. With `SUMMIT_SITE_URL` configured, both `/` and the current year route canonicalize to that year's permanent URL. The sitemap contains permanent local year pages and omits external archives. Without an origin, previews remain noindex and have no production canonical or sitemap URLs.

Optional `themeOverview`, `aboutSummit`, `sponsorship`, `eventDetails`, `organization`, and `team` records provide the longer homepage sections. These are rendered by separate components within the edition's template. The event-details dates come from the edition's `dates` field; update its address, map, hours, and travel guidance as needed.

Populate `sponsorship.supporters` only with confirmed current-year names and local logo paths. Each supporter may also have a website URL and a `tier` (`Gold`, `Silver`, or `Bronze`); supporters without a tier appear under Partners. Populate `team.members` with the current year's names, roles, optional local headshot paths, and optional `linkedin` profile URLs. Members without headshots display initials. Empty arrays display the respective announcement instead of importing historical sponsor logos or team profiles. No external messages are sent by the sponsorship mail link.

The footer automatically lists editions earlier than the viewed year, newest first. Once an edition is no longer current, its page displays an archive notice linking to `/`. The 2026 archive remains at its existing external URL; its components, assets, and PDF are preserved for a later migration. Do not register a local 2026 edition until that migration is ready.

## Add the next Summit

1. Copy `src/content/editions/2027.ts` to a new year file. Give the exported constant a matching name and retain `satisfies SummitEdition`. Supply that year's intact logo lockup; do not reuse the 2027 logo on a later edition.
2. Update every edition-specific field, including `year`, `name`, all visible dates, program `dateTime` values, description, email, hero path, and program wording. The typed interface catches missing fields; tests also catch mismatched years and missing artwork. Start with broad topics while sessions are developing.
3. Add new assets in a distinct year directory, for example `public/images/2028/hero.jpg`; point the record at `/images/2028/hero.jpg`. Both `heroImage` and the edition's `logo` record are optional. Omit `heroImage` for a solid Dark Azure hero; when present it receives the shared 66% overlay and 45%-95% fade. Preserve older asset paths. The generated 2027 pylon image is retained as an unused historical asset.
4. If the current design is suitable, use `template: "v1"`. For a redesigned edition, create a sibling `src/components/summit/v2/` template with its own CSS module and theme variables, extend the template union in `types.ts`, and add its branch in `EditionPage.tsx`. Shared component changes affect every edition using that version: keep them to intentional shared fixes; use a new version for visual redesigns. Keep global CSS limited to basic resets and defaults.
5. Import the new record into `index.ts` and add it to `editions`. Registration makes its year page public in the next build. Work on unregistered draft records until ready. Leave all earlier records registered.
6. Change `currentEditionYear` when ready for `/` to show the new Summit. TypeScript requires it to be a registered key. The previous year stays at its existing route and is automatically listed in the new edition's footer.
7. Run `npm test`, `npm run build`, `npm run test:routes`, and the targeted lint command in the README. The route tests use an isolated production server and stop it afterward. Check `/`, both year URLs, footer links, and mobile layout before an authorized release.

## External archives

Add external-only editions to `archives.ts`. Each year must be unique across local records and external links. When migrating an external archive into this site, remove that external entry in the same change that registers its local record, so the footer uses the permanent local URL. Preserve the original historical content rather than populating old editions with new-year copy.

## Current scope

The 2027 homepage now implements concept A: a topic-led program preview without tentative times or unannounced speaker names. The comparison is in `docs/mockups/agenda-comparison.png`. Optional `programLabel`, `programAnnouncement`, and per-day `topics` fields support this layout while editions without them can keep a simple two-day summary. This structure does not add a CMS, registration service, deployment, or domain changes.
