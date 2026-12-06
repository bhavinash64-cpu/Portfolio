import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import {
  AnimatedRule,
  Eyebrow,
  Magnetic,
  ParallaxBlock,
  RevealBlock,
  ScrubText,
  SplitText,
  easeOut,
  usePointerDepth,
} from "@/components/motion";
import { linkedin, mascotBoard, portfolioMeta } from "@/lib/content";
import { DigitalId } from "@/components/digital-id";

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
function MascotShowcase() {
  const reduce = useReducedMotion();
  const depth = usePointerDepth(4);
  return (
    <section className="px-5 py-20 md:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Visual identity / Mascot study</Eyebrow>
          <SplitText text="Design DNA." className="mt-4 font-display text-5xl md:text-7xl" />
        </div>
        <p className="max-w-md text-sm text-muted-foreground">
          Companion robot character sheet exploring structure, expressions and variations across my
          project thumbnails.
        </p>
      </div>
      <ParallaxBlock strength={18}>
        <div
          className="id-perspective"
          onPointerMove={depth.onPointerMove}
          onPointerLeave={depth.onPointerLeave}
        >
          <motion.div
            style={{ rotateX: depth.rotateX, rotateY: depth.rotateY }}
            whileHover={reduce ? {} : { scale: 1.01 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-lg"
          >
            <img
              src={mascotBoard.url}
              alt={mascotBoard.alt}
              width={1280}
              height={853}
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </motion.div>
        </div>
      </ParallaxBlock>
    </section>
  );
}

function Studio() {
  return (
    <div>
      <section className="grid gap-10 px-5 pb-24 pt-36 md:grid-cols-12 md:px-10 md:pt-44">
        <div className="md:col-span-7">
          <Eyebrow>About / Bhavinash</Eyebrow>
          <SplitText
            as="h1"
            immediate
            delay={0.12}
            text={"Curious mind.\nBuilder at heart."}
            className="mt-5 font-display text-6xl leading-[.9] md:text-8xl"
          />
          <p className="mt-8 max-w-lg text-muted-foreground">
            Grade 11 student · Hyderabad, Telangana, India
          </p>
        </div>
        <div className="min-h-96 md:col-span-5">
          <DigitalId />
        </div>
      </section>
      <section className="px-5 py-24 md:px-10">
        <ScrubText
          className="max-w-5xl font-display text-4xl leading-tight md:text-6xl"
          text="I’m Bhavinash — a student actively exploring technology, design and product development. I want to become an AI Engineer and build meaningful technology products."
        />
      </section>
      <Process />
      <MascotShowcase />
      <section className="px-5 py-24 md:px-10">
        <Eyebrow>Learning & participation</Eyebrow>
        <SplitText text="Always learning." className="mt-5 font-display text-6xl md:text-8xl" />
        <ul className="mt-12 grid gap-0 border-t border-border md:grid-cols-2">
          {[
            "Claude 101",
            "KIT Skill Hub — Hyderabad course",
            "Canva AI Essentials",
            "lablab.ai — hackathon participation",
          ].map((t, i) => (
            <li key={t} className="border-b border-border py-6 text-lg">
              <RevealBlock delay={i * 0.05}>{t}</RevealBlock>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted-foreground">
          I’ve participated in 3–4 hackathons through lablab.ai.
        </p>
      </section>
      <Contact />
    </div>
  );
}

function Process() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  if (reduce)
    return (
      <section className="px-5 py-16 md:px-10" data-testid="static-process">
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
      className="relative px-5 md:px-10"
      style={{ height: `${steps.length * 90}vh` }}
      data-testid="process"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center">
        <Eyebrow>What I explore</Eyebrow>
        <div className="relative mt-8 h-[60vh]">
          {steps.map((s, i) => (
            <Card key={s.n} i={i} s={s} p={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
function Card({ i, s, p }: { i: number; s: (typeof steps)[number]; p: MotionValue<number> }) {
  const start = i / steps.length,
    end = (i + 1) / steps.length;
  const last = i === steps.length - 1;
  const inR = [Math.max(0, start - 0.2), Math.max(0.001, start)];
  const outR = last ? [0.998, 1] : [end, Math.min(1, end + 0.25)];
  const y = useTransform(p, inR, i === 0 ? ["0%", "0%"] : ["110%", "0%"]);
  const scale = useTransform(p, outR, last ? [1, 1] : [1, 0.88]);
  const dim = useTransform(p, outR, last ? [1, 1] : [1, 0.35]);
  return (
    <motion.div
      style={{ y, scale, opacity: dim, top: `${i * 18}px` }}
      className="absolute inset-x-0 flex h-full origin-top flex-col justify-between border border-border bg-card p-6 md:p-12"
    >
      <div className="flex justify-between font-mono text-xs text-muted-foreground">
        <span>{s.n} / 04</span>
        <span>Interests</span>
      </div>
      <div className="grid gap-6 md:grid-cols-2 md:items-end">
        <h3 className="font-display text-5xl leading-none md:text-8xl">{s.t}</h3>
        <p className="max-w-md text-lg text-muted-foreground">{s.d}</p>
      </div>
    </motion.div>
  );
}

function Contact() {
  return (
    <section id="contact" className="dark-section scroll-mt-24 px-5 py-32 md:px-10">
      <AnimatedRule className="mb-8" />
      <Eyebrow>Let’s talk</Eyebrow>
      <SplitText
        text={"Ideas start\nwith a conversation."}
        className="mt-6 font-display text-5xl leading-tight md:text-8xl"
      />
      <p className="mt-8 max-w-lg text-muted-foreground">
        Technology, design, games — or something worth exploring together.
      </p>
      <Magnetic>
        <a
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          data-cursor="Talk"
          className="group mt-12 inline-flex items-center gap-6 border-b border-primary pb-4 text-xl"
        >
          Connect on LinkedIn{" "}
          <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
            ↗
          </span>
        </a>
      </Magnetic>
    </section>
  );
}
