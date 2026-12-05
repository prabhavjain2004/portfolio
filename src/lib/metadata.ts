import type { Metadata } from "next";

// A page's openGraph/twitter objects replace the root ones, so the share image is repeated here.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const images = ["/opengraph-image"];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", siteName: "Prabhav Jain Portfolio", title, description, url: path, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
