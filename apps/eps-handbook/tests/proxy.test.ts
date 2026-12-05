import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { config, proxy } from "@/proxy";

const matcher = new RegExp(`^${config.matcher[0]}$`);

describe("proxy", () => {
  it.each(["/", "/react", "/about", "/react.md", "/index.md", "/missing"])(
    "runs on %s",
    (path) => expect(matcher.test(path)).toBe(true),
  );

  it.each([
    "/llms.txt",
    "/sitemap.xml",
    "/robots.txt",
    "/opengraph-image.png",
    "/favicon.ico",
    "/_next/static/chunk.js",
  ])("skips %s", (path) => expect(matcher.test(path)).toBe(false));

  it("returns Markdown for Accept: text/markdown", async () => {
    const res = proxy(
      new NextRequest("https://www.rbacui.com/", {
        headers: { accept: "text/markdown" },
      }),
    )!;
    expect(res.headers.get("content-type")).toContain("text/markdown");
    expect(res.headers.get("vary")).toBe("Accept");
  });

  it("passes browser requests through to Next.js", () => {
    const res = proxy(
      new NextRequest("https://www.rbacui.com/", {
        headers: { accept: "text/html,*/*;q=0.8" },
      }),
    );
    expect(res).toBeUndefined();
  });
});
