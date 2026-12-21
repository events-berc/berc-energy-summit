import { notFound } from "next/navigation";
import EditionPage from "@/components/summit/EditionPage";
import { getEdition, publishedEditions } from "@/content/editions";
import { editionMetadata } from "@/lib/edition-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedEditions.map(({ year }) => ({ year }));
}

type Props = { params: Promise<{ year: string }> };

export async function generateMetadata({ params }: Props) {
  const edition = getEdition((await params).year);
  if (!edition) notFound();
  return editionMetadata(edition);
}

export default async function YearPage({ params }: Props) {
  const edition = getEdition((await params).year);
  if (!edition) notFound();
  return <EditionPage edition={edition} />;
}
