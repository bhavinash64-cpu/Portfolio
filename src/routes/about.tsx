import { createFileRoute } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Copy,
  Cpu,
  FileText,
  Gamepad2,
  Music,
  Palette,
  PenTool,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { KeycapTile, TechEmblem, WireframeCube } from "@/components/craft-icons";
import {
  AnimatedRule,
  Eyebrow,
  Magnetic,
  RevealBlock,
  ScrubText,
  SplitText,
  SpotlightSurface,
  easeOut,
} from "@/components/motion";
import { DigitalId } from "@/components/digital-id";
import { certificates, github, linkedin, portfolioMeta, type Certificate } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: portfolioMeta(
      "About",
      "Meet Bhavinash, a Grade 11 student exploring AI, software, design and games in Hyderabad, India.",
    ),
  }),
  component: Studio,
});

const steps = [
  {
    n: "01",
    t: "Technology",
    d: "Artificial intelligence, software development and building digital products. My long-term ambition is to become an AI Engineer.",
  },
  {
    n: "02",
    t: "Design",
    d: "UI/UX design, creative technology, visual design and editing — exploring how ideas become useful interfaces.",
  },
  {
    n: "03",
    t: "Play",
    d: "3D and game development, from cube puzzles and algorithms to horror-themed game experiments.",
  },
  {
    n: "04",
    t: "Beyond",
    d: "Football, piano and art. Interests that sit alongside my work in technology and design.",
  },
];

function Studio() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <div>
      <section
        data-rail-label="Bio"
        className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 pt-36 md:grid-cols-12 md:px-10 md:pt-40"
      >
        <div className="md:col-span-7">
          <Eyebrow>About / The person behind the pixels</Eyebrow>
          <SplitText
            as="h1"
            immediate
            delay={0.08}
            text={"The Person\nBehind the Pixels."}
            className="mt-5 font-display text-6xl leading-[0.9] md:text-8xl"
          />
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I’m Bhavinash — a Grade 11 student based in Hyderabad, Telangana, India. I explore
            artificial intelligence, software development, UI/UX design, and 3D games while
            preparing for IIT/JEE, with the long-term ambition to become an AI Engineer.
          </p>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card/75 p-4">
              <p className="font-mono text-[10px] uppercase text-muted-foreground">Location</p>
              <p className="mt-1 text-sm font-medium">Hyderabad, India</p>
            </div>
            <div className="rounded-xl border border-border bg-card/75 p-4">
              <p className="font-mono text-[10px] uppercase text-muted-foreground">Current Focus</p>
              <p className="mt-1 text-sm font-medium">Grade 11 · IIT/JEE</p>
            </div>
            <div className="col-span-2 rounded-xl border border-primary/25 bg-primary/10 p-4 sm:col-span-1">
              <p className="font-mono text-[10px] uppercase text-primary">Ambition</p>
              <p className="mt-1 text-sm font-medium text-foreground">AI Engineer</p>
            </div>
          </div>
        </div>
        <div className="min-h-96 md:col-span-5">
          <DigitalId />
        </div>
      </section>

      <section
        data-rail-label="Statement"
        className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20"
      >
        <ScrubText
          className="max-w-5xl font-display text-3xl leading-tight md:text-6xl"
          text="From my first line of code in Grade 1 to exploring AI, software, games, and Figma — curiosity remains the common thread."
        />
      </section>

      <Process />
      <SkillsEnvironment />
      <CertificatesSection onSelect={setSelectedCert} />
      <Contact />

      <CertificateDialog certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </div>
  );
}

function Process() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const scrollToStep = (idx: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const target = top + (idx / Math.max(1, steps.length - 1)) * scrollable;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  if (reduce)
    return (
      <section
        data-rail-label="Explore"
        className="mx-auto max-w-7xl px-5 py-16 md:px-10"
        data-testid="static-process"
      >
        <Eyebrow>What I explore</Eyebrow>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {steps.map((s) => (
            <div key={s.n} className="border-t border-border py-6">
              <h3 className="font-display text-5xl">{s.t}</h3>
              <p className="mt-5 max-w-md text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    );

  return (
    <section
      ref={ref}
      data-rail-label="Explore"
      className="relative mx-auto max-w-7xl px-5 md:px-10"
      style={{ height: `${steps.length * 80}vh` }}
      data-testid="process"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-10">
        {/* Ambient peripheral floating world framing the stack so surrounding canvas feels rich and layered */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
          <div className="absolute -left-2 top-24">
            <KeycapTile
              name="React"
              size="sm"
              tilt="-10deg"
              floatClass="animate-float-y"
              delay="0s"
            />
          </div>
          <div className="absolute right-10 top-24">
            <KeycapTile
              name="Figma"
              size="sm"
              accent
              tilt="8deg"
              floatClass="animate-float-y-reverse"
              delay="-1.1s"
            />
          </div>
          <div className="absolute bottom-24 left-2">
            <KeycapTile
              name="NVIDIA NIM"
              size="sm"
              tilt="7deg"
              floatClass="animate-float-y-reverse"
              delay="-2.2s"
            />
          </div>
          <div className="absolute bottom-20 right-12">
            <KeycapTile
              name="3D Exploration"
              size="sm"
              dark
              tilt="-6deg"
              floatClass="animate-float-y"
              delay="-0.7s"
            />
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <Eyebrow>What I explore</Eyebrow>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Scroll or select a focus
          </span>
        </div>

        <div className="relative z-10 mt-6 h-[56vh] min-h-[340px]">
          {steps.map((s, i) => (
            <Card key={s.n} i={i} s={s} p={scrollYProgress} />
          ))}
        </div>

        {/* Interactive step dock below card stack */}
        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-2">
          {steps.map((s, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={s.n}
                type="button"
                onClick={() => scrollToStep(i)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all duration-200 ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card/80 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                <span>{s.n}</span>
                <span>{s.t}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const pianoNotes = [
  { label: "C", freq: 261.63 },
  { label: "D", freq: 293.66 },
  { label: "E", freq: 329.63 },
  { label: "F", freq: 349.23 },
  { label: "G", freq: 392.0 },
  { label: "A", freq: 440.0 },
  { label: "B", freq: 493.88 },
] as const;

function playSoftNote(freq: number) {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
    window.setTimeout(() => void ctx.close(), 420);
  } catch {
    // Audio playback blocked prior to gesture — visual key state still updates cleanly.
  }
}

function StackCardVisual({ index }: { index: number }) {
  const [activeKey, setActiveKey] = useState<number | null>(null);
  const [activeToken, setActiveToken] = useState(0);

  if (index === 0) {
    // Technology: AI & Product Architecture canvas with floating brand keycaps
    return (
      <div className="dot-grid-subtle relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden rounded-xl border border-primary/20 bg-[color-mix(in_oklab,var(--primary)_6%,var(--background))] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary">
            <Cpu className="h-3.5 w-3.5" /> AI + Full-Stack Flow
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">OpenRouter · NIM</span>
        </div>

        <div className="my-3 flex flex-wrap items-center justify-center gap-3">
          <KeycapTile
            name="React"
            label="React"
            size="md"
            tilt="-5deg"
            floatClass="animate-float-y"
          />
          <span className="h-px w-5 bg-primary/40" aria-hidden />
          <KeycapTile
            name="Node.js"
            label="Node.js"
            size="md"
            accent
            tilt="4deg"
            floatClass="animate-float-y-reverse"
            delay="-1s"
          />
          <span className="h-px w-5 bg-primary/40" aria-hidden />
          <KeycapTile
            name="NVIDIA NIM"
            label="AI Models"
            size="md"
            tilt="-3deg"
            floatClass="animate-float-y"
            delay="-1.8s"
          />
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground">
          <span>Interactive products</span>
          <span className="text-primary">Goal: AI Engineer</span>
        </div>
      </div>
    );
  }

  if (index === 1) {
    // Design: Interactive Figma selection artboard with clickable color token dots
    const colors = [
      { label: "Electric", cls: "text-primary border-primary/40 bg-primary/10" },
      { label: "Navy Ink", cls: "text-foreground border-foreground/30 bg-foreground/5" },
      { label: "Warm Sand", cls: "text-[#8e6334] border-[#c69c6d]/50 bg-[#c69c6d]/15" },
    ] as const;
    const token = colors[activeToken] ?? colors[0];
    return (
      <div className="dot-grid-subtle relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden rounded-xl border border-dashed border-foreground/30 bg-background p-5">
        <span className="absolute left-1.5 top-1.5 h-2 w-2 border border-primary bg-background" />
        <span className="absolute right-1.5 top-1.5 h-2 w-2 border border-primary bg-background" />
        <span className="absolute bottom-1.5 left-1.5 h-2 w-2 border border-primary bg-background" />
        <span className="absolute bottom-1.5 right-1.5 h-2 w-2 border border-primary bg-background" />

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-muted-foreground">
            <PenTool className="h-3.5 w-3.5 text-primary" /> Figma Vector Canvas
          </span>
          <div className="flex items-center gap-1.5">
            {colors.map((c, idx) => (
              <button
                key={c.label}
                type="button"
                onClick={() => setActiveToken(idx)}
                className={`rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase transition-all ${
                  idx === activeToken
                    ? `${c.cls} font-medium`
                    : "border-border text-muted-foreground hover:border-primary/40"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="my-2 flex items-center justify-between gap-4">
          <span
            className={`font-display text-5xl italic transition-colors ${token.cls.split(" ")[0]}`}
          >
            Aa Bb
          </span>
          <KeycapTile name="Figma" label="Figma" size="lg" accent tilt="5deg" />
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground">
          <span>UI/UX &amp; Motion Systems</span>
          <span className="text-primary">Photoshop · Premiere</span>
        </div>
      </div>
    );
  }

  if (index === 2) {
    // Play: Interactive 3D Cube spatial engine stage
    return (
      <div className="dot-grid-dark relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden rounded-xl border border-foreground bg-foreground p-5 text-white">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase">
          <span className="inline-flex items-center gap-1.5 text-primary">
            <Gamepad2 className="h-3.5 w-3.5" /> 3D &amp; Game Systems
          </span>
          <span className="text-white/60">CubeX · Spatial Concepts</span>
        </div>

        <div className="relative my-2 flex items-center justify-center py-2">
          <div className="animate-spin-slow absolute h-24 w-24 rounded-full border border-dashed border-primary/40" />
          <WireframeCube size={56} speed="slow" />
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] uppercase text-white/70">
          <span>Puzzle Algorithms</span>
          <span className="text-primary">Atmospheric Horror</span>
        </div>
      </div>
    );
  }

  // Beyond: Interactive Mini Playable Piano + Football & Art Badges
  return (
    <div className="dot-grid-subtle relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/95 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-primary">
          <Music className="h-3.5 w-3.5" /> Interactive Piano Keys
        </span>
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5">
            <Sparkles className="h-2.5 w-2.5 text-primary" /> Football
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5">
            <Palette className="h-2.5 w-2.5 text-primary" /> Art
          </span>
        </div>
      </div>

      <div
        className="my-2 flex h-16 items-stretch justify-center gap-1.5"
        role="group"
        aria-label="Interactive piano keys"
      >
        {pianoNotes.map((note, idx) => {
          const lit = activeKey === idx;
          return (
            <button
              key={note.label}
              type="button"
              onMouseEnter={() => {
                setActiveKey(idx);
                playSoftNote(note.freq);
              }}
              onMouseLeave={() => setActiveKey(null)}
              onClick={() => {
                setActiveKey(idx);
                playSoftNote(note.freq);
              }}
              aria-label={`Play note ${note.label}`}
              className={`flex flex-1 flex-col items-center justify-end rounded-b-lg border border-b-[3px] pb-1.5 font-mono text-[10px] transition-all duration-150 active:translate-y-0.5 ${
                lit
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border border-b-foreground/20 bg-card text-muted-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              {note.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground">
        <span>Tap or hover keys to play</span>
        <span className="text-primary">Off-screen balance</span>
      </div>
    </div>
  );
}

function Card({ i, s, p }: { i: number; s: (typeof steps)[number]; p: MotionValue<number> }) {
  const start = i / steps.length;
  const end = (i + 1) / steps.length;
  const last = i === steps.length - 1;
  const inR = [Math.max(0, start - 0.2), Math.max(0.001, start)];
  const outR = last ? [0.998, 1] : [end, Math.min(1, end + 0.25)];
  const y = useTransform(p, inR, i === 0 ? ["0%", "0%"] : ["110%", "0%"]);
  const scale = useTransform(p, outR, last ? [1, 1] : [1, 0.88]);
  const dim = useTransform(p, outR, last ? [1, 1] : [1, 0.35]);
  return (
    <motion.div
      style={{ y, scale, opacity: dim, top: `${i * 14}px` }}
      className="absolute inset-x-0 flex h-full origin-top flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-md md:p-10"
    >
      <div className="flex justify-between font-mono text-xs text-muted-foreground">
        <span className="font-medium text-primary">{s.n} / 04</span>
        <span className="uppercase tracking-widest">Interests</span>
      </div>

      <div className="my-4 hidden flex-1 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-5">
          <h3 className="font-display text-6xl leading-none xl:text-7xl">{s.t}</h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">{s.d}</p>
        </div>
        <div className="h-full lg:col-span-7">
          <StackCardVisual index={i} />
        </div>
      </div>

      <div className="grid gap-4 lg:hidden">
        <h3 className="font-display text-5xl leading-none">{s.t}</h3>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">{s.d}</p>
        <StackCardVisual index={i} />
      </div>
    </motion.div>
  );
}

interface SkillCardSpec {
  id: string;
  colSpan: string;
  dark?: boolean;
  surfaceClass: string;
  eyebrow: string;
  title: string;
  context: string;
  showcaseKeys: string[];
  items: string[];
  showCube?: boolean;
}

const skillGroups: SkillCardSpec[] = [
  {
    id: "frontend",
    colSpan: "lg:col-span-7",
    surfaceClass: "border-primary/25 bg-[color-mix(in_oklab,var(--primary)_6%,var(--card))]",
    eyebrow: "01 — Frontend & Interactive UI",
    title: "Interfaces & Motion",
    context:
      "Used across portfolio, CareerPilotX, Invitelyx, Nimbus OS, and Figma-to-Code prototypes.",
    showcaseKeys: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML / CSS",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Lenis",
    ],
  },
  {
    id: "backend",
    colSpan: "lg:col-span-5",
    dark: true,
    surfaceClass: "border-foreground bg-foreground text-white",
    eyebrow: "02 — Backend, APIs & Data",
    title: "Application Plumbing",
    context: "Observed in HostelX, Nimbus OS, CareerPilotX, and Invitelyx configurations.",
    showcaseKeys: ["Node.js", "Fastify", "PostgreSQL", "Supabase"],
    items: ["Node.js", "Express", "Fastify", "PostgreSQL", "Firebase", "Supabase", "Zod"],
  },
  {
    id: "ai",
    colSpan: "lg:col-span-4",
    surfaceClass: "border-border bg-card/90",
    eyebrow: "03 — AI Exploration",
    title: "AI Workflows",
    context: "Exploring prompting, model routing, and hackathon prototyping.",
    showcaseKeys: ["Prompting", "OpenRouter", "NVIDIA NIM", "Claude 101"],
    items: ["Prompting", "OpenRouter", "NVIDIA NIM", "Claude 101", "Canva AI"],
  },
  {
    id: "design",
    colSpan: "lg:col-span-4",
    surfaceClass: "border-border bg-[color-mix(in_oklab,var(--sand)_22%,var(--card))]",
    eyebrow: "04 — Design & Creative",
    title: "Visual Craft",
    context: "From Grade 2 Photoshop to Premiere Pro editing and Figma systems.",
    showcaseKeys: ["Figma", "UI/UX Systems", "Photoshop", "Premiere Pro"],
    items: ["Figma", "UI/UX Systems", "Photoshop", "Premiere Pro", "Canva"],
  },
  {
    id: "games",
    colSpan: "lg:col-span-4",
    surfaceClass: "border-border bg-card/90",
    eyebrow: "05 — Game Development",
    title: "Interactive Worlds",
    context: "Exploring puzzle logic, spatial atmosphere, and 3D concepts.",
    showcaseKeys: ["3D Exploration", "Puzzle Algorithms", "Level Concepts"],
    items: ["3D Exploration", "Puzzle Algorithms", "Horror Prototyping", "Level Concepts"],
    showCube: true,
  },
];

function SkillsEnvironment() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section data-rail-label="Stack" className="mx-auto max-w-7xl px-5 py-24 md:px-10">
      <AnimatedRule className="mb-10" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Technologies &amp; tools</Eyebrow>
          <SplitText
            text="Tools I explore & build with."
            className="mt-4 font-display text-5xl leading-none md:text-7xl"
          />
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          Hover any stack keycap or chip to sync its highlight, or click a card to isolate that
          discipline.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {skillGroups.map((spec) => (
          <SkillCard
            key={spec.id}
            spec={spec}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId((cur) => (cur === id ? null : id))}
          />
        ))}
      </div>
    </section>
  );
}

const keyTilts = ["-6deg", "5deg", "-4deg", "6deg", "-3deg"] as const;
const keyFloats = ["animate-float-y", "animate-float-y-reverse"] as const;

function SkillCard({
  spec,
  selectedId,
  onSelect,
}: {
  spec: SkillCardSpec;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const [hoveredChip, setHoveredChip] = useState<string | null>(null);
  const isSelected = selectedId === spec.id;
  const isDimmed = selectedId !== null && !isSelected;
  const dark = Boolean(spec.dark);

  return (
    <div className={spec.colSpan}>
      <SpotlightSurface className="h-full rounded-2xl">
        <motion.div
          whileHover={reduce ? {} : { y: -4 }}
          whileTap={reduce ? {} : { scale: 0.99 }}
          transition={{ duration: 0.24, ease: easeOut }}
          onClick={() => onSelect(spec.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(spec.id);
            }
          }}
          role="button"
          tabIndex={0}
          aria-pressed={isSelected}
          className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-7 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary ${
            dark ? "dot-grid-dark" : "dot-grid-subtle"
          } ${
            isSelected
              ? "ring-2 ring-primary/60 shadow-[0_24px_60px_-24px_oklch(0.5327_0.2414_264.89/0.32)]"
              : "hover:shadow-[0_20px_50px_-24px_oklch(0.5327_0.2414_264.89/0.22)]"
          } ${isDimmed ? "opacity-55" : "opacity-100"} ${spec.surfaceClass}`}
        >
          {/* Floating sculpted hardware Keycap Showcase Band (replaces cramped dashed cage) */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-current/10 pb-5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
              {spec.eyebrow}
            </span>

            <div className="flex flex-wrap items-center gap-2.5">
              {spec.showCube && (
                <div className="mr-1 hidden sm:block">
                  <WireframeCube size={34} speed={hoveredChip ? "fast" : "slow"} />
                </div>
              )}
              {spec.showcaseKeys.map((keyName, idx) => (
                <KeycapTile
                  key={keyName}
                  name={keyName}
                  size="sm"
                  dark={dark}
                  accent={idx === 0 && !hoveredChip}
                  highlighted={hoveredChip === keyName}
                  tilt={keyTilts[idx % keyTilts.length]}
                  floatClass={keyFloats[idx % keyFloats.length]}
                  delay={`${idx * -0.75}s`}
                  onHoverChange={(on) => setHoveredChip(on ? keyName : null)}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-6">
            <h3 className="font-display text-3xl leading-none md:text-4xl">{spec.title}</h3>
            <p
              className={`mt-2.5 text-sm leading-relaxed ${
                dark ? "text-white/70" : "text-muted-foreground"
              }`}
            >
              {spec.context}
            </p>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap gap-2 border-t border-current/15 pt-5">
            {spec.items.map((item) => {
              const isHighlighted = hoveredChip === item;
              return (
                <span
                  key={item}
                  onMouseEnter={() => setHoveredChip(item)}
                  onMouseLeave={() => setHoveredChip(null)}
                  className={`group/chip inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 ${
                    isHighlighted
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : dark
                        ? "border-white/15 bg-white/5 text-white/90 hover:border-primary hover:bg-white/10"
                        : "border-border bg-background/95 text-foreground hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  <TechEmblem
                    name={item}
                    className={`h-3.5 w-3.5 transition-transform duration-200 group-hover/chip:scale-110 ${
                      isHighlighted ? "text-primary-foreground" : "text-primary"
                    }`}
                  />
                  <span>{item}</span>
                </span>
              );
            })}
          </div>
        </motion.div>
      </SpotlightSurface>
    </div>
  );
}

function CertificatesSection({ onSelect }: { onSelect: (cert: Certificate) => void }) {
  return (
    <section data-rail-label="Certificates" className="mx-auto max-w-7xl px-5 py-24 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Certificates & learning</Eyebrow>
          <SplitText
            text="Always learning."
            className="mt-4 font-display text-5xl leading-none md:text-7xl"
          />
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          Select any course record below to open its document summary. Only verified entries are
          listed.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {certificates.map((cert, i) => (
          <RevealBlock key={cert.id} delay={i * 0.05}>
            <SpotlightSurface className="h-full rounded-2xl">
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelect(cert)}
                className="group flex h-full w-full flex-col justify-between rounded-2xl border border-border bg-card/75 p-7 text-left transition-all duration-300 hover:border-primary/50 hover:bg-card hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl transition-colors group-hover:text-primary">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{cert.issuer}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {cert.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] uppercase text-primary">
                  <span>Preview document record</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </motion.button>
            </SpotlightSurface>
          </RevealBlock>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-card/50 p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-primary">
          Community participation
        </p>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          Participated in 3–4 hackathons through{" "}
          <strong className="font-medium text-foreground">lablab.ai</strong>. Recorded as
          participation experience without claiming unverified awards.
        </p>
      </div>
    </section>
  );
}

function CertificateDialog({
  certificate,
  onClose,
}: {
  certificate: Certificate | null;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={certificate.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 18, scale: reduce ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.97 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: easeOut }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-border bg-background p-7 shadow-2xl md:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
              <FileText className="h-6 w-6" />
            </div>

            <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-primary">
              {certificate.category}
            </p>
            <h3 className="mt-2 font-display text-4xl leading-none">{certificate.title}</h3>
            <p className="mt-2 font-mono text-xs text-muted-foreground">{certificate.issuer}</p>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {certificate.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {certificate.topics.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[10px] uppercase"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-border bg-card/70 p-4 font-mono text-[11px] text-muted-foreground">
              Status: {certificate.status}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(linkedin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      data-rail-label="Connect"
      className="dark-section scroll-mt-24 px-5 py-28 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <AnimatedRule className="mb-8" />
        <Eyebrow>Let’s talk</Eyebrow>
        <SplitText
          text={"Ideas start\nwith a conversation."}
          className="mt-6 font-display text-5xl leading-tight md:text-8xl"
        />
        <p className="mt-8 max-w-lg text-muted-foreground">
          Technology, design, games — or something worth exploring together.
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="Talk"
              className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.02]"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-primary hover:text-primary"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-white/80 transition-colors hover:border-white/40 hover:text-white"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-primary" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copied ? "Copied" : "Copy LinkedIn"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
