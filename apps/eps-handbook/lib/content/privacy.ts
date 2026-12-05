import type { DocSection } from "@/lib/content/types";
import { bullets, paragraphs } from "@/lib/content/types";

export const privacySections: DocSection[] = [
  {
    title: "Privacy Policy",
    blocks: [
      paragraphs(
        "This policy covers the rbac-ui website at https://www.rbacui.com and the `@rbac-ui/react` npm package. The short version: the website collects only aggregate visit statistics, and the library collects nothing at all.",
      ),
    ],
  },
  {
    title: "The website",
    blocks: [
      bullets(
        "There are no accounts, sign-up forms, newsletters or comment boxes, so the site never asks you for personal information.",
        "The site uses OneDollarStats (onedollarstats.com) for privacy-friendly, aggregate analytics such as page views and referrers. It is used to learn which pages are read, not to identify or follow individual visitors, and the site sets no advertising or tracking cookies of its own.",
        "The site is hosted on Vercel. Like any web host, Vercel processes standard request data (such as IP address and user agent) to serve pages and protect against abuse.",
        "Links to GitHub and npm take you to those services, whose own privacy policies apply.",
      ),
    ],
  },
  {
    title: "The library",
    blocks: [
      paragraphs(
        "`@rbac-ui/react` runs entirely inside your application. It makes no network requests, writes nothing to storage and sends no telemetry. The permission strings you pass to `<AccessProvider />` stay in your app's memory and are never transmitted anywhere by rbac-ui.",
      ),
    ],
  },
  {
    title: "Changes and questions",
    blocks: [
      paragraphs(
        "If this policy changes, the updated version will be published on this page and the change will be visible in the project's public Git history. Questions about privacy can be raised as an issue at https://github.com/aviralj02/rbac-ui/issues.",
      ),
    ],
  },
];
