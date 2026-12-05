import { describe, expect, it } from "vitest";
import { agentResponse } from "@/lib/agent-response";
import { sitePages } from "@/lib/pages";

const MD = "text/markdown";
const BROWSER =
  "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";

describe("agentResponse", () => {
  it("returns Markdown for the homepage when asked for text/markdown", async () => {
    const res = agentResponse("/", MD)!;
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe(
      "text/markdown; charset=utf-8",
    );
    expect(res.headers.get("vary")).toBe("Accept");
    const body = await res.text();
    expect(body).toMatch(/^# rbac-ui/);
    expect(body).toContain("## The Problem We're Solving");
  });

  it("leaves HTML requests to Next.js", () => {
    expect(agentResponse("/", BROWSER)).toBeNull();
    expect(agentResponse("/", "text/html")).toBeNull();
    expect(agentResponse("/", null)).toBeNull();
    expect(agentResponse("/does-not-exist", BROWSER)).toBeNull();
  });

  it.each(sitePages.map((p) => [p.path]))(
    "serves Markdown for %s",
    async (path) => {
      const res = agentResponse(path, MD)!;
      expect(res.status).toBe(200);
      expect((await res.text()).length).toBeGreaterThan(200);
    },
  );

  it("ignores a trailing slash", () => {
    expect(agentResponse("/react/", MD)!.status).toBe(200);
  });

  it("returns a Markdown 404 for unknown paths", async () => {
    const res = agentResponse("/__probe-404", MD)!;
    expect(res.status).toBe(404);
    expect(res.headers.get("content-type")).toContain("text/markdown");
    expect(res.headers.get("vary")).toBe("Accept");
    const body = await res.text();
    expect(body).toContain("# 404");
    expect(body).toContain("`/__probe-404`");
    expect(body).toContain("https://www.rbacui.com/llms.txt");
    expect(body).toContain("https://www.rbacui.com/sitemap.xml");
  });

  it.each([
    ["/index.md", "# rbac-ui: Role-Driven UI"],
    ["/index.html.md", "# rbac-ui: Role-Driven UI"],
    ["/react.md", "# rbac-ui React API Reference"],
    ["/privacy.md", "# rbac-ui Privacy Policy"],
  ])("serves %s as Markdown for any Accept header", async (path, h1) => {
    const res = agentResponse(path, BROWSER)!;
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/markdown");
    expect(await res.text()).toContain(h1);
  });

  it("returns a Markdown 404 for an unknown .md path", () => {
    expect(agentResponse("/nope.md", BROWSER)!.status).toBe(404);
  });

  it("sends no body for HEAD", async () => {
    const res = agentResponse("/", MD, "HEAD")!;
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("");
  });

  it("does not intercept non-GET methods", () => {
    expect(agentResponse("/", MD, "POST")).toBeNull();
  });
});
