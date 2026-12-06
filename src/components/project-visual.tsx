import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ease, usePointerDepth } from "./motion";
import type { Project } from "@/lib/content";

export function ProjectVisual({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref, { once: true, amount: 0.08 });
  const depth = usePointerDepth(5);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const gridY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-20, 20]);
  const symbolY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [16, -16]);
  const symbolX = useTransform(depth.x, (v) => v * 18);
  const sheenX = useTransform(depth.x, [-1, 1], ["-35%", "135%"]);
  const sheenY = useTransform(depth.y, [-1, 1], ["-35%", "135%"]);
  const media = project.thumbnail ?? project.screenshot;
  const labelKind = project.screenshot
    ? "website screenshot"
    : project.thumbnail
      ? "project thumbnail"
      : "title artwork";

  return (
    <div
      ref={ref}
      className={`project-art art-${project.visual} project-depth relative aspect-video overflow-hidden rounded-lg border border-border/80 transition-all duration-500 group-hover:border-primary/45 group-hover:shadow-[0_24px_60px_-15px_oklch(0.5327_0.2414_264.89/0.24)] ${className}`}
      aria-label={`${project.title} ${labelKind}`}
      onPointerMove={depth.onPointerMove}
      onPointerLeave={depth.onPointerLeave}
      data-testid="project-visual"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: reduced ? "inset(0%)" : "inset(0 100% 0 0)" }}
        animate={{ clipPath: visible || reduced ? "inset(0%)" : "inset(0 100% 0 0)" }}
        transition={{ duration: reduced ? 0 : 0.65, ease }}
      >
        {media ? (
          <motion.div
            className="relative h-full w-full"
            style={{ rotateX: depth.rotateX, rotateY: depth.rotateY }}
          >
            <motion.img
              src={media.url}
              alt={media.alt}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              initial={{ scale: reduced ? 1 : 1.07 }}
              animate={{ scale: visible ? 1 : 1.07 }}
              transition={{ duration: reduced ? 0 : 0.85, ease }}
            />
            {!reduced && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -inset-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  x: sheenX,
                  y: sheenY,
                  background:
                    "radial-gradient(circle at center, rgba(255,255,255,0.28), transparent 55%)",
                }}
              />
            )}
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
              <span className="rounded-full border border-white/25 bg-foreground/75 px-3 py-1 font-mono text-[10px] uppercase text-white backdrop-blur-md">
                {project.discipline}
              </span>
              <span className="translate-y-1 rounded-full bg-primary px-2.5 py-1 font-mono text-[10px] uppercase text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                View ↗
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="relative flex h-full items-center justify-center"
            style={{ rotateX: depth.rotateX, rotateY: depth.rotateY }}
          >
            <motion.div className="art-grid absolute -inset-8" style={{ y: gridY }} aria-hidden />
            <motion.div
              className="art-echo pointer-events-none absolute font-display"
              style={{ y: gridY }}
              aria-hidden
            >
              {project.mark}
            </motion.div>
            <motion.div
              className="art-symbol relative font-display"
              style={{ x: symbolX, y: symbolY }}
              whileHover={reduced ? {} : { rotate: -6, scale: 1.08 }}
              transition={{ duration: 0.45 }}
            >
              {project.mark}
            </motion.div>
            <div className="absolute bottom-4 left-5 right-5 flex justify-between gap-4 font-mono text-[10px] uppercase">
              <span>{project.title}</span>
              <span>{project.discipline}</span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
