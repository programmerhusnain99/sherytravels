import type { MetadataRoute } from "next";

/**
 * Generates /robots.txt.
 *
 * Current policy: block EVERY crawler from the whole site — search engines
 * and AI/LLM crawlers alike.
 *
 * To let search engines back in later (e.g. when the site goes fully live),
 * change the "*" rule's `disallow: "/"` to `allow: "/"` and restore the
 * `sitemap` field below. The AI_BOTS group can stay blocked so LLM/AI
 * crawlers remain disallowed even after search engines are re-allowed.
 */

// Known AI / LLM crawler user-agents (model-training and AI-answer bots).
const AI_BOTS = [
  "GPTBot", // OpenAI
  "OAI-SearchBot", // OpenAI
  "ChatGPT-User", // OpenAI
  "ClaudeBot", // Anthropic
  "Claude-Web", // Anthropic
  "anthropic-ai", // Anthropic
  "Google-Extended", // Google (Gemini training)
  "PerplexityBot", // Perplexity
  "Perplexity-User", // Perplexity
  "CCBot", // Common Crawl
  "Bytespider", // ByteDance
  "Amazonbot", // Amazon
  "Applebot-Extended", // Apple Intelligence
  "cohere-ai", // Cohere
  "Meta-ExternalAgent", // Meta AI
  "Diffbot",
  "Omgilibot",
  "YouBot", // You.com
  "PetalBot", // Huawei
  "DataForSeoBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Block all crawlers, search engines included.
      { userAgent: "*", disallow: "/" },
      // Explicitly block AI / LLM crawlers too.
      { userAgent: AI_BOTS, disallow: "/" },
    ],
  };
}
