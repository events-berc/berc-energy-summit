import { edition2027 } from "./2027";
import { externalArchives } from "./archives";
import type { EditionLink, SummitEdition } from "./types";

// Register only editions ready to be publicly accessible. Never pick by calendar date.
export const editions = {
  "2027": edition2027,
} as const satisfies Record<string, SummitEdition>;

export const currentEditionYear = "2027" satisfies keyof typeof editions;
export const currentEdition = editions[currentEditionYear];
export const publishedEditions: readonly SummitEdition[] = Object.values(editions);

export function getEdition(year: string): SummitEdition | undefined {
  return publishedEditions.find((edition) => edition.year === year);
}

export function editionPath(year: SummitEdition["year"]): string {
  return `/${year}`;
}

export const editionLinks: readonly EditionLink[] = [
  ...externalArchives,
  ...publishedEditions.map((edition) => ({
    year: edition.year,
    theme: edition.theme.join(" "),
    href: editionPath(edition.year),
  })),
];

export function getPastEditions(
  year: SummitEdition["year"],
  links: readonly EditionLink[] = editionLinks,
): EditionLink[] {
  return links
    .filter((edition) => Number(edition.year) < Number(year))
    .sort((a, b) => Number(b.year) - Number(a.year));
}
