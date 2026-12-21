import type { MetadataRoute } from "next";
import { summitSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(summitSiteUrl ? { sitemap: new URL("/sitemap.xml", summitSiteUrl).href } : {}),
  };
}
