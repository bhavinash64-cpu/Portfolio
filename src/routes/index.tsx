import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Code2,
  Copy,
  Gamepad2,
  Layers,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  AnimatedRule,
  Eyebrow,
  Magnetic,
  RevealBlock,
  ScrubText,
  SplitText,
  SpotlightSurface,
  VelocityMarquee,
  easeOut,
  usePointerDepth,
} from "@/components/motion";
import { KeycapTile, WireframeCube } from "@/components/craft-icons";
import { DigitalId } from "@/components/digital-id";
import { github, linkedin, portfolioMeta, projects } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: portfolioMeta(
      "Home",
      "Bhavinash — Creative developer, Grade 11 student and AI explorer in Hyderabad, India.",
    ),
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <MetricsStrip />
      <CreativeWorlds />
      <CreativeProcess />
      <CurrentlyExploring />
      <PersonBehindPixels />
      <ContactChapter />
    </>
  );
}

const heroStatuses = [
  "Creative developer · Student · AI explorer",
  "Building software, 3D games & Figma systems",
  "Grade 11 · Hyderabad · Aspiring AI Engineer",
] as const;

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [statusIdx, setStatusIdx] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 24 });
  const smy = useSpring(my, { stiffness: 120, damping: 24 });
  const k = reduce ? 0 : 1;

  const yBack = useTransform(scrollYProgress, [0, 1], [0, -28 * k]);
  const yId = useTransform(scrollYProgress, [0, 1], [0, 32 * k]);
  const fade = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0.2]);

  const bx = useTransform(smx, (v) => v * -10 * k);
  const ix = useTransform(smx, (v) => v * 12 * k);
  const iy = useTransform(smy, (v) => v * 9 * k);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setStatusIdx((i) => (i + 1) % heroStatuses.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduce]);

  return (
    <section
      ref={ref}
      data-rail-label="Hero"
      className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36"
      data-testid="hero"
    >
      <div aria-hidden className="hero-aura pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        style={{ x: bx, y: yBack }}
        className="pointer-events-none absolute inset-x-0 top-24 select-none text-center font-sans text-[18vw] font-semibold leading-none text-stroke opacity-45 md:top-20"
      >
        BHAVINASH®
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-8">
        <motion.div style={{ opacity: fade }} className="lg:col-span-7">
          <button
            type="button"
            onClick={() => setStatusIdx((i) => (i + 1) % heroStatuses.length)}
            title="Click to cycle focus"
            className="group inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary active:scale-[0.98]"
          >
            <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden>
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-primary" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={statusIdx}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: reduce ? 0 : 0.22, ease: easeOut }}
              >
                {heroStatuses[statusIdx]}
              </motion.span>
            </AnimatePresence>
          </button>

          <h1 className="mt-6 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl xl:text-[6.4rem]">
            <SplitText as="p" immediate delay={0.04} text="Ideas into" className="block" />
            <motion.span
              initial={{ y: reduce ? 0 : 18, opacity: reduce ? 1 : 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.14, ease: easeOut }}
              className="block italic text-primary"
            >
              Experiences.
            </motion.span>
          </h1>

          <RevealBlock delay={0.12}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              I’m Bhavinash — a Grade 11 student in Hyderabad building software, crafting
              interactive games, designing interfaces, and exploring AI with the ambition to become
              an AI Engineer.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.2}>
                <Link
                  to="/work"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-all duration-150 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_14px_34px_-10px_oklch(0.5327_0.2414_264.89/0.55)] active:scale-[0.97]"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <Magnetic strength={0.18}>
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-6 py-3.5 text-sm font-medium text-foreground transition-all duration-150 hover:border-primary/60 hover:text-primary active:scale-[0.97]"
                >
                  <span>About Me</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </div>
          </RevealBlock>
        </motion.div>

        <div className="relative flex min-h-[430px] items-center justify-center lg:col-span-5 lg:min-h-[500px]">
          {/* Auto-rotating 2.5D orbital reticle & typography ring */}
          <div
            aria-hidden
            className="pointer-events-none absolute flex h-[380px] w-[380px] items-center justify-center md:h-[430px] md:w-[430px]"
          >
            <svg viewBox="0 0 240 240" className="animate-spin-slow h-full w-full text-primary/35">
              <defs>
                <path
                  id="hero-orbit"
                  d="M120,120 m-104,0 a104,104 0 1,1 208,0 a104,104 0 1,1 -208,0"
                />
              </defs>
              <circle
                cx="120"
                cy="120"
                r="104"
                fill="none"
                stroke="currentColor"
                strokeDasharray="3 6"
                strokeWidth="1"
              />
              <text className="fill-current font-mono text-[8.5px] uppercase tracking-[0.28em]">
                <textPath href="#hero-orbit">
                  DEVELOPER · DESIGNER · BUILDER · AI EXPLORER ·
                </textPath>
              </text>
            </svg>
            <div className="animate-spin-reverse-slow absolute h-[74%] w-[74%] rounded-full border border-dashed border-foreground/15" />
          </div>

          {/* Clickable floating discipline & craft keycap badges */}
          <div className="pointer-events-none absolute inset-0 hidden md:block">
            <div className="pointer-events-auto absolute left-3 top-5 z-20">
              <KeycapTile
                name="React"
                label="React UI"
                size="sm"
                tilt="-8deg"
                floatClass="animate-float-y"
                delay="-0.6s"
              />
            </div>
            <div className="pointer-events-auto absolute right-10 top-24 z-20">
              <KeycapTile
                name="Figma"
                label="Figma Systems"
                size="sm"
                accent
                tilt="7deg"
                floatClass="animate-float-y-reverse"
                delay="-1.8s"
              />
            </div>
            <Link
              to="/work"
              search={{ filter: "Software" }}
              className="animate-float-y pointer-events-auto absolute right-1 top-6 z-20 flex items-center gap-2 rounded-xl border border-border/80 bg-card/95 px-3.5 py-2.5 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:text-primary active:scale-95"
            >
              <Code2 className="h-4 w-4 text-primary" />
              <span className="font-mono text-[11px] uppercase tracking-wider">Software</span>
            </Link>
            <Link
              to="/work"
              search={{ filter: "Games" }}
              className="animate-float-y-reverse pointer-events-auto absolute bottom-12 left-0 z-20 flex items-center gap-2 rounded-xl border border-border/80 bg-foreground px-3.5 py-2.5 text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-primary active:scale-95"
            >
              <Gamepad2 className="h-4 w-4 text-primary" />
              <span className="font-mono text-[11px] uppercase tracking-wider">3D &amp; Games</span>
            </Link>
            <Link
              to="/about"
              className="animate-float-y pointer-events-auto absolute bottom-5 right-3 z-20 flex items-center gap-2 rounded-xl border border-primary/30 bg-background/95 px-3.5 py-2.5 shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-primary active:scale-95"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                AI &amp; UI/UX
              </span>
            </Link>
          </div>

          <motion.div style={{ x: ix, y: yId }} className="relative z-10 w-full">
            <motion.div style={{ y: iy }}>
              <DigitalId />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MetricsStrip() {
  const facts = [
    `${String(projects.length).padStart(2, "0")} PROJECTS`,
    "03 CREATIVE WORLDS",
    "3–4 LABLAB.AI HACKATHONS",
    "GRADE 11 · HYDERABAD, INDIA",
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-10">
      <AnimatedRule />
      <RevealBlock>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {facts.map((fact, idx) => (
            <span
              key={fact}
              className={idx === 0 ? "font-medium text-primary" : "text-foreground/85"}
            >
              {fact}
            </span>
          ))}
        </div>
      </RevealBlock>
    </section>
  );
}

function CreativeWorlds() {
  const softwareCount = projects.filter((p) => p.discipline === "Software").length;
  const gamesCount = projects.filter((p) => p.discipline === "Games").length;
  const figmaCount = projects.filter((p) => p.discipline === "Figma").length;

  return (
    <section data-rail-label="Worlds" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>What I create</Eyebrow>
          <h2 className="mt-3 font-display text-5xl leading-[0.95] md:text-7xl">
            Three <span className="italic text-primary">Creative</span> Worlds.
          </h2>
        </div>
        <Magnetic strength={0.16}>
          <Link
            to="/work"
            className="link-draw font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
          >
            View all {projects.length} projects →
          </Link>
        </Magnetic>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <SoftwareWorldCard count={softwareCount} className="lg:col-span-5" />
        <GamesWorldCard count={gamesCount} className="lg:col-span-4" />
        <DesignWorldCard count={figmaCount} className="lg:col-span-3" />
      </div>
    </section>
  );
}

const softwareModes = [
  {
    key: "UI",
    file: "interface.tsx",
    line1: "export const App = () => <MotionCanvas />",
    line2: "status: 60fps GPU · interactive",
    stack: "React · TypeScript",
  },
  {
    key: "API",
    file: "server.ts",
    line1: "fastify.get('/workspace', schema.zod)",
    line2: "postgres + supabase · connected",
    stack: "Node.js · Fastify",
  },
  {
    key: "AI",
    file: "agent.ai",
    line1: "routeModel('openrouter', promptCtx)",
    line2: "nvidia nim · streaming output",
    stack: "OpenRouter · NIM",
  },
] as const;

function SoftwareWorldCard({ count, className = "" }: { count: number; className?: string }) {
  const reduce = useReducedMotion();
  const depth = usePointerDepth(5);
  const [tabIdx, setTabIdx] = useState(0);
  const activeTab = softwareModes[tabIdx] ?? softwareModes[0];

  return (
    <div
      className={`id-perspective ${className}`}
      onPointerMove={depth.onPointerMove}
      onPointerLeave={depth.onPointerLeave}
    >
      <motion.div
        style={{ rotateX: depth.rotateX, rotateY: depth.rotateY }}
        whileHover={reduce ? {} : { y: -6 }}
        whileTap={reduce ? {} : { scale: 0.99 }}
        transition={{ duration: 0.25, ease: easeOut }}
        className="h-full"
      >
        <SpotlightSurface className="h-full rounded-2xl">
          <Link
            to="/work"
            search={{ filter: "Software" }}
            data-cursor="Software"
            className="dot-grid-subtle group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-primary/25 bg-[color-mix(in_oklab,var(--primary)_7%,var(--card))] p-7 transition-shadow duration-300 hover:border-primary/60 hover:shadow-[0_24px_60px_-20px_oklch(0.5327_0.2414_264.89/0.25)]"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs uppercase tracking-widest text-primary">
                  01 — Software
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-background/80 px-2 py-0.5 font-mono text-[9px] uppercase text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-ring" />
                  Live
                </span>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/90 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            {/* Interactive Live Code-to-UI Workbench */}
            <div className="relative my-5">
              {/* Floating Sculpted Keycaps */}
              <div className="pointer-events-auto absolute -right-1 -top-5 z-20 flex items-center gap-1.5">
                <KeycapTile
                  name="React"
                  size="sm"
                  tilt="-6deg"
                  floatClass="animate-float-y"
                  delay="0s"
                  onClick={() => setTabIdx(0)}
                />
                <KeycapTile
                  name="TypeScript"
                  size="sm"
                  accent
                  tilt="5deg"
                  floatClass="animate-float-y-reverse"
                  delay="-1s"
                  onClick={() => setTabIdx(1)}
                />
              </div>

              <div className="rounded-xl border border-border/90 bg-background/95 p-4 shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="h-2 w-2 rounded-full bg-foreground/20" />
                    <span className="h-2 w-2 rounded-full bg-foreground/20" />
                    <span className="ml-2 font-mono text-[10px] text-muted-foreground">
                      {activeTab.file}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {softwareModes.map((m, idx) => (
                      <button
                        key={m.key}
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setTabIdx(idx);
                        }}
                        className={`rounded-md px-2 py-0.5 font-mono text-[9px] uppercase transition-colors ${
                          idx === tabIdx
                            ? "bg-primary text-primary-foreground"
                            : "bg-card text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {m.key}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.key}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: reduce ? 0 : 0.18, ease: easeOut }}
                    className="mt-3 space-y-1.5 font-mono text-[11px]"
                  >
                    <p className="truncate text-foreground">&gt; {activeTab.line1}</p>
                    <div className="flex items-center justify-between text-[10px] text-primary">
                      <span className="truncate">{activeTab.line2}</span>
                      <span className="text-muted-foreground">{activeTab.stack}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div>
              <h3 className="font-display text-4xl leading-none">Software</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Building useful digital products, AI platforms, and cloud-inspired applications.
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-3.5 font-mono text-[11px] uppercase">
                <span className="text-muted-foreground">{count} projects</span>
                <span className="text-primary transition-transform group-hover:translate-x-1">
                  Explore →
                </span>
              </div>
            </div>
          </Link>
        </SpotlightSurface>
      </motion.div>
    </div>
  );
}

function GamesWorldCard({ count, className = "" }: { count: number; className?: string }) {
  const reduce = useReducedMotion();
  const depth = usePointerDepth(5);
  const [boost, setBoost] = useState(false);

  return (
    <div
      className={`id-perspective ${className}`}
      onPointerMove={depth.onPointerMove}
      onPointerLeave={() => {
        depth.onPointerLeave();
        setBoost(false);
      }}
      onPointerEnter={() => setBoost(true)}
    >
      <motion.div
        style={{ rotateX: depth.rotateX, rotateY: depth.rotateY }}
        whileHover={reduce ? {} : { y: -6 }}
        whileTap={reduce ? {} : { scale: 0.99 }}
        transition={{ duration: 0.25, ease: easeOut }}
        className="h-full"
      >
        <SpotlightSurface className="h-full rounded-2xl">
          <Link
            to="/work"
            search={{ filter: "Games" }}
            data-cursor="Games"
            className="dot-grid-dark group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-foreground bg-foreground p-7 text-white transition-shadow duration-300 hover:border-primary hover:shadow-[0_24px_60px_-20px_oklch(0.5327_0.2414_264.89/0.35)]"
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-primary">
                02 — Games
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-colors group-hover:border-primary group-hover:bg-primary">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            {/* Interactive 3D Wireframe Stage */}
            <div
              aria-hidden
              className="relative my-5 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
            >
              <div className="animate-spin-slow absolute h-28 w-28 rounded-full border border-dashed border-primary/35" />
              <div className="animate-spin-reverse-slow absolute h-20 w-20 rounded-xl border border-white/15" />

              <WireframeCube size={54} speed={boost ? "fast" : "slow"} />

              <div className="absolute left-3 top-2.5 flex items-center gap-1.5 font-mono text-[9px] uppercase text-white/60">
                <Gamepad2 className="h-3 w-3 text-primary" />
                <span>3D Spatial</span>
              </div>
              <span className="absolute bottom-2.5 right-3 font-mono text-[9px] uppercase text-primary">
                {boost ? "Boost 2x" : "Auto-Orbit"}
              </span>
            </div>

            <div>
              <h3 className="font-display text-4xl leading-none">Games</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                Creating interactive worlds, 3D experiences, puzzle systems, and gameplay concepts.
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3.5 font-mono text-[11px] uppercase">
                <span className="text-white/65">{count} projects</span>
                <span className="text-primary transition-transform group-hover:translate-x-1">
                  Explore →
                </span>
              </div>
            </div>
          </Link>
        </SpotlightSurface>
      </motion.div>
    </div>
  );
}

const swatches = [
  { name: "Cobalt", bg: "bg-primary", ring: "ring-primary/40", text: "text-primary" },
  { name: "Ink", bg: "bg-foreground", ring: "ring-foreground/30", text: "text-foreground" },
  { name: "Sand", bg: "bg-[#c69c6d]", ring: "ring-[#c69c6d]/40", text: "text-[#8e6334]" },
] as const;

function DesignWorldCard({ count, className = "" }: { count: number; className?: string }) {
  const reduce = useReducedMotion();
  const depth = usePointerDepth(5);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const swatch = swatches[swatchIdx] ?? swatches[0];

  return (
    <div
      className={`id-perspective ${className}`}
      onPointerMove={depth.onPointerMove}
      onPointerLeave={depth.onPointerLeave}
    >
      <motion.div
        style={{ rotateX: depth.rotateX, rotateY: depth.rotateY }}
        whileHover={reduce ? {} : { y: -6 }}
        whileTap={reduce ? {} : { scale: 0.99 }}
        transition={{ duration: 0.25, ease: easeOut }}
        className="h-full"
      >
        <SpotlightSurface className="h-full rounded-2xl">
          <Link
            to="/work"
            search={{ filter: "Figma" }}
            data-cursor="Design"
            className="dot-grid-subtle group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-[color-mix(in_oklab,var(--sand)_24%,var(--card))] p-7 transition-shadow duration-300 hover:border-primary/60 hover:shadow-[0_24px_60px_-20px_oklch(0.5327_0.2414_264.89/0.22)]"
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-foreground/75">
                03 — Design
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/90 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            {/* Interactive Figma Vector & Swatch Artboard */}
            <div className="relative my-5 rounded-xl border border-dashed border-foreground/30 bg-background/90 p-4 shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
              <span className="absolute -left-1 -top-1 h-2 w-2 border border-primary bg-background" />
              <span className="absolute -right-1 -top-1 h-2 w-2 border border-primary bg-background" />
              <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-primary bg-background" />
              <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-primary bg-background" />

              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-display text-4xl italic leading-none transition-all duration-300 group-hover:scale-110 ${swatch.text}`}
                >
                  Aa
                </span>
                <KeycapTile
                  name="Figma"
                  size="sm"
                  tilt="6deg"
                  floatClass="animate-float-y"
                  delay="-0.8s"
                />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-border/80 pt-2.5">
                <span className="font-mono text-[9px] uppercase text-muted-foreground">
                  {swatch.name} Token
                </span>
                <div className="flex items-center gap-1.5">
                  {swatches.map((s, idx) => (
                    <button
                      key={s.name}
                      type="button"
                      aria-label={`Preview ${s.name} design token`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSwatchIdx(idx);
                      }}
                      className={`h-3.5 w-3.5 rounded-full transition-transform hover:scale-125 ${s.bg} ${
                        idx === swatchIdx ? `ring-2 ring-offset-1 ${s.ring}` : "opacity-60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-4xl leading-none">Design</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Exploring UI/UX systems, visual storytelling, and Figma prototypes.
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-3.5 font-mono text-[11px] uppercase">
                <span className="text-muted-foreground">{count} explorations</span>
                <span className="text-primary transition-transform group-hover:translate-x-1">
                  Explore →
                </span>
              </div>
            </div>
          </Link>
        </SpotlightSurface>
      </motion.div>
    </div>
  );
}

const processStages = [
  {
    n: "01",
    name: "Imagine",
    subtitle: "Identify a problem, explore ideas and research possibilities.",
    detail:
      "Every build starts with curiosity — noticing friction in everyday tools, sketching possibilities, and asking how AI or software can simplify the workflow.",
    icon: Box,
  },
  {
    n: "02",
    name: "Design",
    subtitle: "Shape ideas through UI/UX, visual structure and interaction.",
    detail:
      "Before shipping code, I structure layouts, typography, visual hierarchy, and interactive flow in Figma so the interface feels intentional.",
    icon: Layers,
  },
  {
    n: "03",
    name: "Build",
    subtitle: "Turn concepts into responsive software, prototypes and interactive experiences.",
    detail:
      "Using React, TypeScript, Next.js, Node.js, and motion primitives, concepts evolve into real interfaces and testable prototypes.",
    icon: Code2,
  },
] as const;

function CreativeProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.45"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  useEffect(() => {
    const els = stageRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset["stageIndex"]);
            if (!Number.isNaN(idx)) setActiveStage(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0.1 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentStage = processStages[activeStage] ?? processStages[0];

  return (
    <section
      ref={containerRef}
      data-rail-label="Process"
      className="border-y border-border bg-card/45 px-5 py-24 md:px-10 md:py-32"
      data-testid="creative-process"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:items-start">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow>The creative process</Eyebrow>
          <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-7xl">
            Imagine. <span className="italic text-primary">Design.</span> Build.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            Scroll or select a stage to see how a rough spark evolves into a working product.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-sm">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <span>Stage {currentStage.n} / 03</span>
              <span className="text-primary">{currentStage.name}</span>
            </div>

            <div className="relative my-6 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-card/60">
              <div
                aria-hidden
                className="animate-spin-slow absolute h-28 w-28 rounded-full border border-dashed border-primary/25"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.n}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.9, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
                  transition={{ duration: reduce ? 0 : 0.25, ease: easeOut }}
                  className="relative flex flex-col items-center gap-2"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/35 bg-primary/10 text-primary shadow-inner">
                    <currentStage.icon className="h-7 w-7" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/80">
                    {currentStage.name}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2">
              {processStages.map((s, idx) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => {
                    setActiveStage(idx);
                    stageRefs.current[idx]?.scrollIntoView({
                      behavior: reduce ? "auto" : "smooth",
                      block: "center",
                    });
                  }}
                  className={`flex-1 rounded-full py-1.5 font-mono text-[10px] uppercase transition-all duration-150 active:scale-95 ${
                    idx === activeStage
                      ? "bg-foreground text-background"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s.n} · {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative pl-8 md:pl-12 lg:col-span-7">
          <div aria-hidden className="absolute bottom-4 left-2.5 top-4 w-px bg-border">
            <motion.div
              className="h-full w-full origin-top bg-primary"
              style={{ scaleY: lineScale }}
            />
          </div>

          <div className="space-y-8">
            {processStages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeStage;
              return (
                <SpotlightSurface key={stage.n} className="rounded-2xl">
                  <div
                    data-stage-index={idx}
                    ref={(el) => {
                      stageRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveStage(idx)}
                    className={`relative cursor-pointer rounded-2xl border p-7 transition-all duration-300 md:p-9 ${
                      isActive
                        ? "border-primary/50 bg-background shadow-[0_20px_50px_-24px_oklch(0.5327_0.2414_264.89/0.25)]"
                        : "border-border/80 bg-background/65 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute -left-[31px] top-9 h-3.5 w-3.5 rounded-full border-2 border-background transition-all duration-300 md:-left-[47px] ${
                        isActive
                          ? "scale-125 bg-primary shadow-[0_0_12px_var(--primary)]"
                          : "bg-border"
                      }`}
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-widest text-primary">
                        {stage.n} — {stage.name}
                      </span>
                      <Icon
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isActive ? "scale-110 text-primary" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">
                      {stage.subtitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {stage.detail}
                    </p>
                  </div>
                </SpotlightSurface>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function CurrentlyExploring() {
  const focusGroups = [
    {
      label: "AI & Learning",
      items: [
        "Artificial Intelligence",
        "Claude 101",
        "Canva AI Essentials",
        "lablab.ai Hackathons",
      ],
    },
    {
      label: "Engineering & Design",
      items: [
        "React & TypeScript",
        "UI/UX & Figma",
        "3D & Game Development",
        "KIT Skill Hub Course",
      ],
    },
  ];

  const marqueeItems = [
    "Artificial intelligence",
    "UI/UX design",
    "Digital products",
    "3D & games",
    "Creative technology",
  ];

  return (
    <section data-rail-label="Exploring" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>Currently exploring</Eyebrow>
            <SplitText
              text="Tools, craft & curiosity."
              className="mt-3 font-display text-5xl leading-[0.95] md:text-7xl"
            />
          </div>
          <div className="lg:col-span-6">
            <RevealBlock>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                Still learning and experimenting every day — pairing foundational coursework and
                IIT/JEE preparation with hands-on software, AI, and design exploration.
              </p>
            </RevealBlock>
          </div>
        </div>

        <div className="mt-12 grid gap-12 border-t border-border pt-10 md:grid-cols-2">
          {focusGroups.map((group, gi) => (
            <RevealBlock key={group.label} delay={gi * 0.05}>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-primary">
                  {group.label}
                </p>
                <ul className="mt-4 divide-y divide-border border-b border-border">
                  {group.items.map((item, idx) => (
                    <li
                      key={item}
                      className="group flex items-center justify-between py-4 transition-all duration-200 hover:pl-2 hover:text-primary"
                    >
                      <span className="flex items-center gap-3 font-display text-2xl md:text-3xl">
                        <span className="h-1.5 w-1.5 rounded-full bg-border transition-colors group-hover:bg-primary" />
                        {item}
                      </span>
                      <span className="font-mono text-[10px] uppercase text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>

      <div className="mt-20 border-y border-border py-8">
        <VelocityMarquee base={2}>
          {marqueeItems.map((t) => (
            <span
              key={t}
              className="flex items-center font-display text-5xl leading-none md:text-7xl"
            >
              <span className="px-6">{t}</span>
              <span className="h-[0.18em] w-[0.18em] rounded-full bg-primary" />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

function PersonBehindPixels() {
  return (
    <section
      data-rail-label="Story"
      className="mx-auto max-w-7xl px-5 pb-28 pt-8 md:px-10 md:pb-36"
    >
      <SpotlightSurface className="rounded-3xl">
        <div className="grid gap-12 rounded-3xl border border-border bg-card/70 p-8 md:p-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow>About introduction</Eyebrow>
            <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-7xl">
              The Person Behind the <span className="italic text-primary">Pixels.</span>
            </h2>
            <ScrubText
              className="mt-8 font-display text-2xl leading-snug text-foreground md:text-4xl"
              text="A Grade 11 student based in Hyderabad, Telangana — exploring AI, software, 3D games and visual design alongside football, piano and art."
            />
            <div className="mt-9 flex flex-wrap gap-4">
              <Magnetic strength={0.18}>
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all duration-150 hover:bg-primary hover:text-primary-foreground active:scale-[0.97]"
                >
                  <span>Read my story</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <Magnetic strength={0.15}>
                <Link
                  to="/journal"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-all duration-150 hover:border-primary/60 hover:text-primary active:scale-[0.97]"
                >
                  <span>Read the Journal →</span>
                </Link>
              </Magnetic>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {[
              { label: "Location", value: "Hyderabad, India" },
              { label: "Education", value: "Grade 11 Student" },
              { label: "Ambition", value: "AI Engineer" },
              { label: "Off-screen", value: "Football · Piano · Art" },
            ].map((fact) => (
              <div
                key={fact.label}
                className="group rounded-xl border border-border bg-background p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-sm"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-primary">
                  {fact.label}
                </p>
                <p className="mt-2 font-display text-2xl">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </SpotlightSurface>
    </section>
  );
}

function ContactChapter() {
  const [copied, setCopied] = useState(false);

  const copyLinkedIn = async () => {
    try {
      await navigator.clipboard.writeText(linkedin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section data-rail-label="Connect" className="dark-section px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <AnimatedRule className="mb-10" />
        <Eyebrow>Let’s connect</Eyebrow>
        <SplitText
          text={"Have an idea?\nLet’s build something."}
          className="mt-5 max-w-4xl font-display text-5xl leading-[0.95] md:text-8xl"
        />
        <p className="mt-6 max-w-xl text-base text-muted-foreground">
          Open to conversations about AI, software projects, game development, or design
          collaborations.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic strength={0.18}>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="Talk"
              className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-150 hover:scale-[1.02] active:scale-[0.97]"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>

          <Magnetic strength={0.16}>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.97]"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={copyLinkedIn}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-white/80 transition-all duration-150 hover:border-white/40 hover:text-white active:scale-[0.97]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-primary" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copied ? "LinkedIn URL copied" : "Copy LinkedIn URL"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
