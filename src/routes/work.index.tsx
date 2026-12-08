import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ExternalLink, Github, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Eyebrow,
  RevealBlock,
  SplitText,
  SpotlightSurface,
  ease,
  easeOut,
} from "@/components/motion";
import { ProjectVisual } from "@/components/project-visual";
import { portfolioMeta, projects, type Project } from "@/lib/content";

const categories = [
  { key: "Software", label: "SOFTWARE", targetId: "software" },
  { key: "Games", label: "GAMES", targetId: "games" },
  { key: "Figma", label: "CREATIVE EXPERIMENTS", targetId: "creative-experiments" },
] as const;

type CategoryKey = (typeof categories)[number]["key"];

export const Route = createFileRoute("/work/")({
  validateSearch: (s: Record<string, unknown>): { filter?: string } =>
    typeof s["filter"] === "string" && categories.some((c) => c.key === s["filter"])
      ? { filter: s["filter"] }
      : {},
  head: () => ({
    meta: portfolioMeta(
      "Work",
      "Selected work, made with curiosity — software, games and creative explorations by Bhavinash.",
    ),
  }),
  component: Work,
});

function Work() {
  const reduce = useReducedMotion();
  const initialFilter = Route.useSearch().filter as CategoryKey | undefined;
  const [activeCategory, setActiveCategory] = useState<CategoryKey>(initialFilter ?? "Software");
  const [activeChapter, setActiveChapter] = useState<{ num: string; title: string }>({
    num: "01",
    title: projects[0]!.title,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const sectionRefs = useRef<Record<CategoryKey, HTMLElement | null>>({
    Software: null,
    Games: null,
    Figma: null,
  });
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  const softwareProjects = projects.filter((p) => p.discipline === "Software");
  const gamesProjects = projects.filter((p) => p.discipline === "Games");
  const creativeProjects = projects.filter((p) => p.discipline === "Figma");

  const scrollToSection = (key: CategoryKey) => {
    setActiveCategory(key);
    const el = sectionRefs.current[key];
    if (el) {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  const scrollToProject = (slug: string) => {
    setDrawerOpen(false);
    const el = chapterRefs.current[slug];
    if (el) {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
  };

  useEffect(() => {
    if (!initialFilter) return;
    const timer = window.setTimeout(() => {
      const el = sectionRefs.current[initialFilter];
      if (el) {
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
      setActiveCategory(initialFilter);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialFilter, reduce]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const slug = entry.target.getAttribute("data-slug");
          if (!slug) continue;
          if (entry.isIntersecting) {
            ratios.set(slug, entry.intersectionRatio);
          } else {
            ratios.delete(slug);
          }
        }

        let bestSlug: string | null = null;
        let bestRatio = -1;
        for (const [slug, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestSlug = slug;
          }
        }

        if (bestSlug) {
          const idx = projects.findIndex((p) => p.slug === bestSlug);
          const proj = projects[idx];
          if (proj) {
            const num = String(idx + 1).padStart(2, "0");
            setActiveChapter((prev) =>
              prev.num === num && prev.title === proj.title ? prev : { num, title: proj.title },
            );
            setActiveCategory((prev) => (prev === proj.discipline ? prev : proj.discipline));
          }
        }
      },
      { rootMargin: "-25% 0px -35% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    for (const p of projects) {
      const el = chapterRefs.current[p.slug];
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="pt-36 md:pt-40">
      {/* Interactive quick-jump editorial chapter control on wide screens */}
      <div className="fixed bottom-6 left-6 z-30 hidden xl:block">
        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: reduce ? 0 : 0.2, ease: easeOut }}
              className="mb-3 max-h-[60vh] w-72 overflow-y-auto rounded-2xl border border-border bg-background/95 p-3 shadow-xl backdrop-blur-md"
            >
              <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Jump to project
              </p>
              <ul className="space-y-1">
                {projects.map((proj, idx) => {
                  const num = String(idx + 1).padStart(2, "0");
                  const active = activeChapter.num === num;
                  return (
                    <li key={proj.slug}>
                      <button
                        type="button"
                        onClick={() => scrollToProject(proj.slug)}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                          active
                            ? "bg-primary/10 font-medium text-primary"
                            : "text-foreground/80 hover:bg-card hover:text-foreground"
                        }`}
                      >
                        <span className="truncate">
                          <span className="mr-2 font-mono text-[10px] text-primary">{num}</span>
                          {proj.title}
                        </span>
                        <span className="font-mono text-[9px] uppercase text-muted-foreground">
                          {proj.discipline === "Figma" ? "Design" : proj.discipline}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-expanded={drawerOpen}
          className="group flex items-center gap-3 rounded-full border border-border/80 bg-background/90 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground/85 shadow-sm backdrop-blur-md transition-all hover:border-primary/60 hover:text-primary active:scale-[0.98]"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse-ring" />
          <span className="text-primary">{activeChapter.num}</span>
          <span className="text-muted-foreground">
            / {String(projects.length).padStart(2, "0")}
          </span>
          <span className="h-3 w-px bg-border" />
          <span className="max-w-[140px] truncate">{activeChapter.title}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${
              drawerOpen ? "rotate-180 text-primary" : ""
            }`}
          />
        </button>
      </div>

      {/* Editorial Opening */}
      <header className="mx-auto max-w-7xl px-5 pb-14 md:px-10 md:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          <span>BHAVINASH® / WORK ARCHIVE</span>
          <span>
            {String(projects.length).padStart(2, "0")} PROJECTS /{" "}
            {String(softwareProjects.length).padStart(2, "0")} SOFTWARE /{" "}
            {String(gamesProjects.length).padStart(2, "0")} GAMES /{" "}
            {String(creativeProjects.length).padStart(2, "0")} CREATIVE EXPLORATIONS
          </span>
        </div>

        <h1 className="mt-10 max-w-5xl font-display text-6xl leading-[0.92] tracking-tight md:text-8xl xl:text-[6.2rem]">
          <SplitText
            as="span"
            immediate
            delay={0.05}
            text="Selected work, made with"
            className="inline"
          />{" "}
          <motion.span
            initial={{ y: reduce ? 0 : 18, opacity: reduce ? 1 : 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.18, ease: easeOut }}
            className="inline-block italic text-primary"
          >
            curiosity.
          </motion.span>
        </h1>

        <RevealBlock delay={0.14}>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            A collection of software, games and creative explorations built through experimentation,
            problem-solving and a constant desire to create.
          </p>
        </RevealBlock>

        {/* Understated text-based category anchors */}
        <nav
          aria-label="Work categories"
          className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 font-mono text-xs uppercase tracking-[0.2em]"
        >
          {categories.map((cat, idx) => {
            const isActive = activeCategory === cat.key;
            return (
              <div key={cat.key} className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => scrollToSection(cat.key)}
                  className={`relative py-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? "font-medium text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{cat.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="work-category-underline"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-primary"
                      transition={{ duration: reduce ? 0 : 0.28, ease }}
                    />
                  )}
                </button>
                {idx < categories.length - 1 && (
                  <span aria-hidden className="text-border">
                    /
                  </span>
                )}
              </div>
            );
          })}
        </nav>
      </header>

      {/* 01 — SOFTWARE SECTION */}
      <section
        id="software"
        data-rail-label="Software"
        ref={(el) => {
          sectionRefs.current.Software = el;
        }}
        className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-24 md:px-10 md:pb-32"
      >
        <div className="mb-14 border-t border-border pt-8">
          <Eyebrow className="text-primary">01 — Software Products &amp; Systems</Eyebrow>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground md:text-base">
            Applications, developer workspaces, and AI-powered tools built around practical ideas.
          </p>
        </div>

        <div className="divide-y divide-border">
          {softwareProjects.map((project, idx) => {
            const globalNum = String(
              projects.findIndex((p) => p.slug === project.slug) + 1,
            ).padStart(2, "0");
            return (
              <EditorialProjectChapter
                key={project.slug}
                project={project}
                number={globalNum}
                reversed={idx % 2 === 1}
                compact={!project.thumbnail}
                setRef={(el) => {
                  chapterRefs.current[project.slug] = el;
                }}
              />
            );
          })}
        </div>
      </section>

      {/* 02 — GAMES SECTION (Distinctive Dark Cinematic Band) */}
      <section
        id="games"
        data-rail-label="Games"
        ref={(el) => {
          sectionRefs.current.Games = el;
        }}
        className="dark-section scroll-mt-20 px-5 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 border-t border-white/15 pt-8">
            <Eyebrow className="text-primary">02 — Games &amp; Interactive Worlds</Eyebrow>
            <h2 className="mt-4 font-display text-5xl leading-[0.95] text-white md:text-7xl">
              Play, spatial mechanics &amp; <span className="italic text-primary">worlds.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm text-white/70 md:text-base">
              Puzzle systems, 3D prototypes, and atmospheric game concepts exploring player
              interaction.
            </p>
          </div>

          <div className="divide-y divide-white/15">
            {gamesProjects.map((project, idx) => {
              const globalNum = String(
                projects.findIndex((p) => p.slug === project.slug) + 1,
              ).padStart(2, "0");
              return (
                <EditorialProjectChapter
                  key={project.slug}
                  project={project}
                  number={globalNum}
                  reversed={idx % 2 === 1}
                  compact={!project.thumbnail && idx > 1}
                  dark
                  setRef={(el) => {
                    chapterRefs.current[project.slug] = el;
                  }}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 — CREATIVE EXPERIMENTS SECTION (Editorial Design Gallery) */}
      <section
        id="creative-experiments"
        data-rail-label="Creative"
        ref={(el) => {
          sectionRefs.current.Figma = el;
        }}
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-10 md:py-32"
      >
        <div className="mb-16 border-t border-border pt-8">
          <Eyebrow className="text-primary">03 — Figma / Creative Experiments</Eyebrow>
          <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-7xl">
            Editorial design <span className="italic text-primary">explorations.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground md:text-base">
            Personal UI/UX studies exploring visual storytelling, typography, and interactive
            translation from Figma into code. Not official franchise products.
          </p>
        </div>

        <div className="divide-y divide-border">
          {creativeProjects.map((project, idx) => {
            const globalNum = String(
              projects.findIndex((p) => p.slug === project.slug) + 1,
            ).padStart(2, "0");
            return (
              <EditorialProjectChapter
                key={project.slug}
                project={project}
                number={globalNum}
                reversed={idx % 2 === 1}
                compact={!project.thumbnail}
                isGallery
                setRef={(el) => {
                  chapterRefs.current[project.slug] = el;
                }}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}

function EditorialProjectChapter({
  project: p,
  number,
  reversed,
  compact = false,
  dark = false,
  isGallery = false,
  setRef,
}: {
  project: Project;
  number: string;
  reversed: boolean;
  compact?: boolean;
  dark?: boolean;
  isGallery?: boolean;
  setRef: (el: HTMLElement | null) => void;
}) {
  const mutedText = dark ? "text-white/70" : "text-muted-foreground";
  const dividerBorder = dark ? "border-white/15" : "border-border";

  return (
    <article
      ref={setRef}
      data-slug={p.slug}
      className="group relative py-14 transition-colors duration-300 md:py-20"
    >
      <SpotlightSurface className="rounded-3xl p-2 transition-colors duration-300 md:p-4">
        {/* Full-composition clickable semantic overlay */}
        <Link
          to="/work/$slug"
          params={{ slug: p.slug }}
          aria-label={`Explore ${p.title} case study`}
          data-cursor="Explore"
          className="absolute inset-0 z-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        />

        <div
          className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${compact ? "py-2" : ""}`}
        >
          {/* Text Narrative Column */}
          <div
            className={`pointer-events-none relative lg:col-span-5 ${
              reversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <RevealBlock immediate={number === "01"}>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
                <span className="font-semibold text-primary">{number}</span>
                <span className={mutedText}>/</span>
                <span className={mutedText}>
                  {p.discipline === "Figma" ? "CREATIVE EXPERIMENT" : p.discipline}
                </span>
              </div>
            </RevealBlock>

            <h3
              className={`mt-4 font-display leading-[0.95] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-primary ${
                compact ? "text-4xl md:text-5xl" : "text-5xl md:text-6xl"
              }`}
            >
              {p.title}
            </h3>

            <RevealBlock immediate={number === "01"} delay={0.05}>
              <p className={`mt-4 max-w-lg text-base leading-relaxed ${mutedText}`}>{p.summary}</p>
            </RevealBlock>

            {isGallery && (
              <p className={`mt-2 font-mono text-[10px] uppercase tracking-wider ${mutedText}`}>
                Personal Figma exploration · Not an official franchise product
              </p>
            )}

            {/* Inline editorial Technology Stack & Status */}
            <div className={`mt-7 space-y-3 border-t pt-5 ${dividerBorder}`}>
              <div>
                <span className={`font-mono text-[10px] uppercase tracking-widest ${mutedText}`}>
                  Stack —{" "}
                </span>
                <span className="font-mono text-xs uppercase tracking-wide">
                  {p.tags.join(" · ")}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span
                  className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase ${mutedText}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-ring" />
                  {p.status}
                </span>

                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-primary transition-transform duration-200 group-hover:translate-x-1">
                  <span>Explore project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>

            {/* Independent External Actions (z-10 so they don't trigger case-study overlay) */}
            {(p.website || p.repository || p.prototypeRoute) && (
              <div className="pointer-events-auto relative z-10 mt-6 flex flex-wrap items-center gap-4">
                {p.website && (
                  <a
                    href={p.website}
                    target="_blank"
                    rel="noreferrer"
                    className={`link-draw inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-150 hover:text-primary active:scale-[0.98] ${
                      dark ? "text-white" : "text-foreground"
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-primary" />
                    <span>Live Website ↗</span>
                  </a>
                )}
                {p.repository && (
                  <a
                    href={p.repository}
                    target="_blank"
                    rel="noreferrer"
                    className={`link-draw inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-150 hover:text-primary active:scale-[0.98] ${
                      dark ? "text-white" : "text-foreground"
                    }`}
                  >
                    <Github className="h-3.5 w-3.5 text-primary" />
                    <span>GitHub ↗</span>
                  </a>
                )}
                {p.prototypeRoute && (
                  <Link
                    to={p.prototypeRoute}
                    className={`link-draw inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-150 hover:text-primary active:scale-[0.98] ${
                      dark ? "text-white" : "text-foreground"
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    <span>Interactive Prototype ↗</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Integrated Media Composition Column */}
          <div
            className={`pointer-events-none relative transition-transform duration-500 ease-out group-hover:-translate-y-1 lg:col-span-7 ${
              reversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <ProjectVisual
              project={p}
              immediate={number === "01" || number === "02"}
              className={
                compact
                  ? "mx-auto max-w-xl"
                  : "w-full shadow-[0_24px_65px_-28px_oklch(0.2238_0.0308_267.18/0.25)]"
              }
            />
          </div>
        </div>
      </SpotlightSurface>
    </article>
  );
}
