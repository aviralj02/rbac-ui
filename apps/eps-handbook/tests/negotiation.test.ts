import { describe, expect, it } from "vitest";
import { prefersMarkdown } from "@/lib/negotiation";

describe("prefersMarkdown", () => {
  it.each([
    ["text/markdown", true],
    ["text/markdown, text/html;q=0.9", true],
    ["text/html;q=0.5, text/markdown", true],
    ["text/markdown, text/html", true],
    ["text/markdown;q=0.8, */*;q=0.1", true],
    ["TEXT/MARKDOWN", true],
  ])("serves Markdown for %s", (accept, expected) => {
    expect(prefersMarkdown(accept)).toBe(expected);
  });

  it.each([
    [null],
    [""],
    ["*/*"],
    ["text/*"],
    ["text/html"],
    [
      "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    ],
    ["text/html, text/markdown;q=0.5"],
    ["text/markdown;q=0"],
    ["text/markdown;q=abc"],
  ])("serves HTML for %s", (accept) => {
    expect(prefersMarkdown(accept)).toBe(false);
  });
});
