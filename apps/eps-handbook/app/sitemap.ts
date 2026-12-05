import type { MetadataRoute } from "next";
import { sitePages } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return sitePages.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified,
  }));
}
