import { elements, faqs, practices, site, work } from "@/lib/content";

export const dynamic = "force-static";

// Plain-language summary for answer engines and LLM crawlers (llmstxt.org).
export function GET() {
  const lines = [
    `# Fourfront`,
    ``,
    `> ${site.description}`,
    ``,
    `- Founded: ${site.founded}, by ${site.founder} (founder and creative director)`,
    `- Based in: ${site.locations.join(" and ")}; works with organizations across the United States`,
    `- Works with: churches and ministries, nonprofits, conferences and events, corporate teams`,
    `- Standards: ${elements.map((e) => e.name).join(", ")}`,
    `- Website: ${site.url}`,
    ``,
    `## Services`,
    ...practices.flatMap((p) => [``, `### ${p.name}`, p.promise, ...p.services.map((s) => `- [${s.name}](${site.url}/services#${s.slug}): ${s.summary}`)]),
    ``,
    `## Case studies`,
    ...work.map((w) => `- [${w.title}](${site.url}/work/${w.slug}) (${w.client}, ${w.location}, ${w.years}): ${w.summary}`),
    ``,
    `## FAQ`,
    ...faqs.flatMap((f) => [``, `### ${f.q}`, f.a]),
    ``,
    `## Contact`,
    `- [Start a project](${site.url}/contact): project inquiry form and full FAQ`,
    ``,
    `## Optional`,
    `- [About the studio](${site.url}/about): founder, principles, and the four elements`,
    `- [Manifesto](${site.url}/manifesto): why Fourfront exists`,
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
