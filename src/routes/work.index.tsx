import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { AnimatedRule, Eyebrow, Magnetic, SplitText, RevealBlock, ease, easeOut } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { ProjectVisual } from "@/components/project-visual";
import { projects, portfolioMeta } from "@/lib/content";

const filters = ["All", "Software", "Games", "Figma"] as const;

export const Route = createFileRoute("/work/")({
  validateSearch: (s: Record<string, unknown>): { filter?: string } =>
    typeof s["filter"] === "string" && filters.some((f) => f === s["filter"])
      ? { filter: s["filter"] }
      : {},
  head: () => ({
    meta: portfolioMeta(
      "Work",
      "Software products, game-development projects and personal Figma explorations by Bhavinash.",
    ),
  }),
  component: Work,
});

function Work() {
  const reduce = useReducedMotion();
  const filter = Route.useSearch().filter ?? "All";
  const [view, setView] = useState<"index" | "grid">("grid");
  const list = projects.filter((p) => filter === "All" || p.discipline === filter);
  const [hover, setHover] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 24 });
  const sy = useSpring(y, { stiffness: 220, damping: 24 });
  const preview = list.find((p) => p.slug === hover);

  return (
    <div className="px-5 pb-24 pt-36 md:px-10 md:pt-44">
      <Eyebrow>Personal projects / Creative explorations</Eyebrow>
      <SplitText
        as="h1"
        immediate
        delay={0.12}
        text={"Things I’m\nbuilding"}
        className="mt-4 font-display text-6xl leading-[.9] md:text-9xl"
      />
      <AnimatedRule className="mt-10" />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-b border-border pb-5">
        <div className="flex flex-wrap gap-6" role="group" aria-label="Filter projects">
          {filters.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.discipline === f).length;
            return (
              <Magnetic key={f} strength={0.15}>
                <Link
                  to="/work"
                  search={f === "All" ? {} : { filter: f }}
                  className={`relative inline-flex items-baseline gap-1.5 py-2 text-sm transition-colors ${filter === f ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <span>{f}</span>
                  <span className="font-mono text-[10px] opacity-70">{count}</span>
                  {filter === f && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-primary"
                      transition={{ duration: reduce ? 0 : 0.35, ease }}
                    />
                  )}
                </Link>
              </Magnetic>
            );
          })}
        </div>
        <div className="flex gap-2">
          {(["index", "grid"] as const).map((v) => (
            <Button
              key={v}
              variant="ghost"
              size="icon"
              aria-label={`${v} view`}
              title={`${v} view`}
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={view === v ? "text-primary" : "text-muted-foreground"}
            >
              {v === "grid" ? <LayoutGrid /> : <List />}
            </Button>
          ))}
        </div>
      </div>

      {view === "grid" ? (
        <div className="mt-12 grid gap-x-8 gap-y-20 md:grid-cols-2" data-testid="work-grid">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              whileHover={reduce ? {} : { y: -5 }}
              transition={{ duration: 0.28, ease: easeOut }}
              className={`min-w-0 ${i % 2 ? "md:mt-24" : ""}`}
            >
              <Link to="/work/$slug" params={{ slug: p.slug }} data-cursor="Open" className="group block">
                <RevealBlock delay={Math.min((i % 2) * 0.06, 0.12)}>
                  <ProjectVisual project={p} />
                </RevealBlock>
                <RevealBlock delay={Math.min((i % 2) * 0.08, 0.16)}>
                  <Eyebrow className="mt-5 block">{p.discipline}</Eyebrow>
                  <h2 className="mt-2 font-display text-4xl leading-tight transition-colors duration-300 group-hover:text-primary">
                    {p.title}
                  </h2>
                  <p className="mt-3 max-w-lg text-muted-foreground">{p.summary}</p>
                </RevealBlock>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <ul
          onPointerMove={(e) => {
            if (reduce || e.pointerType !== "mouse") return;
            x.set(e.clientX);
            y.set(e.clientY);
          }}
          onPointerLeave={() => setHover(null)}
          data-testid="work-index"
        >
          {list.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ clipPath: reduce ? "inset(0%)" : "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : i * 0.025, ease }}
              className="border-b border-border"
            >
              <Link
                to="/work/$slug"
                params={{ slug: p.slug }}
                onPointerEnter={(e) => {
                  if (!reduce && e.pointerType === "mouse") setHover(p.slug);
                }}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5 py-8 md:grid-cols-[3rem_minmax(0,1fr)_5rem]"
              >
                <span className="hidden font-mono text-xs text-primary md:block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-3xl leading-tight transition-transform duration-300 group-hover:translate-x-2 group-hover:text-primary md:text-6xl">
                  {p.title}
                </span>
                <Eyebrow>{p.discipline}</Eyebrow>
              </Link>
              <div className="mb-5 md:hidden">
                <ProjectVisual project={p} />
              </div>
            </motion.li>
          ))}
          <AnimatePresence>
            {preview && (
              <motion.div
                className="pointer-events-none fixed left-0 top-0 z-30 hidden w-96 rounded-lg shadow-2xl md:block"
                style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
                initial={{ clipPath: "inset(50% 50%)", scale: 0.92 }}
                animate={{ clipPath: "inset(0% 0%)", scale: 1 }}
                exit={{ clipPath: "inset(50% 50%)", scale: 0.92 }}
                transition={{ duration: 0.22, ease: easeOut }}
              >
                <ProjectVisual project={preview} />
              </motion.div>
            )}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
