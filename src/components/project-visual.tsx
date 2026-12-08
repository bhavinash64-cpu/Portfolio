import { motion, useReducedMotion } from "framer-motion";
import type { PointerEvent } from "react";
import { easeOut } from "./motion";
import type { Project } from "@/lib/content";

export function ProjectVisual({
  project,
  className = "",
  immediate = false,
}: {
  project: Project;
  className?: string;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  const media = project.thumbnail ?? project.screenshot;
  const labelKind = project.screenshot
    ? "website screenshot"
    : project.thumbnail
      ? "project thumbnail"
      : "title artwork";

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={onPointerMove}
      className={`${
        media ? "bg-card text-foreground" : `project-art art-${project.visual}`
      } spotlight-surface relative aspect-video overflow-hidden rounded-lg border border-border/80 transition-all duration-300 group-hover:border-primary/45 group-hover:shadow-[0_24px_60px_-18px_oklch(0.5327_0.2414_264.89/0.24)] ${className}`}
      aria-label={`${project.title} ${labelKind}`}
      data-testid="project-visual"
    >
      {media ? (
        <motion.div
          className="relative h-full w-full"
          initial={reduced || immediate ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: reduced || immediate ? 0 : 0.45, ease: easeOut }}
        >
          <img
            src={media.url}
            alt={media.alt}
            width={1280}
            height={720}
            loading={immediate ? "eager" : "lazy"}
            decoding={immediate ? "sync" : "async"}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/25 bg-foreground/80 px-3 py-1 font-mono text-[10px] uppercase text-white backdrop-blur-sm">
              {project.discipline}
            </span>
            <span className="translate-y-1 rounded-full bg-primary px-2.5 py-1 font-mono text-[10px] uppercase text-primary-foreground opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
              View ↗
            </span>
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="relative flex h-full items-center justify-center"
          initial={{ opacity: reduced ? 1 : 0.6 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: reduced ? 0 : 0.45, ease: easeOut }}
        >
          <div className="art-grid absolute -inset-8" aria-hidden />
          <div className="art-echo pointer-events-none absolute font-display" aria-hidden>
            {project.mark}
          </div>
          <div className="art-symbol relative font-display transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            {project.mark}
          </div>
          <div className="absolute bottom-4 left-5 right-5 flex justify-between gap-4 font-mono text-[10px] uppercase">
            <span>{project.title}</span>
            <span>{project.discipline}</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
