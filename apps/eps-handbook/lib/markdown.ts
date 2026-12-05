import type { DocBlock, DocSection } from "@/lib/content/types";
import { markdownPath, sitePages, type SitePage } from "@/lib/pages";
import { absoluteUrl, site } from "@/lib/site";

function blockToMarkdown(block: DocBlock): string {
  switch (block.kind) {
    case "paragraphs":
      return block.items.join("\n\n");
    case "bullets":
      return block.items.map((item) => `- ${item}`).join("\n");
    case "heading":
      return `#### ${block.text}`;
    case "code": {
      const fence = block.code.includes("```") ? "````" : "```";
      const body = `${fence}\n${block.code}\n${fence}`;
      return block.title ? `${block.title}\n\n${body}` : body;
    }
  }
}

export function sectionsToMarkdown(sections: DocSection[]): string {
  return sections
    .map((section) => {
      const hashes = (section.level ?? 1) === 1 ? "##" : "###";
      const parts = [`${hashes} ${section.title}`];
      for (const block of section.blocks) parts.push(blockToMarkdown(block));
      return parts.join("\n\n");
    })
    .join("\n\n");
}

export function pageToMarkdown(page: SitePage): string {
  const footer = [
    "---",
    `Canonical HTML: ${absoluteUrl(page.path)}`,
    `Site index for agents: ${absoluteUrl("/llms.txt")}`,
    `Source code: ${site.githubUrl}`,
  ].join("\n");

  return (
    [
      `# ${page.title}`,
      `> ${page.description}`,
      sectionsToMarkdown(page.sections),
      footer,
    ].join("\n\n") + "\n"
  );
}

export function notFoundMarkdown(path: string): string {
  const pages = sitePages.map(
    (p) => `- [${p.title}](${absoluteUrl(markdownPath(p.path))})`,
  );

  return (
    [
      "# 404: Page not found",
      `There is no page at \`${path}\` on ${site.name}. It may have moved, or the URL may contain a typo.`,
      "## Where to go instead",
      [
        `- [llms.txt](${absoluteUrl("/llms.txt")}): index of every page, written for agents`,
        `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
        ...pages,
      ].join("\n"),
    ].join("\n\n") + "\n"
  );
}
