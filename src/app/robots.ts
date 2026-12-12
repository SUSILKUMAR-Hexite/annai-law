import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://annaicollegeoflaw.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/blogs", "/blog/", "/api/media/"],
        disallow: ["/api/", "/admin/", "/cms/"],
      },
      {
        // OpenAI / ChatGPT Bots & Agents
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
        ],
        allow: "/",
      },
      {
        // Anthropic / Claude AI Bots & Agents
        userAgent: [
          "ClaudeBot",
          "Claude-Web",
          "Anthropic-AI",
        ],
        allow: "/",
      },
      {
        // Google AI, Gemini & Extended Crawlers
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Google-Extended",
        ],
        allow: "/",
      },
      {
        // Perplexity & Search Agents
        userAgent: [
          "PerplexityBot",
          "YouBot",
          "Phind",
        ],
        allow: "/",
      },
      {
        // Apple Intelligence & Siri Agents
        userAgent: [
          "Applebot",
          "Applebot-Extended",
        ],
        allow: "/",
      },
      {
        // Meta, ByteDance & Amazon AI Agents
        userAgent: [
          "Meta-ExternalAgent",
          "Meta-ExternalFetcher",
          "Bytespider",
          "Amazonbot",
        ],
        allow: "/",
      },
      {
        // Additional Search Engine & Web Data Crawlers
        userAgent: [
          "Bingbot",
          "Slurp",
          "DuckDuckBot",
          "Baiduspider",
          "YandexBot",
          "CCBot",
          "Diffbot",
          "Cohere-ai",
        ],
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
