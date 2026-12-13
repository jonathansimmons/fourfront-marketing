import { Contours } from "@/components/contours";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grain relative grid min-h-[100svh] place-items-center overflow-hidden bg-ink px-5 text-center text-bone">
      <Contours className="absolute inset-0 h-full w-full text-teal/20" seed={404} peaks={[[720, 500, 24]]} />
      <div className="relative">
        <p className="eyebrow text-gold">404 · Off the map</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,7rem)] leading-[0.92]">
          Here be <em className="wonk text-gold italic">dragons.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-bone/70">This page is uncharted territory, and not the good kind.</p>
        <div className="mt-10 flex justify-center">
          <Button href="/">Back to known lands</Button>
        </div>
      </div>
    </section>
  );
}
