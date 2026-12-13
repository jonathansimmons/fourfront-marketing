import type { Metadata } from "next";
import { Cta } from "@/components/cta";
import { PageHero } from "@/components/ui";
import { WorkIndex } from "@/components/work-index";

export const metadata: Metadata = {
  title: "Work: film, projection mapping & animation case studies",
  description:
    "Case studies from Fourfront: five years of ARC Conference atmosphere, a cinematic Easter film delivered 25% under budget, and remote-produced content for Medtronic and Walmart.",
  alternates: { canonical: "/work" },
};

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
    </>
  );
}
