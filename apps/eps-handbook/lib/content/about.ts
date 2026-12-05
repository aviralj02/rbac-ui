import type { DocSection } from "@/lib/content/types";
import { bullets, paragraphs } from "@/lib/content/types";

export const aboutSections: DocSection[] = [
  {
    title: "About rbac-ui",
    blocks: [
      paragraphs(
        'rbac-ui is an open-source, tree-based access control framework for frontend applications. It turns a flat list of permission strings such as `ui:dashboard` or `!ui:dashboard:checklist` into a permission tree, and answers the question "can this user see or use this part of the UI?" in O(depth) time.',
        "The project is published on npm as `@rbac-ui/react` (React bindings with the core engine bundled in) and developed in the open on GitHub. The site you are reading, the EPS handbook, documents the permission grammar, the philosophy behind it and the React API.",
      ),
    ],
  },
  {
    title: "What the project includes",
    blocks: [
      bullets(
        "A framework-agnostic core engine that parses permission tokens, builds a tree and evaluates access, including deny (`!`) rules.",
        "React bindings: `<AccessProvider />`, `useAccess()`, `useHasAccess()`, `useAccessList()`, `useGuard()`, `<AccessGate />` and `withAccess()`.",
        "This handbook, with guidance on naming permissions, typed tokens and managing access from an admin dashboard.",
        "A playground app in the repository that shows the bindings in a small dashboard.",
      ),
    ],
  },
  {
    title: "Who maintains it",
    blocks: [
      paragraphs(
        "rbac-ui is maintained by GitHub user `aviralj02` as an independent open-source project. It is not affiliated with any company and has no paid tier. Bug reports, questions and pull requests are welcome on GitHub.",
      ),
    ],
  },
  {
    title: "What rbac-ui is not",
    blocks: [
      paragraphs(
        "rbac-ui controls what the interface shows. It is not an authentication provider and it does not replace authorization on your server: your backend must still check every request. Treat the permissions you pass to rbac-ui as a guide for visibility, and keep the server as the source of truth.",
      ),
    ],
  },
];
