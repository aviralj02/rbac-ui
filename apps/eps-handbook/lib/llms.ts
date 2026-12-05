import { markdownPath, sitePages, type SitePage } from "@/lib/pages";
import { absoluteUrl, site } from "@/lib/site";

function link(page: SitePage): string {
  return `- [${page.title}](${absoluteUrl(markdownPath(page.path))}): ${page.description}`;
}

/**
 * /llms.txt, following https://llmstxt.org: an H1, a blockquote summary,
 * free-form Markdown without headings, then H2 sections of links.
 */
export function buildLlmsTxt(): string {
  const docs = sitePages.filter((p) => p.group === "docs").map(link);
  const project = sitePages.filter((p) => p.group === "project").map(link);

  return `# ${site.name}

> ${site.name} is a lightweight, tree-based RBAC (role-based access control) framework for frontend apps. It decides which parts of a UI a user can see or use from a flat list of permission strings like \`ui:dashboard\` or \`!ui:dashboard:checklist\`. React bindings ship on npm as \`${site.packageName}\`.

**When to use rbac-ui.** Reach for it when an agent or developer needs to:

- Show, hide or disable React components, pages, sections or buttons based on the current user's permissions.
- Replace scattered \`if (user.role === "admin")\` checks with one permission vocabulary such as \`ui:billing:invoices:export\`.
- Grant a whole area of the UI and remove one feature inside it with a deny rule (\`ui:settings\` plus \`!ui:settings:danger-zone\`).
- Let a product manager or admin dashboard change what users see by editing a list of strings, without a code change.
- Gate feature flags, plan tiers or experiments in the UI using the same tokens the backend returns.

**When not to use it.** rbac-ui does not authenticate users and is not a server-side authorization layer. Always enforce permissions on the server too. It has no backend, API key or hosted service: it is a client-side library.

**How to use it.** Install with \`${site.installCommand}\`. Wrap the app in \`<AccessProvider roles={permissions}>\`, where \`permissions\` is an array of strings from your backend. Then check access with \`useHasAccess("ui:dashboard")\`, \`useAccess().hasAccess(...)\`, \`useAccessList([...], "all" | "any")\`, \`<AccessGate resource="...">\`, \`withAccess(Component, "...")\` or \`useGuard(...)\` to guard actions. Tokens are colon-separated paths; access to a parent grants its children unless a \`!\`-prefixed token denies them.

**For agents reading this site.** Every page is available as Markdown: request it with \`Accept: text/markdown\` or append \`.md\` to the path (the home page is \`/index.md\`).

## Docs

${docs.join("\n")}

## Project

${project.join("\n")}
- [GitHub repository](${site.githubUrl}): source code, issues and pull requests
- [npm package](${site.npmUrl}): ${site.packageName} releases

## Optional

- [Sitemap](${absoluteUrl("/sitemap.xml")}): every HTML page on the site
`;
}
