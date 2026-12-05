import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { sitePages } from "@/lib/pages";
import sitemap from "@/app/sitemap";

const appDir = join(__dirname, "..", "app");

describe("page registry", () => {
  it("has a route file for every registered page", () => {
    for (const page of sitePages) {
      const file = join(appDir, page.path, "page.tsx");
      expect(existsSync(file), file).toBe(true);
    }
  });

  it("feeds the sitemap", () => {
    expect(sitemap().map((e) => e.url)).toEqual(
      sitePages.map((p) =>
        new URL(p.path, "https://www.rbacui.com").toString(),
      ),
    );
  });

  it.each(["/about", "/contact", "/privacy"])(
    "%s has at least 500 characters of content",
    (path) => {
      const page = sitePages.find((p) => p.path === path)!;
      const text = page.sections
        .flatMap((s) =>
          s.blocks.flatMap((b) =>
            b.kind === "code"
              ? [b.code]
              : b.kind === "heading"
                ? [b.text]
                : b.items,
          ),
        )
        .join(" ");
      expect(text.length).toBeGreaterThanOrEqual(500);
    },
  );

  it("puts the product name and API in the React docs title", () => {
    const react = sitePages.find((p) => p.path === "/react")!;
    expect(react.title).toMatch(/rbac-ui.*API/);
  });
});
