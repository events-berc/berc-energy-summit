# BERC Energy Summit

Local 2027 homepage for the annual Summit, built with Next.js.

## Local preview

Use Node.js 20.9 or newer and npm:

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3000
```

Open http://127.0.0.1:3000. The server binds to the local computer only.

```sh
npm run build
npm test
npm run test:routes
npx eslint src/app src/content src/lib src/components/summit tests
```

`test:routes` requires both `npm test` and `npm run build` first. It starts an isolated local production server on an available port, checks routes and metadata, then stops it. The normal development preview is unaffected.

## Editing

- `src/content/editions/2027.ts`: 2027 event copy, dates, artwork, program, and contact.
- `src/content/editions/index.ts`: published editions and the edition shown at `/`.
- `src/content/editions/archives.ts`: external archive links, including the 2026 site.
- `src/content/editions/types.ts`: required fields for every local edition.
- `src/components/summit/v1/`: reusable page and scoped styles for the current design.
- `src/app/[year]/page.tsx`: permanent year routes, generated from the registry.
- `public/images/2027-grid-dusk.png`: generated hero image; see `docs/homepage-preview.md` for provenance.

February 24–25, 2027 was confirmed by Tomas on December 21, 2026. The venue is UC Berkeley Haas School of Business, primarily Spieker Forum at Chou Hall. The detailed agenda and speakers remain to be announced.

## Annual home and archives

The intended permanent home is `bercenergysummit.com`. The homepage links to the existing 2026 site at https://bercsummit2026.com/. Original Summit components, headshots, sponsor assets, and agenda PDF remain in the repo for archival work. They are not presented as 2027 speakers or sponsors.

The review site is https://berc-summit-2027-preview.vercel.app, hosted in the separate Vercel project `tomas-project2/berc-summit-2027-preview`. Its production branch is `summit-2027-preview`, so pushes to that branch update the shared review address. Vercel's environment label is Production within this review project; the Summit's custom domain is not connected. GitHub `main` remains unchanged.

Leave `SUMMIT_SITE_URL` unset for previews; the metadata marks the site noindex. Set it to the confirmed production origin only when preparing a separately authorized launch. `.vercelignore` excludes local credentials, temporary reference tooling, documentation, and build artifacts from CLI uploads. Images under `public/images` are included and served by the deployed site.

The homepage `/` shows the explicitly selected current edition. `/2027` is the permanent 2027 URL. Unregistered years return 404. Each year's metadata and canonical refer to its permanent URL; the production sitemap lists local year pages. The 2026 site remains an external archive; a local `/2026` page is not yet migrated.

See [docs/annual-editions.md](docs/annual-editions.md) for the annual rollover checklist and design-version policy. The 2027 agenda uses concept A: topics grouped by day, with a developing-program notice and no tentative times or unannounced speakers. Edit the topic titles and descriptions in `2027.ts`.
