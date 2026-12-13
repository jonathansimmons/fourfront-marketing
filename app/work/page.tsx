import { pageLd, pageMeta } from "@/lib/seo";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { site, work } from "@/lib/content";
import { PageHero } from "@/components/ui";
import { WorkIndex } from "@/components/work-index";

export const metadata = pageMeta({
  title: "Work: film, projection mapping & animation case studies",
  description:
    "Fourfront case studies: five years of ARC Conference atmosphere, a cinematic Easter film made for 25% less than the year before, and remote-produced content for Medtronic and Walmart.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        seed={41}
        eyebrow="Work"
        title={["Stories we’ve", "taken somewhere new."]}
        intro="Every project starts with a goal and a budget, and ends with something people feel. Here’s how a few of them came together."
      />
      <section className="bg-ink pb-28 text-bone">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <WorkIndex />
        </div>
      </section>
      <Cta title="Your story could be next." />
      <JsonLd
        data={pageLd({
          type: "CollectionPage",
          path: "/work",
          name: "Fourfront case studies",
          description: "Selected film, motion, projection mapping, and experiential work by Fourfront.",
          crumbs: [{ name: "Work", path: "/work" }],
          extra: [
            {
              "@type": "ItemList",
              "@id": `${site.url}/work#list`,
              itemListElement: work.map((w, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/work/${w.slug}`, name: w.title })),
            },
          ],
        })}
      />
    </>
  );
}
