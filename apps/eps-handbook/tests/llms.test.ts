import { describe, expect, it } from "vitest";
import { buildLlmsTxt } from "@/lib/llms";
import { markdownPath, sitePages } from "@/lib/pages";
import { agentResponse } from "@/lib/agent-response";

describe("llms.txt", () => {
  const txt = buildLlmsTxt();
  const lines = txt.split("\n");

  it("follows the llmstxt.org structure", () => {
    expect(lines[0]).toBe("# rbac-ui");
    expect(lines[1]).toBe("");
    expect(lines[2]).toMatch(/^> \S/);
    // Free-form text between the summary and the first H2 has no headings.
    const firstH2 = lines.findIndex((l) => l.startsWith("## "));
    expect(lines.slice(3, firstH2).some((l) => /^#/.test(l))).toBe(false);
    // Only H2 headings after the H1.
    expect(lines.slice(1).filter((l) => /^#{1,6} /.test(l))).toEqual(
      lines.slice(1).filter((l) => /^## /.test(l)),
    );
    expect(txt).toContain("## Optional");
  });

  it("includes when-to-use guidance for agents", () => {
    expect(txt).toContain("**When to use rbac-ui.**");
    expect(txt).toContain("**When not to use it.**");
    expect(txt).toContain("**How to use it.**");
    expect(txt).toContain("npm install @rbac-ui/react");
  });

  it("links every page's Markdown twin, and each link resolves", () => {
    for (const page of sitePages) {
      const url = `https://www.rbacui.com${markdownPath(page.path)}`;
      expect(txt).toContain(`](${url})`);
      expect(agentResponse(markdownPath(page.path), null)!.status).toBe(200);
    }
  });

  it("formats links as llms.txt list items", () => {
    const sectionLines = lines.slice(
      lines.findIndex((l) => l.startsWith("## ")),
    );
    for (const line of sectionLines.filter((l) => l.startsWith("- "))) {
      expect(line).toMatch(/^- \[[^\]]+\]\(https:\/\/[^)]+\)(: .+)?$/);
    }
  });
});
