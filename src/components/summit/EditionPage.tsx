import { currentEditionYear, getPastEditions } from "@/content/editions";
import type { SummitEdition } from "@/content/editions/types";
import SummitPageV1 from "./v1/SummitPage";

// Add future designs here; keep v1 available for editions that use it.
export default function EditionPage({ edition }: { edition: SummitEdition }) {
  switch (edition.template) {
    case "v1":
      return (
        <SummitPageV1
          edition={edition}
          pastEditions={getPastEditions(edition.year)}
          isCurrent={edition.year === currentEditionYear}
        />
      );
  }
}
