import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  type MotionValue,
} from "framer-motion";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

export const ease = [0.76, 0, 0.24, 1] as const;
export const easeOut = [0.16, 1, 0.3, 1] as const;

/** Spring-driven depth with a stationary pointer target; touch/reduced motion stay still. */
export function usePointerDepth(strength = 6) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 190, damping: 24 });
  const y = useSpring(0, { stiffness: 190, damping: 24 });
  const rotateX = useTransform(y, (v) => -v * strength);
  const rotateY = useTransform(x, (v) => v * strength);
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    y.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { x, y, rotateX, rotateY, onPointerMove, onPointerLeave };
}

/** Zero-rerender pointer spotlight tracker using CSS custom properties. */
export function SpotlightSurface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return (
    <div onPointerMove={onPointerMove} className={cn("spotlight-surface", className)}>
      {children}
    </div>
  );
}

/** GPU-composited reveal block (transform + opacity only for 60-120fps scroll). */
export function RevealBlock({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div className={className} data-testid="masked-reveal">
        {children}
      </div>
    );
  }
  return (
    <div className={className} data-testid="masked-reveal">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.46, delay, ease: easeOut }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Modest scroll depth for editorial blocks, never applied to readable body text. */
export function ParallaxBlock({
  children,
  className,
  strength = 20,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [strength, -strength]);
  return (
    <div ref={ref} className={className}>
      <motion.div data-testid="editorial-parallax" style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}

export function AnimatedRule({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      data-testid="animated-rule"
      className={cn("h-px origin-left bg-border", className)}
      initial={{ scaleX: reduce ? 1 : 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduce ? 0 : 0.55, ease }}
    />
  );
}

/** Lightweight masked line-by-line, word-staggered type reveal (GPU transform + opacity). */
export function SplitText({
  text = "",
  className,
  delay = 0,
  as = "h2",
  immediate = false,
}: {
  text?: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  const reduce = useReducedMotion();
  const show = immediate || inView || reduce;
  const Tag = motion[as];
  const safeText = text ?? "";
  let wordIndex = 0;

  return (
    <Tag ref={ref as never} className={className} aria-label={safeText}>
      {safeText.split("\n").map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.08em]" aria-hidden>
          {line.split(" ").map((word, wi) => {
            const d = delay + wordIndex++ * 0.032;
            return (
              <motion.span
                key={`${li}-${wi}`}
                className="mr-[0.26em] inline-block origin-bottom-left"
                initial={{ y: reduce ? "0%" : "100%", opacity: reduce ? 1 : 0 }}
                animate={show ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.52, ease: easeOut, delay: reduce ? 0 : d }}
              >
                {word}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/** Clip-path wipe reveal with subtle inner de-zoom. */
export function RevealImage({
  src,
  alt,
  className,
  imgClassName,
  direction = "up",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
  direction?: "up" | "left";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const hidden = direction === "up" ? "inset(100% 0% 0% 0%)" : "inset(0% 100% 0% 0%)";
  return (
    <motion.div
      ref={ref}
      data-testid="reveal-image"
      className={cn("relative overflow-hidden", className)}
      initial={{ clipPath: reduce ? "inset(0% 0% 0% 0%)" : hidden }}
      animate={{ clipPath: inView || reduce ? "inset(0% 0% 0% 0%)" : hidden }}
      transition={{ duration: reduce ? 0 : 0.7, ease }}
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: reduce ? 1 : 1.08 }}
        animate={{ scale: reduce ? 1 : inView ? 1 : 1.08 }}
        transition={{ duration: reduce ? 0 : 0.85, ease: easeOut }}
        className={cn("absolute inset-0 h-full w-full object-cover", imgClassName)}
        loading="lazy"
        decoding="async"
      />
    </motion.div>
  );
}

/** Words light up as the paragraph is scrubbed through the viewport. */
export function ScrubText({ text = "", className }: { text?: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.42"] });
  const words = (text ?? "").split(" ").filter(Boolean);
  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  p,
  range,
}: {
  children: string;
  p: MotionValue<number>;
  range: [number, number];
}) {
  const reduce = useReducedMotion();
  const opacity = useTransform(p, range, reduce ? [1, 1] : [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

/** Marquee whose speed and direction follow scroll velocity. */
export function VelocityMarquee({
  children,
  base = 3,
  className,
}: {
  children: ReactNode;
  base?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "100px" });
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const dir = useRef(1);
  useAnimationFrame((_, delta) => {
    if (reduce || !visible || document.hidden) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    let next =
      x.get() - dir.current * base * (Math.min(delta, 40) / 1000) * (1 + Math.min(Math.abs(f), 4));
    if (next < -50) next += 50;
    if (next > 0) next -= 50;
    x.set(next);
  });
  const xp = useTransform(x, (v) => `${v}%`);
  return (
    <div ref={ref} className={cn("motion-marquee overflow-hidden whitespace-nowrap", className)}>
      <motion.div className="flex w-max" style={{ x: reduce ? 0 : xp }}>
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Element that leans smoothly toward the pointer with tactile tap feedback. */
export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 240, damping: 18 });
  const y = useSpring(0, { stiffness: 240, damping: 18 });
  return (
    <div
      ref={ref}
      className={cn("inline-block", className)}
      data-testid="magnetic"
      onPointerMove={(e) => {
        if (
          !ref.current ||
          e.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div style={{ x, y }} whileTap={{ scale: 0.97 }}>
        {children}
      </motion.div>
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
