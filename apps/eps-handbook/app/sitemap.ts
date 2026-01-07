import type { MetadataRoute } from "next";

const baseUrl = "https://www.rbacui.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
    },
    {
      url: `${baseUrl}/react`,
      lastModified,
    },
    {
      url: `${baseUrl}/nextjs`,
      lastModified,
    },
  ];
}
