import { Contours } from "./contours";
import { Button } from "./ui";

export function Cta({ title = "Standing at the edge of the map?", body = "Tell us where you’re trying to go. We’ll help you find the path, whether we make the work or help your team make it." }: { title?: string; body?: string }) {
  return (
    <section className="grain relative overflow-hidden bg-navy text-bone">
      <Contours className="absolute inset-0 h-full w-full text-gold/20" seed={3} peaks={[[720, 520, 26]]} />
      <div className="relative mx-auto max-w-7xl px-5 py-28 text-center sm:px-8 sm:py-40">
        <h2 data-reveal className="display mx-auto max-w-4xl text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.98]">
          {title}
        </h2>
        <p data-reveal style={{ ["--d" as string]: "120ms" }} className="mx-auto mt-6 max-w-xl text-lg text-bone/75">
          {body}
        </p>
        <div data-reveal style={{ ["--d" as string]: "220ms" }} className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact">Start a project</Button>
          <Button href="/work" variant="ghost">
            See the work
          </Button>
        </div>
      </div>
    </section>
  );
}
