import { describe, expect, it } from "vitest";
import {
  homeJsonLd,
  organizationJsonLd,
  serializeJsonLd,
} from "@/lib/structured-data";

type Node = Record<string, unknown>;

describe("homepage JSON-LD", () => {
  const data = homeJsonLd();
  const graph = data["@graph"] as Node[];
  const byType = (t: string) => graph.find((n) => n["@type"] === t)!;

  it("uses schema.org context with WebSite, Organization and SoftwareApplication", () => {
    expect(data["@context"]).toBe("https://schema.org");
    expect(graph.map((n) => n["@type"])).toEqual([
      "WebSite",
      "Organization",
      "SoftwareApplication",
    ]);
  });

  it("describes the software with name, description, url and offers", () => {
    const app = byType("SoftwareApplication");
    expect(app.name).toBe("rbac-ui");
    expect(app.url).toBe("https://www.rbacui.com");
    expect(typeof app.description).toBe("string");
    expect(app.offers).toEqual({
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    });
    expect(app.sameAs).toContain("https://github.com/aviralj02/rbac-ui");
  });

  it("gives the Organization a contactPoint and omits empty contact fields", () => {
    const org = organizationJsonLd();
    const contact = org.contactPoint as Node;
    expect(contact["@type"]).toBe("ContactPoint");
    expect(contact.contactType).toBe("technical support");
    expect(contact.url).toBe("https://github.com/aviralj02/rbac-ui/issues");
    expect(contact).not.toHaveProperty("email");
    expect(org).not.toHaveProperty("address");
  });

  it("serializes safely inside a script tag", () => {
    const out = serializeJsonLd({ x: "</script><script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out)).toEqual({ x: "</script><script>" });
  });
});
