import type { DocSection } from "@/lib/content/types";
import { philosophySections } from "@/lib/content/philosophy";
import { reactSections } from "@/lib/content/react";
import { nextjsSections } from "@/lib/content/nextjs";
import { aboutSections } from "@/lib/content/about";
import { contactSections } from "@/lib/content/contact";
import { privacySections } from "@/lib/content/privacy";

export type SitePage = {
  /** Route path, e.g. "/" or "/react". */
  path: string;
  /** Document title used for <title>, Markdown H1 and llms.txt links. */
  title: string;
  /** One-line summary used for meta description, Markdown and llms.txt. */
  description: string;
  sections: DocSection[];
  /** Which llms.txt group the page belongs to. */
  group: "docs" | "project";
};

/**
 * Every HTML page on the site. The Markdown responses, llms.txt and the
 * sitemap are generated from this list, so a new page only needs adding here.
 */
export const sitePages: SitePage[] = [
  {
    path: "/",
    title: "rbac-ui: Role-Driven UI & EPS Framework",
    description:
      "Philosophy, permission grammar and use cases of rbac-ui, a lightweight tree-based RBAC framework for frontend applications.",
    sections: philosophySections,
    group: "docs",
  },
  {
    path: "/react",
    title: "rbac-ui React API Reference",
    description:
      "Install @rbac-ui/react and use its API: AccessProvider, useAccess, useHasAccess, useAccessList, useGuard, AccessGate and withAccess.",
    sections: reactSections,
    group: "docs",
  },
  {
    path: "/nextjs",
    title: "rbac-ui Next.js Integration",
    description:
      "Status of the rbac-ui Next.js integration guide (SSR, server components and route protection). Coming soon.",
    sections: nextjsSections,
    group: "docs",
  },
  {
    path: "/about",
    title: "About rbac-ui",
    description:
      "What rbac-ui is, what the project includes, who maintains it and what it does not do.",
    sections: aboutSections,
    group: "project",
  },
  {
    path: "/contact",
    title: "Contact rbac-ui",
    description:
      "How to report bugs, ask questions, contribute code or raise security issues for rbac-ui.",
    sections: contactSections,
    group: "project",
  },
  {
    path: "/privacy",
    title: "rbac-ui Privacy Policy",
    description:
      "What data the rbac-ui website and the @rbac-ui/react package collect: aggregate analytics on the site, nothing in the library.",
    sections: privacySections,
    group: "project",
  },
];

export function findPage(path: string): SitePage | undefined {
  const normalized =
    path.length > 1 && path.endsWith("/") ? path.replace(/\/+$/, "") : path;
  return sitePages.find((page) => page.path === (normalized || "/"));
}

/** URL of a page's Markdown twin, following the llms.txt `.md` convention. */
export function markdownPath(path: string): string {
  return path === "/" ? "/index.md" : `${path}.md`;
}
