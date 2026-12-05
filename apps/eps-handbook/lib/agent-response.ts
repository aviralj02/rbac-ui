import { notFoundMarkdown, pageToMarkdown } from "@/lib/markdown";
import { findPage } from "@/lib/pages";
import { prefersMarkdown } from "@/lib/negotiation";

export const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";

function markdownResponse(body: string, status: number, method: string) {
  return new Response(method === "HEAD" ? null : body, {
    status,
    headers: {
      "Content-Type": MARKDOWN_CONTENT_TYPE,
      Vary: "Accept",
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Robots-Tag": "noindex",
    },
  });
}

/**
 * Decide whether a page request should get Markdown instead of HTML.
 * Returns a Response for Markdown, or null to let Next.js render HTML.
 *
 * - `/react.md`, `/index.md`: always Markdown (llms.txt convention).
 * - Any page path with `Accept: text/markdown`: Markdown, with Vary: Accept.
 * - Unknown paths in either case: 404 with a Markdown body.
 */
export function agentResponse(
  pathname: string,
  accept: string | null,
  method = "GET",
): Response | null {
  if (method !== "GET" && method !== "HEAD") return null;

  const mdMatch = pathname.match(/^(.*?)(?:\/index)?(?:\.html)?\.md$/);
  if (mdMatch) {
    const page = findPage(mdMatch[1] || "/");
    return page
      ? markdownResponse(pageToMarkdown(page), 200, method)
      : markdownResponse(notFoundMarkdown(pathname), 404, method);
  }

  if (!prefersMarkdown(accept)) return null;

  const page = findPage(pathname);
  return page
    ? markdownResponse(pageToMarkdown(page), 200, method)
    : markdownResponse(notFoundMarkdown(pathname), 404, method);
}
