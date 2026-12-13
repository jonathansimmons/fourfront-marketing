import { pageLd, pageMeta } from "@/lib/seo";
import { ScrubText } from "@/components/fx/scroll-fx";
import { Terrain } from "@/components/fx/terrain";
import { JsonLd } from "@/components/json-ld";
import { Mark } from "@/components/logo";
import { Button, Lines } from "@/components/ui";

export const metadata = pageMeta({
  title: "Manifesto: the edge of the map",
  description:
    "Why Fourfront exists: when you have a goal you don’t know how to reach, you’ve reached the fourfront, the edge of uncharted territory. Our manifesto on the creative journey and the four elements of well-developed creativity.",
  path: "/manifesto",
});

const P = ({ children }: { children: React.ReactNode }) => <ScrubText className="text-xl leading-[1.7] text-bone sm:text-2xl sm:leading-[1.65]">{children}</ScrubText>;

const Pull = ({ children }: { children: React.ReactNode }) => (
  <blockquote data-reveal className="display my-6 border-l-2 border-gold pl-6 text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] text-bone italic">
    {children}
  </blockquote>
);

export default function Manifesto() {
  return (
    <article className="grain relative bg-ink text-bone">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-[100svh] w-full opacity-70">
          <Terrain className="h-full w-full" seed={61} />
        </div>
      </div>
      <div className="relative mx-auto max-w-3xl px-5 pt-40 pb-32 sm:px-8 sm:pt-52">
        <p className="eyebrow text-gold">Manifesto</p>
        <Lines lines={["“There is nothing", "new under the sun.”"]} className="display mt-6 text-[clamp(3rem,9vw,7rem)] leading-[0.92] tracking-[-0.03em]" />
        <div className="mt-16 space-y-8">
          <P>
            We know this, and yet we never stop looking for something new. Our minds long for a fresh take on the familiar. At its least productive, that looks like aimless scrolling: new, new, new, with no destination. At its best, it sends us out past the edge of the map to find a better answer than we could have imagined.
          </P>
          <Pull>“How could we get there? Is there a path we haven’t tried?”</Pull>
          <P>
            When you have a goal you don’t know how to reach, or you catch yourself wondering what’s possible, you’ve reached the <span className="text-gold">fourfront</span>: the start of a new adventure, the edge of uncharted territory, home of the thing waiting to be discovered. The grail, the gold, the fount.
          </P>
          <P>
            At Fourfront, we wait for those who feel the call down the road less traveled. Like the wise guides of every great quest, we head into the wild with you and help you finish the journey. We bring our many skills together in a symphony of problem-solving we call the creative journey, and we face each project with one phrase: <em className="display text-bone italic">there is no box.</em>
          </P>
          <P>
            You’ve seen the fruit of someone else’s creative journey. More than what you saw, heard, or read, you felt it. The feeling is always different (joy, urgency, heartbreak, motivation), but it never happens by accident. Vision and expertise together create a harmony no off-the-shelf product can copy. There is no shortcut to resonating with your audience.
          </P>
          <Pull>Honesty. Innovation. Quality. Measurability.</Pull>
          <P>
            We believe every piece of work that moves people shares one thing: the four elements of well-developed creativity in perfect balance. All four must be present to unlock a project’s potential, and keeping them in balance takes experts who know how they pull against each other.
          </P>
          <P>
            You’re facing an exciting new opportunity. Maybe you want to tell your story in new ways, or rediscover what your story is. On a journey this size, we’ll be your allies: the experienced guides you need amid the boundless freedom of creativity.
          </P>
          <P>Let’s take your story into uncharted territory, and go where you’ve never gone before.</P>
        </div>
        <div data-reveal className="mt-20 flex flex-col items-start gap-8 border-t border-white/10 pt-12">
          <Mark className="h-10 w-auto" />
          <p className="display text-4xl">Welcome, again, to the Fourfront.</p>
          <Button href="/contact">Start your journey</Button>
        </div>
      </div>
      <JsonLd data={pageLd({ path: "/manifesto", name: "The Fourfront manifesto", description: "Why Fourfront exists, and the four elements of well-developed creativity.", crumbs: [{ name: "Manifesto", path: "/manifesto" }] })} />
    </article>
  );
}
