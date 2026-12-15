import { absoluteUrl, site } from "@/lib/site";

type JsonLd = Record<string, unknown>;

function nonEmpty<T extends Record<string, string>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value.trim() !== ""),
  ) as Partial<T>;
}

export function organizationJsonLd(): JsonLd {
  const address = nonEmpty({ ...site.contact.address });
  const contactPoint: JsonLd = {
    "@type": "ContactPoint",
    contactType: "technical support",
    url: site.issuesUrl,
    availableLanguage: "English",
  };
  if (site.contact.email) contactPoint.email = site.contact.email;

  const organization: JsonLd = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo.png"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl("/opengraph-image.png"),
    description: site.description,
    sameAs: [site.githubUrl, site.githubOwnerUrl, site.npmUrl],
    contactPoint,
  };
  if (Object.keys(address).length > 0) {
    organization.address = { "@type": "PostalAddress", ...address };
  }
  return organization;
}

export function softwareApplicationJsonLd(): JsonLd {
  return {
    "@type": "SoftwareApplication",
    "@id": `${site.url}/#software`,
    name: site.name,
    alternateName: site.packageName,
    description: site.description,
    url: site.url,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Access control library for React",
    operatingSystem: "Any (runs in the browser via React)",
    downloadUrl: site.npmUrl,
    installUrl: site.npmUrl,
    softwareHelp: absoluteUrl("/react"),
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    sameAs: [site.githubUrl, site.npmUrl],
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function homeJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: site.url,
        description: site.description,
        publisher: { "@id": `${site.url}/#organization` },
      },
      organizationJsonLd(),
      softwareApplicationJsonLd(),
    ],
  };
}

/** Serialize for a <script type="application/ld+json"> tag, safe from `</script>`. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
