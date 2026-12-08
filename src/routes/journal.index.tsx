import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Film,
  Layers,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  AnimatedRule,
  Eyebrow,
  RevealBlock,
  SplitText,
  SpotlightSurface,
  VelocityMarquee,
  easeOut,
} from "@/components/motion";
import { articles, curiosityStoryChapters, portfolioMeta, type StoryChapter } from "@/lib/content";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: portfolioMeta(
      "Journal",
      "Notes from a Curious Mind — Bhavinash’s personal journey, learning and creative interests.",
    ),
  }),
  component: Journal,
});

function Journal() {
  const reduce = useReducedMotion();
  const [section, setSection] = useState("All");
  const filtered = articles.filter((a) => section === "All" || a.section === section);

  return (
    <div className="pt-36 md:pt-40">
      <header className="mx-auto max-w-7xl border-b border-border px-5 pb-12 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[10px] uppercase text-muted-foreground">
          <span>BHAVINASH® / Journal & Personal Story</span>
          <span>Hyderabad, India</span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>Journal / Personal Notes</Eyebrow>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl xl:text-9xl">
              <SplitText as="span" immediate delay={0.05} text="Notes from a" className="block" />
              <motion.span
                initial={{ y: reduce ? 0 : 18, opacity: reduce ? 1 : 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: reduce ? 0 : 0.55,
                  delay: reduce ? 0 : 0.16,
                  ease: easeOut,
                }}
                className="block italic text-primary"
              >
                Curious Mind.
              </motion.span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <RevealBlock delay={0.14}>
              <p className="text-base leading-relaxed text-muted-foreground">
                Thoughts, experiments and small moments that continue shaping the way I learn and
                build.
              </p>
            </RevealBlock>
          </div>
        </div>
      </header>

      <VelocityMarquee base={1.5} className="border-b border-border py-4">
        {curiosityStoryChapters.map((c) => (
          <span key={c.number} className="px-8 font-mono text-xs uppercase tracking-wider">
            Chapter {c.number} · {c.title}
          </span>
        ))}
      </VelocityMarquee>

      <WhereCuriosityBegan />

      <section data-rail-label="Index" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Notes & essays</Eyebrow>
            <SplitText text="Index" className="mt-3 font-display text-6xl" />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by section">
            {["All", "Profile", "Learning", "Interests"].map((s) => {
              const active = section === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSection(s)}
                  aria-pressed={active}
                  className={`relative rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-150 active:scale-95 ${
                    active
                      ? "border-foreground bg-foreground text-background shadow-xs"
                      : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatedRule className="mt-8" />

        <ol className="divide-y divide-border" data-testid="journal-archive">
          {filtered.map((a, i) => (
            <motion.li
              key={a.slug}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0 : 0.35,
                delay: reduce ? 0 : i * 0.04,
                ease: easeOut,
              }}
            >
              <SpotlightSurface className="rounded-2xl">
                <Link
                  to="/journal/$slug"
                  params={{ slug: a.slug }}
                  className="group grid gap-4 px-3 py-8 transition-transform duration-300 hover:translate-x-1 md:grid-cols-[10rem_1fr_auto] md:items-center"
                >
                  <div>
                    <Eyebrow>{a.section}</Eyebrow>
                    <p className="mt-1 font-mono text-[10px] uppercase text-muted-foreground">
                      {a.readTime}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-3xl transition-colors group-hover:text-primary md:text-5xl">
                      {a.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm text-muted-foreground">{a.dek}</p>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-200 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </SpotlightSurface>
            </motion.li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function WhereCuriosityBegan() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.78", "end 0.5"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ratios = new Map<number, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idxStr = entry.target.getAttribute("data-chapter-index");
          if (!idxStr) continue;
          const idx = Number(idxStr);
          if (entry.isIntersecting) {
            ratios.set(idx, entry.intersectionRatio);
          } else {
            ratios.delete(idx);
          }
        }

        let bestIdx: number | null = null;
        let bestRatio = -1;
        for (const [idx, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        }
        if (bestIdx !== null) {
          setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
        }
      },
      { rootMargin: "-30% 0px -35% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToChapter = (idx: number) => {
    const clamped = Math.max(0, Math.min(curiosityStoryChapters.length - 1, idx));
    setActiveIndex(clamped);
    chapterRefs.current[clamped]?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
  };

  const activeChapter = curiosityStoryChapters[activeIndex] ?? curiosityStoryChapters[0]!;

  return (
    <section
      ref={sectionRef}
      data-rail-label="Story"
      className="border-b border-border bg-card/40 px-5 py-20 md:px-10 md:py-28"
      data-testid="featured-story"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-start">
        {/* Sticky left editorial anchor & abstract chapter motif */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow className="text-primary">Featured Story</Eyebrow>
          <h2 className="mt-3 font-display text-5xl leading-[0.95] md:text-6xl">
            Where Curiosity <span className="italic text-primary">Began.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            A five-chapter journey from Grade 1 curiosity to building with software, design, and
            artificial intelligence.
          </p>

          <SpotlightSurface className="mt-8 rounded-2xl">
            <div className="overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-sm">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>Chapter {activeChapter.number} / 05</span>
                <span className="text-primary">{activeChapter.title}</span>
              </div>

              <div className="my-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.number}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: reduce ? 0 : 0.25, ease: easeOut }}
                  >
                    <ChapterArtwork motif={activeChapter.motif} number={activeChapter.number} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-1.5">
                {curiosityStoryChapters.map((ch, idx) => (
                  <button
                    key={ch.number}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-label={`Jump to Chapter ${ch.number}: ${ch.title}`}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      idx === activeIndex ? "bg-primary" : "bg-border hover:bg-primary/45"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => jumpToChapter(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <span className="font-mono text-[10px] uppercase text-muted-foreground">
                  {activeChapter.era}
                </span>
                <button
                  type="button"
                  onClick={() => jumpToChapter(activeIndex + 1)}
                  disabled={activeIndex === curiosityStoryChapters.length - 1}
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </SpotlightSurface>
        </div>

        {/* Right vertical scrolling chapters with connected timeline */}
        <div className="relative pl-8 md:pl-12 lg:col-span-7">
          <div aria-hidden className="absolute bottom-4 left-2.5 top-4 w-px bg-border">
            <motion.div
              className="h-full w-full origin-top bg-primary"
              style={{ scaleY: lineScale }}
            />
          </div>

          <div className="space-y-12">
            {curiosityStoryChapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <RevealBlock key={chapter.number} delay={idx * 0.03}>
                  <div
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    data-chapter-index={idx}
                    className={`relative border-t pt-8 transition-all duration-300 ${
                      isActive
                        ? "border-primary opacity-100"
                        : "border-border opacity-70 hover:opacity-100"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute -left-[31px] top-9 h-3.5 w-3.5 rounded-full border-2 border-background transition-all duration-300 md:-left-[47px] ${
                        isActive
                          ? "scale-125 bg-primary shadow-[0_0_12px_var(--primary)]"
                          : idx < activeIndex
                            ? "bg-primary/65"
                            : "bg-border"
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-widest text-primary">
                        Chapter {chapter.number}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {chapter.era}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
                      {chapter.title}
                    </h3>

                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                      {chapter.narrative}
                    </p>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ChapterArtwork({ motif, number }: { motif: StoryChapter["motif"]; number: string }) {
  if (motif === "spark") {
    return (
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl border border-primary/20 bg-[color-mix(in_oklab,var(--primary)_7%,var(--card))]">
        <div className="animate-spin-slow absolute h-28 w-28 rounded-full border border-dashed border-primary/40" />
        <div className="animate-spin-reverse-slow absolute h-16 w-16 rounded-full border border-primary/55" />
        <Sparkles className="animate-float-y relative h-7 w-7 text-primary" />
        <span className="absolute bottom-3 right-4 font-mono text-[10px] uppercase text-muted-foreground">
          {number} · Curiosity
        </span>
      </div>
    );
  }
  if (motif === "experiments") {
    return (
      <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-xl border border-foreground bg-foreground p-5 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase text-primary">Grade 1 & 2</span>
          <Code2 className="animate-float-y h-4 w-4 text-primary" />
        </div>
        <div className="space-y-1.5 font-mono text-xs text-white/80">
          <p>&gt; first_line_of_code()</p>
          <p className="text-primary">&gt; photoshop_layers.open()</p>
        </div>
        <span className="font-mono text-[10px] uppercase text-white/55">Code + Visuals</span>
      </div>
    );
  }
  if (motif === "creative") {
    return (
      <div className="relative flex h-40 items-center justify-between overflow-hidden rounded-xl border border-border bg-[color-mix(in_oklab,var(--sand)_24%,var(--card))] p-6">
        <div>
          <p className="font-mono text-[10px] uppercase text-muted-foreground">Grade 10</p>
          <p className="mt-2 font-display text-4xl italic">Figma &amp; Film</p>
        </div>
        <div className="flex flex-col items-end gap-2 text-primary">
          <Layers className="animate-float-y h-6 w-6" />
          <Film className="animate-float-y-reverse h-5 w-5 text-foreground/70" />
        </div>
      </div>
    );
  }
  if (motif === "ai") {
    return (
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl border border-primary/30 bg-primary/10">
        <div className="grid grid-cols-3 gap-4">
          <span className="h-2.5 w-2.5 rounded-full bg-primary/40 animate-pulse-ring" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/40 animate-pulse-ring" />
        </div>
        <Cpu className="animate-float-y mx-4 h-9 w-9 text-primary" />
        <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase text-primary">
          Post-Grade 10 · Artificial Intelligence
        </span>
      </div>
    );
  }
  return (
    <div className="relative flex h-40 flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase text-muted-foreground">
        <span>Present</span>
        <span className="text-primary">IIT / JEE + Projects</span>
      </div>
      <p className="font-display text-4xl leading-none">
        Still <span className="italic text-primary">building.</span>
      </p>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div className="h-full w-3/4 rounded-full bg-primary" />
      </div>
    </div>
  );
}
