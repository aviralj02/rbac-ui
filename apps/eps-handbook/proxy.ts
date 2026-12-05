import type { NextRequest } from "next/server";
import { agentResponse } from "@/lib/agent-response";

export function proxy(request: NextRequest) {
  // Markdown for agents (Accept: text/markdown or a `.md` URL), including
  // Markdown 404s. Returning nothing lets Next.js render the HTML page.
  return (
    agentResponse(
      request.nextUrl.pathname,
      request.headers.get("accept"),
      request.method,
    ) ?? undefined
  );
}

export const config = {
  // Pages and `.md` twins only: skip Next.js internals and static files
  // such as llms.txt, sitemap.xml, robots.txt and images.
  matcher: [
    "/((?!_next/|api/|favicon\\.ico$|.*\\.(?:txt|xml|png|jpe?g|svg|ico|webp|css|js|map|json|webmanifest)$).*)",
  ],
};
