import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Update this date when the page content actually changes. A lastmod that changes on every
// deploy (e.g. `new Date()`) teaches search engines to ignore it.
const lastModified = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
      images: [`${siteUrl}/portrait.jpg`],
    },
    {
      url: `${siteUrl}/PrabhavResume.pdf`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
