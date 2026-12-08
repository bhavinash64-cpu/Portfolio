import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { easeOut, usePointerDepth } from "./motion";
import portrait from "@/assets/bhavinash-portrait.jpg";

export function DigitalId() {
  const constraints = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const depth = usePointerDepth(10);
  const [dragged, setDragged] = useState(false);
  const sheenX = useTransform(depth.x, [-1, 1], ["-25%", "125%"]);
  const sheenY = useTransform(depth.y, [-1, 1], ["-25%", "125%"]);

  return (
    <div
      ref={constraints}
      className="id-perspective relative flex h-full w-full items-center justify-center"
      data-testid="id-stage"
      onPointerMove={depth.onPointerMove}
      onPointerLeave={depth.onPointerLeave}
    >
      <motion.div
        drag
        dragConstraints={constraints}
        dragElastic={0.14}
        dragMomentum={false}
        onDragStart={() => setDragged(true)}
        whileHover={reduced ? {} : { scale: 1.02 }}
        whileDrag={reduced ? {} : { scale: 1.05, rotate: -2 }}
        initial={{ y: reduced ? 0 : 48, rotate: reduced ? 0 : 6, opacity: reduced ? 1 : 0 }}
        animate={{ y: 0, rotate: reduced ? 0 : -4, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.72, delay: reduced ? 0 : 0.14, ease: easeOut }}
        className="relative w-[285px] max-w-[90%] cursor-grab touch-none active:cursor-grabbing"
        data-cursor="Drag"
        data-testid="digital-id"
      >
        <motion.div
          style={{ rotateX: depth.rotateX, rotateY: depth.rotateY }}
          className="digital-id group relative overflow-hidden border border-border/90 bg-background/95 p-5 text-foreground backdrop-blur-sm transition-colors duration-300 hover:border-primary/45"
          data-testid="id-depth"
        >
          {!reduced && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                x: sheenX,
                y: sheenY,
                background:
                  "radial-gradient(circle at center, oklch(0.5327 0.2414 264.89 / 0.14), transparent 60%)",
              }}
            />
          )}

          <div className="relative flex items-center justify-between border-b border-border pb-3 font-mono text-[10px] uppercase">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
              Personal identity
            </span>
            <span className="font-semibold text-primary">B® · 01</span>
          </div>

          <motion.div
            className="relative mx-auto my-4 aspect-square w-full max-w-[208px] overflow-hidden rounded-sm border border-border/70 bg-white shadow-inner"
            initial={{ clipPath: reduced ? "inset(0%)" : "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0%)" }}
            transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : 0.22, ease: easeOut }}
          >
            <motion.img
              src={portrait}
              alt="Bhavinash"
              draggable={false}
              loading="eager"
              decoding="async"
              width={200}
              height={200}
              initial={{ scale: reduced ? 1 : 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: reduced ? 0 : 0.9, delay: reduced ? 0 : 0.2, ease: easeOut }}
              className="h-full w-full select-none object-cover object-top"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-primary/70"
            />
            <span
              aria-hidden
              className="portrait-corner pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-primary"
            />
          </motion.div>

          <div className="relative flex items-end justify-between gap-2">
            <div>
              <p className="font-sans text-xl font-medium">BHAVINASH®</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Developer · Designer · Builder</p>
            </div>
            {!dragged && !reduced && (
              <span className="rounded-full border border-border bg-secondary/70 px-2 py-0.5 font-mono text-[9px] uppercase text-muted-foreground">
                Drag
              </span>
            )}
          </div>

          <div className="relative mt-4 flex items-end justify-between border-t border-border pt-3 font-mono text-[10px] uppercase leading-relaxed">
            <span>
              Grade 11 student
              <br />
              Hyderabad, India
            </span>
            <span className="text-primary">AI · UI · 3D</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
