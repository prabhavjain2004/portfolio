import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Every major search engine and AI crawler/agent is explicitly allowed.
// Training crawlers, search/indexing bots and user-triggered fetchers are all listed so
// no AI assistant can claim it was opted out.
const allowedBots = [
  // Search engines
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "YandexBot",
  // OpenAI
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  // Google AI (Gemini training / grounding)
  "Google-Extended",
  "Google-CloudVertexBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Apple, Meta, Amazon, others
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...allowedBots.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
