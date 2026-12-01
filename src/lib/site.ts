// Canonical production URL. The apex domain (prabhavjain.tech) redirects to www on Vercel,
// so www is the canonical one. Override with NEXT_PUBLIC_SITE_URL if the domain changes.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.prabhavjain.tech"
).replace(/\/$/, "");
