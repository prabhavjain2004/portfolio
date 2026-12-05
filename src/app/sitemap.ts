import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { projectsData } from "@/lib/projectData";
import { getPosts } from "@/lib/posts";

// Update this date when the page content actually changes. A lastmod that changes on every
// deploy (e.g. `new Date()`) teaches search engines to ignore it.
const lastModified = new Date("2026-12-06");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    ...projectsData.map((p) => ({
      url: `${siteUrl}/work/${p.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${siteUrl}/under-the-hood`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...getPosts().map((t) => ({
      url: `${siteUrl}/under-the-hood/${t.slug}`,
      lastModified: new Date(t.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/PrabhavResume.pdf`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
