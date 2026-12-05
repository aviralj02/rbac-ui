import type { Metadata } from "next";
import { findPage, markdownPath } from "@/lib/pages";
import { site } from "@/lib/site";

/** Page metadata from the page registry, with a Markdown alternate link. */
export function pageMetadata(path: string): Metadata {
  const page = findPage(path);
  if (!page) throw new Error(`No page registered for ${path}`);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: {
      canonical: page.path,
      types: { "text/markdown": markdownPath(page.path) },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}
