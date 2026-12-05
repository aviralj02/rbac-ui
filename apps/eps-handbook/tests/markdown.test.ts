import { describe, expect, it } from "vitest";
import { sectionsToMarkdown } from "@/lib/markdown";
import { bullets, codeBlock, heading, paragraphs } from "@/lib/content/types";

describe("sectionsToMarkdown", () => {
  it("renders every block kind", () => {
    const md = sectionsToMarkdown([
      {
        title: "Intro",
        blocks: [
          paragraphs("One `code`.", "Two."),
          bullets("a", "b"),
          heading("`useAccess()`"),
          codeBlock("npm i x", "Install"),
        ],
      },
      { title: "Sub", level: 2, blocks: [paragraphs("Nested.")] },
    ]);
    expect(md).toBe(
      [
        "## Intro",
        "One `code`.\n\nTwo.",
        "- a\n- b",
        "#### `useAccess()`",
        "Install\n\n```\nnpm i x\n```",
        "### Sub",
        "Nested.",
      ].join("\n\n"),
    );
  });

  it("uses a longer fence when code contains a fence", () => {
    const md = sectionsToMarkdown([
      { title: "T", blocks: [codeBlock("```js\nx\n```")] },
    ]);
    expect(md).toContain("````\n```js\nx\n```\n````");
  });
});
