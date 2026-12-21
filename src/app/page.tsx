import EditionPage from "@/components/summit/EditionPage";
import { currentEdition } from "@/content/editions";
import { editionMetadata } from "@/lib/edition-metadata";

export const metadata = editionMetadata(currentEdition);

export default function Home() {
  return <EditionPage edition={currentEdition} />;
}
