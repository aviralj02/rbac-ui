/**
 * Single source of truth for site identity, used by page metadata, JSON-LD,
 * llms.txt and the Markdown responses served to agents.
 */
export const site = {
  name: "rbac-ui",
  url: "https://www.rbacui.com",
  tagline: "Role-Driven UI & EPS Framework",
  description:
    "Role-driven UI & EPS framework: deterministic, tree-based access control for modern frontend apps.",
  packageName: "@rbac-ui/react",
  installCommand: "npm install @rbac-ui/react",
  githubUrl: "https://github.com/aviralj02/rbac-ui",
  githubOwnerUrl: "https://github.com/aviralj02",
  issuesUrl: "https://github.com/aviralj02/rbac-ui/issues",
  npmUrl: "https://www.npmjs.com/package/@rbac-ui/react",
  /**
   * Public contact details for the Organization JSON-LD.
   * Left empty on purpose: fill these in to publish them. Empty values are
   * omitted from the structured data, never rendered as placeholders.
   */
  contact: {
    email: "",
    address: {
      streetAddress: "",
      addressLocality: "",
      addressRegion: "",
      postalCode: "",
      addressCountry: "",
    },
  },
} as const;

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}
