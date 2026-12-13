import { elements, faqs, practices, site, work } from "@/lib/content";

export const dynamic = "force-static";

// Plain-language summary for answer engines and LLM crawlers (llmstxt.org).
export function GET() {
  const lines = [
    `# Fourfront`,
    ``,
    `> ${site.description}`,
    ``,
    `Founded in ${site.founded} by ${site.founder}. Based in ${site.locations.join(" and ")}, working nationally. Standards: ${elements.map((e) => e.name).join(", ")}.`,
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
    `- [Start a project](${site.url}/contact)`,
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
