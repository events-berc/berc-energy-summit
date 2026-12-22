import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import {
  currentEdition,
  currentEditionYear,
  editions,
  editionLinks,
  getEdition,
  getPastEditions,
  publishedEditions,
} from "../src/content/editions";
import type { EditionLink, SummitEdition } from "../src/content/editions/types";
import { editionMetadata } from "../src/lib/edition-metadata";

test("published edition records have unique years, matching registry keys and available artwork", () => {
  assert.equal(new Set(editionLinks.map(({ year }) => year)).size, editionLinks.length);
  assert.ok(publishedEditions.includes(currentEdition));
  assert.equal(currentEdition.year, currentEditionYear);
  for (const [year, record] of Object.entries(editions)) {
    const edition: SummitEdition = record;
    assert.match(year, /^\d{4}$/);
    assert.equal(edition.year, year);
    if (edition.heroImage) assert.ok(existsSync(`public${edition.heroImage}`), `Missing ${edition.heroImage}`);
    if (edition.logo) assert.ok(existsSync(`public${edition.logo.src}`), `Missing ${edition.logo.src}`);
    for (const day of edition.program) {
      assert.ok(day.dateTime.startsWith(`${year}-`), `Stale program date in ${year}`);
    }
  }
});

test("unpublished and external-only editions cannot resolve as local pages", () => {
  for (const year of ["2026", "9999", "2027-extra", "constructor", "__proto__", ""]) {
    assert.equal(getEdition(year), undefined);
  }
});

test("rollover lists retained local editions and external archives, excludes future years, and does not reorder its input", () => {
  const links: readonly EditionLink[] = Object.freeze([
    { year: "2026", theme: "External archive", href: "https://bercsummit2026.com/" },
    { year: "2029", theme: "Future", href: "/2029" },
    { year: "2027", theme: "Mid-Transition", href: "/2027" },
    { year: "2028", theme: "Next edition", href: "/2028" },
  ]);
  assert.deepEqual(getPastEditions("2028", links).map(({ href }) => href), [
    "/2027", "https://bercsummit2026.com/",
  ]);
  assert.equal(links[0].year, "2026");
  assert.equal(links[1].year, "2029");
  assert.deepEqual(getPastEditions("2027").map(({ year }) => year), ["2026"]);
});

test("a future edition gets its own metadata without rewriting the retained edition", () => {
  const origin = "https://bercenergysummit.com";
  const before = JSON.stringify(currentEdition);
  const nextYear = `${Number(currentEdition.year) + 1}` as SummitEdition["year"];
  const future: SummitEdition = {
    ...currentEdition,
    year: nextYear,
    name: `BERC Energy Summit ${nextYear}`,
    theme: ["A future theme"],
    description: "A future edition's description.",
  };
  const futureMetadata = editionMetadata(future, origin);
  assert.equal(futureMetadata.alternates?.canonical, `${origin}/${nextYear}`);
  assert.equal(futureMetadata.description, future.description);
  assert.equal(editionMetadata(currentEdition, origin).alternates?.canonical, `${origin}/${currentEdition.year}`);
  assert.equal(JSON.stringify(currentEdition), before);
});

test("local preview metadata does not introduce a production canonical", () => {
  assert.equal(editionMetadata(currentEdition, "").alternates, undefined);
});
