type MediaRange = { type: string; subtype: string; q: number };

function parseAccept(header: string): MediaRange[] {
  const ranges: MediaRange[] = [];
  for (const part of header.split(",")) {
    const [mediaType, ...params] = part.trim().split(";");
    const [type, subtype] = (mediaType ?? "").trim().toLowerCase().split("/");
    if (!type || !subtype) continue;
    let q = 1;
    for (const param of params) {
      const [key, value] = param.trim().split("=");
      if (key?.trim().toLowerCase() === "q") {
        const parsed = Number.parseFloat(value ?? "");
        q = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1) : 0;
      }
    }
    ranges.push({ type, subtype, q });
  }
  return ranges;
}

/**
 * Quality the client assigns to a media type, using the most specific
 * matching range (RFC 9110 §12.5.1). `exact` tells whether it was named.
 */
function qualityOf(
  ranges: MediaRange[],
  type: string,
  subtype: string,
): { q: number; exact: boolean } {
  let best: { q: number; specificity: number } | null = null;
  for (const range of ranges) {
    let specificity = -1;
    if (range.type === type && range.subtype === subtype) specificity = 2;
    else if (range.type === type && range.subtype === "*") specificity = 1;
    else if (range.type === "*" && range.subtype === "*") specificity = 0;
    if (specificity < 0) continue;
    if (!best || specificity > best.specificity) {
      best = { q: range.q, specificity };
    }
  }
  return { q: best?.q ?? 0, exact: best?.specificity === 2 };
}

/**
 * True when the client asked for Markdown by name and does not rank HTML
 * above it. Browsers never name text/markdown, so they always get HTML.
 */
export function prefersMarkdown(accept: string | null | undefined): boolean {
  if (!accept) return false;
  const ranges = parseAccept(accept);
  const markdown = qualityOf(ranges, "text", "markdown");
  if (!markdown.exact || markdown.q === 0) return false;
  const html = qualityOf(ranges, "text", "html");
  return markdown.q >= html.q;
}
