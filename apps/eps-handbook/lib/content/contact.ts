import type { DocSection } from "@/lib/content/types";
import { bullets, paragraphs } from "@/lib/content/types";

export const contactSections: DocSection[] = [
  {
    title: "Contact",
    blocks: [
      paragraphs(
        "rbac-ui is developed in the open, so the fastest way to reach the maintainer is on GitHub. Every conversation there is public, which means the answer to your question can help the next person who has it too.",
      ),
    ],
  },
  {
    title: "Where to go",
    blocks: [
      bullets(
        "Bug reports and feature requests: open an issue at https://github.com/aviralj02/rbac-ui/issues. Include the version of `@rbac-ui/react`, the permission list you passed to `<AccessProvider />` and the check that returned an unexpected result.",
        "Questions about using the library: open an issue with the question label, or read the React API reference at https://www.rbacui.com/react first.",
        "Code contributions: fork https://github.com/aviralj02/rbac-ui and open a pull request against `main`.",
        "Package releases and versions: see https://www.npmjs.com/package/@rbac-ui/react.",
      ),
    ],
  },
  {
    title: "Security issues",
    blocks: [
      paragraphs(
        "If you find a problem that could let a user see or trigger UI they should not have access to, please describe the impact in a GitHub issue without a working exploit, and the maintainer will follow up on a private channel. Remember that rbac-ui decides what the interface shows; your server must still authorize every request.",
      ),
    ],
  },
  {
    title: "Response times",
    blocks: [
      paragraphs(
        "rbac-ui is maintained by one person in their own time, so there is no guaranteed response time. Issues with a clear reproduction are usually the quickest to resolve.",
      ),
    ],
  },
];
