import type { Metadata } from "next";
import { editionPath } from "../content/editions";
import type { SummitEdition } from "../content/editions/types";
import { summitSiteUrl } from "./site";

export function editionMetadata(
  edition: SummitEdition,
  origin: string | undefined = summitSiteUrl,
): Metadata {
  const title = `${edition.name} | ${edition.theme.join(" ")}`;
  // Both / and /YEAR identify the permanent year page, including after rollover.
  const url = origin ? new URL(editionPath(edition.year), origin).href : undefined;

  return {
    title,
    description: edition.description,
    openGraph: {
      title,
      description: edition.description,
      type: "website",
      ...(url ? { url } : {}),
    },
    ...(url ? { alternates: { canonical: url } } : {}),
  };
}
