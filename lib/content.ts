// Single source of truth for site copy and structured data.

export const site = {
  name: "Fourfront",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fourfront.studio").replace(/\/$/, ""),
  tagline: "Take your story into uncharted territory.",
  description:
    "Fourfront is a creative studio that produces film, motion, and immersive experiences, and gives organizations the creative direction and workflow to keep making great work.",
  founded: "2018",
  updated: "2026-12-13",
  founder: "Andrew Friedrichs",
  locations: ["Colorado", "Los Angeles"],
  social: {
    instagram: "https://www.instagram.com/fourfront/",
    vimeo: "https://vimeo.com/fourfront",
    x: "https://twitter.com/fourfront_",
  },
} as const;

export type Accent = "teal" | "gold" | "violet" | "coral";

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "Studio" },
  { href: "/manifesto", label: "Manifesto" },
] as const;

/* ---------------------------------------------------------------- Elements */

export const elements: { name: string; accent: Accent; line: string; body: string }[] = [
  {
    name: "Honesty",
    accent: "teal",
    line: "If it doesn’t sound like you, it won’t land.",
    body: "A tailor doesn’t let you leave in clothes that don’t fit. We get to know your people and your identity first, so the work reflects who you actually are. We’re honest with feedback, and we’re honest about budget.",
  },
  {
    name: "Innovation",
    accent: "gold",
    line: "There is no box.",
    body: "People crave a fresh take on the familiar. We keep up with new tools and techniques, but mostly we start every project from boundless potential and work backward to the right answer.",
  },
  {
    name: "Quality",
    accent: "violet",
    line: "Every decision is a note in the symphony.",
    body: "Creative work is a sequence of thousands of choices. We hone our craft so each one serves the whole, and the audience feels a seamless piece, not a pile of parts.",
  },
  {
    name: "Measurability",
    accent: "coral",
    line: "Art with a destination.",
    body: "Creative work is wasted unless it’s aimed. Every project starts with goals we agree on, whether that’s hard numbers or a feeling in the room, and we build toward them from day one.",
  },
];

export type Media =
  | { kind: "image"; src: string; alt: string; w: number; h: number }
  | { kind: "video"; src: string; poster: string; alt: string; w: number; h: number };

const img = (src: string, alt: string, w: number, h: number): Media => ({ kind: "image", src, alt, w, h });
const vid = (base: string, alt: string, w = 720, h = 405): Media => ({
  kind: "video",
  src: `${base}.mp4`,
  poster: `${base}.jpg`,
  alt,
  w,
  h,
});


/* ---------------------------------------------------------------- Services */

export type Service = { slug: string; name: string; summary: string; body: string; deliverables: string[]; media: Media };
export type Practice = {
  id: "create" | "consult";
  name: string;
  kicker: string;
  promise: string;
  intro: string;
  accent: Accent;
  services: Service[];
};

export const practices: Practice[] = [
  {
    id: "create",
    name: "Create & Produce",
    kicker: "We make it",
    promise: "Work that feels like it came from your best in-house team, made by specialists.",
    intro:
      "Creativity is hard to blueprint, but it isn’t hard to define: thousands of decisions, each one a note in a symphony. We find the right medium for your idea and bring it to life in the language and culture of your organization.",
    accent: "gold",
    services: [
      {
        slug: "film-and-motion",
        media: vid("/media/work/taras/loop-projection", "Projected light on layered fabric during a film shoot"),
        name: "Film & Motion",
        summary: "Narrative, documentary, commercial, animated, or a hybrid of all of them.",
        body: "There are endless ways to put an idea on a screen, and we can deliver any of them. Testimony films, brand spots, training content, title sequences, and motion packages that hold up from a phone screen to an arena LED wall.",
        deliverables: ["Story & testimony films", "Commercial spots", "2D & hand-drawn animation", "Motion graphics packages", "Remote-production kits"],
      },
      {
        slug: "experiential-design",
        media: vid("/media/work/arc/loop-facade", "Projection mapping across a venue facade at night"),
        name: "Environmental & Experiential",
        summary: "Spaces, installations, and projection mapping that immerse people in your story.",
        body: "Static spaces and dynamic, interactive multimedia experiences, built on screen and fabrication technology at any scale. Permanent or temporary, we design rooms people remember.",
        deliverables: ["Projection mapping", "LED & stage content", "Walk-through experiences", "Wayfinding & environmental graphics", "Event atmospheres"],
      },
      {
        slug: "communication-development",
        media: img("/media/work/adeption/hero.webp", "A geometric brand pattern system", 2165, 1070),
        name: "Brand & Campaign",
        summary: "Clarity about who you are, then a campaign that says it out loud.",
        body: "Whether it’s a whole brand or a single campaign, we help you know yourself and your vision better, then give that vision a direction and a system to grow from.",
        deliverables: ["Brand identity", "Campaign concepts", "Messaging & story", "Visual systems", "Launch toolkits"],
      },
    ],
  },
  {
    id: "consult",
    name: "Consult & Support",
    kicker: "We help your team make it",
    promise: "Get more from your creative budget and protect your team from burnout.",
    intro:
      "There’s no one-size-fits-all workflow, and it doesn’t stand still. Like a rare plant, it needs tending. We help your culture thrive by putting your people and budget where they’ll do the most for your vision.",
    accent: "teal",
    services: [
      {
        slug: "outsourcing-strategy",
        media: img("/media/timeline.webp", "An edit timeline on a studio monitor", 2400, 1600),
        name: "Outsourcing Strategy",
        summary: "Know what to keep in-house, what to outsource, and how to do both well.",
        body: "Outsourcing creative work well can stretch a budget much further than hiring in-house. We learn your goals, map your budget to the deliverables that serve them, and walk you through the legal side, best practices, and fair expectations.",
        deliverables: ["Goals & budget review", "Priority map", "Outsourcing playbook", "Contractor vetting", "Hire-vs-outsource guidance"],
      },
      {
        slug: "creative-direction",
        media: img("/media/interview-set.webp", "An interview set lit and ready for filming", 2000, 1333),
        name: "For-Hire Creative Direction",
        summary: "A seasoned creative director on retainer or per project.",
        body: "Creative work is hard. We direct the process and manage workflow for you, with your in-house team or our network of contractors, so projects of any scale feel like they came from your own team.",
        deliverables: ["Retainer or per-project", "Creative direction", "Production management", "Contractor network", "Clear expectations & reporting"],
      },
      {
        slug: "workflow-optimization",
        media: img("/media/edit-bay.webp", "A studio edit bay at night", 2000, 1333),
        name: "Workflow Optimization",
        summary: "Green lights, red flags, and what to do next.",
        body: "Workflow is the best tool you have for protecting your creative culture. We spend a day with your team, deliver a report of specific action steps, and come back six to eight weeks later to see what’s working, what’s not, and what’s next.",
        deliverables: ["On-site team day", "Action-step report", "Best-practice playbook", "6–8 week follow-up"],
      },
    ],
  },
];

export const journey = [
  { step: "Listen", body: "We get to know your people, your story, and what success actually looks like for you." },
  { step: "Map", body: "Budget, priorities, scope, and measurable goals, agreed before anything gets made." },
  { step: "Make", body: "We produce it, direct it, or set your team up to. Same standard either way." },
  { step: "Measure", body: "We review what worked and what didn’t, and decide together where to go next." },
];

/* -------------------------------------------------------------------- Work */

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  location: string;
  years: string;
  disciplines: string[];
  accent: Accent;
  summary: string;
  stat: { value: string; label: string };
  outcomes: { value: string; label: string }[];
  cover: Media;
  hero: Media;
  challenge: string[];
  approach: string[];
  result: string;
  vimeo?: { id: string; hash: string; title: string; poster: string }[];
  gallery: Media[];
};

export const work: CaseStudy[] = [
  {
    slug: "arc-conferences",
    title: "ARC Conferences",
    client: "Association of Related Churches",
    location: "Birmingham, AL",
    years: "2018–2022",
    disciplines: ["Experiential", "Projection Mapping", "Motion", "Brand Development"],
    accent: "violet",
    summary:
      "Five years shaping the atmosphere of ARC’s flagship conference: motion packages, LED content, walk-through experiences, and projection-mapped facades.",
    stat: { value: "5 years", label: "of conference atmosphere, reused on three continents" },
    outcomes: [
      { value: "5", label: "consecutive conferences" },
      { value: "2 hrs", label: "of projection-mapped facade, synced to music" },
      { value: "3", label: "continents where the motion work was reused" },
    ],
    cover: vid("/media/work/arc/loop-facade", "Projection-mapped animation on the venue facade at ARC Conference"),
    hero: vid("/media/work/arc/loop-stage", "ARC Conference main stage LED wall with motion graphics"),
    challenge: [
      "Founded in 2000, the Association of Related Churches is a cooperative of independent churches that resources church planters and pastors. Its annual conference brings that mission to life, giving attendees resources and the relationships that sustain them.",
      "ARC wants those rooms to feel dynamic and inspiring. They’ve partnered with Fourfront since 2018 to create that atmosphere, year after year, at a different scale each time.",
    ],
    approach: [
      "2018: motion graphics for social, plus content for a large-format LED wall in the venue atrium.",
      "2019: a full motion package of countdowns and openers for social and a venue-specific LED array, later reused at ARC events in Los Angeles, Canada, Ireland, and South Africa. The week ended with an after party: a two-hour projection-mapping installation across the venue’s exterior walls, synced to ARC’s playlist.",
      "2021: ARC’s twentieth anniversary and its return after the pandemic. A custom motion package, “The ARC Experience” (a walk-through of experiential and educational structures telling the organization’s past and present), and two more projection-mapping installations celebrating contributors on dimensional surfaces.",
      "2022: another motion package and a projection-mapping installation to keep the atmosphere ARC is known for.",
    ],
    result:
      "A long-term creative partnership, not a one-off. Each year’s work builds on the last, and ARC gets an atmosphere its attendees expect and still feel.",
    gallery: [
      vid("/media/work/arc/loop-wall", "Projection-mapped mural reading ‘Helping your local church thrive’"),
      img("/media/work/arc/bts-13.webp", "ARC facade lit with projection-mapped color behind giant arc letters", 2000, 1500),
      img("/media/work/arc/bts-7.webp", "Finished ‘Helping the local church thrive’ projection wall in the venue hallway", 1500, 2000),
      img("/media/work/arc/bts-5.webp", "Attendees exploring a colorful lit installation at The ARC Experience", 2000, 1333),
      img("/media/work/arc/bts-4.webp", "Wayfinding wall design with elevation measurements", 2000, 1333),
      img("/media/work/arc/hero.webp", "The ARC Experience walk-through with timeline graphics", 2400, 1600),
      img("/media/work/arc/bts-6.webp", "Crew installing a projection installation along a curved hallway", 2000, 1333),
      img("/media/work/arc/bts-10.webp", "Main stage LED screen array before doors open", 2000, 1333),
      vid("/media/work/arc/loop-facade", "Projection-mapped animation across the venue exterior at night"),
      img("/media/work/arc/bts-11.webp", "Projection content previewed on a laptop beside the live wall", 1333, 2000),
      img("/media/work/arc/bts-9.webp", "Green-screen production set built for conference content", 2000, 1333),
    ],
  },
  {
    slug: "taras-story",
    title: "Tara’s Story",
    client: "Mountain Springs Church",
    location: "Colorado Springs, CO",
    years: "2022",
    disciplines: ["Direction", "Film", "Post-Production"],
    accent: "teal",
    summary:
      "A cinematic Easter testimony film delivered at 25% less than the year before, without anyone in the room noticing.",
    stat: { value: "−25%", label: "budget versus the previous year, with no drop in quality" },
    outcomes: [
      { value: "−25%", label: "budget versus the 2021 piece" },
      { value: "2", label: "shoot days, one location" },
      { value: "1", label: "room on campus, rebuilt for future use" },
    ],
    cover: img("/media/work/taras/hero.webp", "Tara lit by soft projected light, eyes closed in reflection", 2400, 1403),
    hero: img("/media/work/taras/hero.webp", "Tara lit by soft projected light, eyes closed in reflection", 2400, 1403),
    challenge: [
      "Mountain Springs Church is a vibrant community in Colorado Springs, known for outreach and stewardship. For several years they’ve partnered with Fourfront on a cinematic testimony film for their Easter services.",
      "In 2022 they proposed three possible subjects and asked us to recommend who best fit the theme. There was a second constraint: cut the budget by 25% from 2021 to support the church’s annual communication goals, and still make it cinematic.",
    ],
    approach: [
      "After emotional conversations with all three candidates, we recommended Tara. She was vulnerable and gave herself fully to our testimony process. She was a true joy.",
      "To cut cost without cutting quality, we committed to a studio-only shoot: one location, two days. We turned an existing room on campus into a set that also works better for the church afterward, used alternate fabrics instead of standard theatrical drape, and repurposed projection hardware the church already owned to create the look we’d imagined.",
      "(The oscillating fan we brought from home did a lot for the b-roll.)",
    ],
    result:
      "A sustainable, on-budget film that gave the congregation room to experience Tara’s story in a unique way during the Easter service.",
    vimeo: [{ id: "744765682", hash: "2a04191118", title: "Tara’s Story", poster: "/media/work/taras/hero.webp" }],
    gallery: [
      vid("/media/work/taras/loop-projection", "Projecting light onto layered fabric during the shoot"),
      img("/media/work/taras/seated.webp", "Tara seated on the fabric-draped set", 1920, 1080),
      img("/media/work/taras/fabric-1.webp", "A silhouette through translucent fabric", 1920, 1080),
      img("/media/work/taras/fabric-2.webp", "Hands and light through layered fabric", 1920, 1080),
      img("/media/work/taras/portrait.webp", "Director framing Tara on the monitor during the interview", 1200, 1800),
      img("/media/work/taras/set.webp", "Lighting and camera setup in the converted room", 2000, 1500),
      img("/media/work/taras/grade.webp", "Color grade in progress", 1800, 1082),
    ],
  },
  {
    slug: "medtronic-walmart",
    title: "Content for Medtronic & Walmart",
    client: "Adeption",
    location: "Mill Valley, CA",
    years: "2020–2021",
    disciplines: ["Animation", "Remote Production", "Brand Development"],
    accent: "coral",
    summary:
      "A Walmart training film so good leadership rolled it out company-wide, and ten Medtronic modules produced without anyone in the room.",
    stat: { value: "10", label: "Medtronic modules, produced entirely remotely" },
    outcomes: [
      { value: "1", label: "Walmart training film, rolled out company-wide" },
      { value: "10", label: "Medtronic modules delivered" },
      { value: "0", label: "in-person shoots" },
    ],
    cover: vid("/media/work/adeption/loop-animation", "Animated Walmart training film: ‘How well do you really know your people?’"),
    hero: img("/media/work/adeption/hero.webp", "Geometric brand pattern system created for the Medtronic platform", 2200, 1088),
    challenge: [
      "In late 2020, the developer Adeption brought Fourfront two projects. The first was a video for Walmart to support a training module Adeption was building. The second was a series of shorts for a platform Adeption was building for Medtronic.",
      "Pandemic constraints meant both had to be made entirely remotely, with no in-person production.",
    ],
    approach: [
      "For Walmart, we finalized the content, coordinated production, and animated the piece.",
      "For Medtronic, we assembled and shipped audio kits and made a detailed instructional video, so executives could run their own recording equipment with minimal effort while we conducted interviews over Zoom. We wrapped the series in an original brand and a dynamic motion package.",
    ],
    result:
      "Walmart’s leadership team liked the training film so much they reused it for leadership training company-wide. Medtronic got ten polished modules for its content platform, with no one getting on a plane.",
    vimeo: [
      { id: "745090232", hash: "f665182bc8", title: "Walmart training film", poster: "/media/work/adeption/loop-animation.jpg" },
      { id: "489054157", hash: "add0876509", title: "Medtronic LIFT module", poster: "/media/work/adeption/hero.webp" },
    ],
    gallery: [
      img("/media/work/adeption/marks.webp", "Medtronic LIFT brand marks", 1070, 1400),
      vid("/media/work/adeption/loop-map", "Animated fold-out map from the Medtronic motion package"),
      img("/media/work/adeption/zoom.webp", "Remote interview recorded over Zoom with a self-run kit", 1387, 1079),
    ],
  },
];

/* --------------------------------------------------------------------- FAQ */

export const faqs: { q: string; a: string; home?: boolean }[] = [
  {
    q: "What does Fourfront do?",
    a: "Fourfront is a creative studio with two practices. Create & Produce makes the work: film, animation, motion graphics, projection mapping, experiential spaces, and brand campaigns. Consult & Support helps organizations do creative work better themselves, through outsourcing strategy, for-hire creative direction, and workflow optimization.",
    home: true,
  },
  {
    q: "What size of project do you take on?",
    a: "Almost any. We’ve made a single testimony film, a ten-part remote video series, and five years of conference atmosphere with a two-hour projection-mapped facade. We have a national network of artists and specialists, so the team fits the project.",
    home: true,
  },
  {
    q: "Who do you work with?",
    a: "Organizations with a story to tell and a vision bigger than their current capacity, including churches and ministries, nonprofits, conferences and events, and corporate teams. Past work includes the Association of Related Churches, Mountain Springs Church, and content for Medtronic and Walmart through Adeption.",
    home: true,
  },
  {
    q: "Where is Fourfront based?",
    a: "Fourfront is based in Colorado and Los Angeles and works with organizations across the United States. Many projects are produced remotely. For Medtronic, ten video modules were made with no in-person shoots.",
    home: true,
  },
  {
    q: "What is projection mapping, and do you do it?",
    a: "Projection mapping uses projectors and custom animation to turn buildings, walls, and objects into moving displays that fit their exact shape. Yes, we design and produce it. For ARC Conference we created a two-hour projection-mapped show across a venue’s exterior walls, synced to music, plus installations on dimensional surfaces.",
  },
  {
    q: "Can you produce video remotely?",
    a: "Yes. When in-person production isn’t possible, we ship recording kits, make step-by-step instructional videos so your people can run the equipment themselves, and direct interviews over video calls. That’s how we delivered ten modules for Medtronic.",
  },
  {
    q: "Can we really hire a creative director on a contract basis?",
    a: "Yes. People in our network thrive as creative directors. They join your organization on retainer or per project to drive the work in service of your vision, with clear expectations and communication.",
    home: true,
  },
  {
    q: "We’re about to hire our first creative employee. Is that the right move?",
    a: "It might be. Outsourcing can also be a sustainable and very effective option. Tell us about your budget, goals, and the role you have in mind, and we’ll help you think the decision through.",
  },
  {
    q: "What does an outsourcing consultation look like?",
    a: "Phase one: we discuss your goals, review your budget, and identify priorities for that budget period, then go through the nuts and bolts of outsourcing (legal considerations, best practices, fair expectations). Phase two: we talk through solutions sized to your scope and turnaround, with clear action steps and likely outcomes. Phase three is optional: a longer-term engagement where we connect you with vetted contractors and manage the workflow as your creative direction until you’re comfortable.",
  },
  {
    q: "What does a workflow optimization consultation look like?",
    a: "Phase one is a day with your team: getting to know everyone, mapping your current workflow, and a few activities to spark creativity. Phase two is a report of specific action steps tailored to your goals. Six to eight weeks later we meet again to review what’s working, what’s not, and what’s next.",
  },
  {
    q: "I have an idea but don’t know where to start.",
    a: "That’s our favorite kind of project. Send us a note through the contact form and we’ll walk through feasibility together and map out next steps.",
  },
  {
    q: "Who runs Fourfront?",
    a: "Andrew Friedrichs founded Fourfront in 2018 after nearly a decade as a full-time creative professional at two churches and a nonprofit, while also serving corporate clients. He leads creative direction, project management, storytelling, and animation, and works with a network of artists and experts.",
  },
];

export const clients = ["Association of Related Churches", "Medtronic", "Walmart", "Mountain Springs Church", "Adeption"];
