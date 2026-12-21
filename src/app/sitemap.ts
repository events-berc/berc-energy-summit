import type { MetadataRoute } from "next";
import { editionPath, publishedEditions } from "@/content/editions";
import { summitSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return summitSiteUrl
    ? publishedEditions.map(({ year }) => ({ url: new URL(editionPath(year), summitSiteUrl).href }))
    : [];
}
