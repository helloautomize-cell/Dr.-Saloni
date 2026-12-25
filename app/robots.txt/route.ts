import { site } from "@/lib/site-config";

// robots.txt: every search engine, AI assistant and link-preview crawler
// is welcome to read the whole site. Only server endpoints are excluded.
// /*?_rsc= : Next.js page-data payloads fetched when links prefetch; not pages, they only used up crawl.
const DISALLOW = ["/api/", "/thank-you/", "/*?_rsc="];

const BOTS = [
  // Search engines
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "DuckAssistBot",
  "YandexBot",
  // AI assistants and answer engines
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
  "DiffBot",
  "Bytespider",
  // Link previews (WhatsApp, Facebook, LinkedIn, X)
  "facebookexternalhit",
  "WhatsApp",
  "LinkedInBot",
  "Twitterbot",
];

export function GET() {
  const base = `https://${site.domain.value}`.replace(/\/$/, "");
  const block = (ua: string) => [
    `User-agent: ${ua}`,
    "Allow: /",
    ...DISALLOW.map((d) => `Disallow: ${d}`),
    "",
  ];
  const body = [
    `# ${site.name.value + ", " + site.doctor.name.value}`,
    `# Powered by Automize Media Labs - https://www.automizemedialabs.com/`,
    "",
    ...block("*"),
    ...BOTS.flatMap(block),
    `Sitemap: ${base}/sitemap.xml`,
    "",
    `# AI summary of this site: ${base}/llms.txt`,
    `# Full text for AI assistants: ${base}/llms-full.txt`,
    "",
  ].join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
