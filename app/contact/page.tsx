import { pageLd, pageMeta } from "@/lib/seo";
import { ContactForm } from "@/components/contact-form";
import { Terrain } from "@/components/fx/terrain";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { Eyebrow, Lines } from "@/components/ui";
import { faqs, site } from "@/lib/content";

export const metadata = pageMeta({
  title: "Contact: start a film, motion or experiential project",
  description:
    "Tell Fourfront what you’re trying to make or fix: film, motion, projection mapping, experiential, brand, or creative workflow. Plus straight answers to common questions about how we work.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pt-36 pb-24 text-bone sm:pt-44">
        <Terrain className="absolute inset-0 h-full w-full" seed={17} />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="text-gold">Start a project</Eyebrow>
            <Lines lines={["Let’s find", "the path."]} className="display mt-6 text-[clamp(3rem,8vw,6.5rem)] leading-[0.92]" />
            <p data-reveal style={{ ["--d" as string]: "300ms" }} className="mt-8 max-w-md text-lg text-bone/75">
              A film, a space, a campaign, or a team that needs a better way to work. Tell us where you’re headed. If you only have an idea and no idea where to start, that’s our favorite kind of message.
            </p>
            <ul data-reveal style={{ ["--d" as string]: "400ms" }} className="mt-10 space-y-4 text-bone/70">
              {["We’ll reply to set up a conversation, not a sales pitch.", "We’ll talk through goals, budget, and feasibility together.", "You’ll leave with clear next steps, whether or not we work together."].map((t, i) => (
                <li key={t} className="flex gap-4">
                  <span className="font-mono text-sm text-gold">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-12 text-bone/40">
              {site.locations.join(" ⇄ ")} · Working nationally
            </p>
          </div>
          <div className="lg:col-span-7" data-reveal style={{ ["--d" as string]: "200ms" }}>
            <ContactForm />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-paper py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow className="text-navy/70">FAQ</Eyebrow>
            <h2 className="display mt-5 text-[clamp(2.2rem,5vw,4rem)] leading-[1]">Got questions?</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <JsonLd
        data={pageLd({
          type: "ContactPage",
          path: "/contact",
          name: "Start a project with Fourfront",
          description: "Contact Fourfront about film, motion, experiential, brand, or creative consulting work.",
          crumbs: [{ name: "Contact", path: "/contact" }],
          extra: [
            {
              "@type": "FAQPage",
              "@id": `${site.url}/contact#faq`,
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        })}
      />
    </>
  );
}
