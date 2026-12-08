import type { ReactNode } from "react";
import {
  Box,
  Braces,
  Check,
  Code2,
  Compass,
  Cpu,
  Database,
  Film,
  Gamepad2,
  Layers,
  Orbit,
  Palette,
  PenTool,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wand2,
  Workflow,
  Zap,
} from "lucide-react";

/**
 * Crisp geometric SVG brand & craft emblems paired with tactile glass/cream keycaps.
 * Pure inline SVGs guarantee 0 network latency and sharp retina rendering.
 */
export function TechEmblem({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  switch (name) {
    case "React":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M9 15.5V8.5L16.5 18.2M15 8.5V12.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7.5 11.2H11.8M9.65 11.2V16.8M16.5 11.7C15.9 11.2 15 11 14.3 11.3C13.4 11.7 13.4 13 14.5 13.5L15.6 14C16.7 14.5 16.7 16.1 15.6 16.6C14.8 17 13.8 16.8 13.2 16.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <path
            d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.3 12.4 9.9C13.4 10.9 14.5 12 17 12C19.7 12 21.3 10.7 22 8C21 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.7 16.6 8.1C15.6 7.1 14.5 6 12 6ZM7 12C4.3 12 2.7 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.3 7.4 15.9C8.4 16.9 9.5 18 12 18C14.7 18 16.3 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.7 11.6 14.1C10.6 13.1 9.5 12 7 12Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Framer Motion":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <path
            d="M5 4H19L12 11H19L12 18V21L5 14V11H12L5 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <path
            d="M9 3.5H12V9H9C7.5 9 6.2 7.8 6.2 6.25C6.2 4.7 7.5 3.5 9 3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12 3.5H15C16.5 3.5 17.8 4.7 17.8 6.25C17.8 7.8 16.5 9 15 9H12V3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M9 9H12V14.5H9C7.5 14.5 6.2 13.3 6.2 11.75C6.2 10.2 7.5 9 9 9Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="14.9" cy="11.75" r="2.75" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M9 14.5H12V17.5C12 19.1 10.6 20.5 9 20.5C7.4 20.5 6.2 19.1 6.2 17.5C6.2 15.9 7.5 14.5 9 14.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <path
            d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.5V16.5M8.5 9.8L15.5 14.2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <path
            d="M13 3L5.5 13.5H12L11 21L18.5 10.5H12L13 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "JavaScript":
      return <Braces className={className} />;
    case "HTML / CSS":
      return <Code2 className={className} />;
    case "GSAP":
    case "Fastify":
      return <Zap className={className} />;
    case "Lenis":
    case "OpenRouter":
      return <Workflow className={className} />;
    case "Express":
      return <Terminal className={className} />;
    case "PostgreSQL":
    case "Firebase":
      return <Database className={className} />;
    case "Zod":
      return <ShieldCheck className={className} />;
    case "Prompting":
      return <Wand2 className={className} />;
    case "NVIDIA NIM":
      return <Cpu className={className} />;
    case "Claude 101":
    case "Canva AI":
    case "Canva":
      return <Sparkles className={className} />;
    case "UI/UX Systems":
      return <Layers className={className} />;
    case "Photoshop":
      return <Palette className={className} />;
    case "Premiere Pro":
      return <Film className={className} />;
    case "3D Exploration":
      return <Box className={className} />;
    case "Puzzle Algorithms":
      return <Orbit className={className} />;
    case "Horror Prototyping":
      return <Compass className={className} />;
    case "Level Concepts":
      return <Gamepad2 className={className} />;
    default:
      return <Server className={className} />;
  }
}

/**
 * Tactile sculpted keycap tile used for ambient floating icons around cards.
 * Styled like precision physical hardware caps with specular top bevel, hover lift,
 * active highlight sync, and subtle depth blur support.
 */
export function KeycapTile({
  name,
  label,
  accent = false,
  dark = false,
  highlighted = false,
  tilt = "0deg",
  floatClass = "animate-float-y",
  delay = "0s",
  size = "md",
  onHoverChange,
  onClick,
  badge,
}: {
  name: string;
  label?: string;
  accent?: boolean;
  dark?: boolean;
  highlighted?: boolean;
  tilt?: string;
  floatClass?: string;
  delay?: string;
  size?: "sm" | "md" | "lg";
  onHoverChange?: (hovering: boolean) => void;
  onClick?: () => void;
  badge?: ReactNode;
}) {
  const sizeClasses =
    size === "sm"
      ? "h-10 w-10 rounded-xl"
      : size === "lg"
        ? "h-14 w-14 rounded-2xl"
        : "h-12 w-12 rounded-2xl";

  const iconSize = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";

  const surface = dark
    ? highlighted || accent
      ? "border-primary/60 border-b-primary/80 bg-primary/20 text-white shadow-[0_14px_30px_-10px_oklch(0.5327_0.2414_264.89/0.55),inset_0_1px_0_rgba(255,255,255,0.28)]"
      : "border-white/20 border-b-white/30 bg-[#1a2238]/95 text-white/90 shadow-[0_12px_24px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.16)]"
    : highlighted || accent
      ? "border-primary/40 border-b-primary/60 bg-primary text-primary-foreground shadow-[0_14px_28px_-10px_oklch(0.5327_0.2414_264.89/0.5),inset_0_1px_0_rgba(255,255,255,0.4)]"
      : "border-border border-b-foreground/20 bg-background/95 text-foreground shadow-[0_12px_26px_-12px_oklch(0.2238_0.0308_267.18/0.22),inset_0_1px_0_rgba(255,255,255,0.9)]";

  return (
    <div
      className={`${floatClass} group/cap relative inline-flex`}
      style={{ animationDelay: delay }}
    >
      <button
        type="button"
        onMouseEnter={() => onHoverChange?.(true)}
        onMouseLeave={() => onHoverChange?.(false)}
        onFocus={() => onHoverChange?.(true)}
        onBlur={() => onHoverChange?.(false)}
        onClick={(e) => {
          if (onClick) {
            e.stopPropagation();
            onClick();
          }
        }}
        style={{
          transform: highlighted ? "rotate(0deg) translateY(-4px) scale(1.08)" : `rotate(${tilt})`,
        }}
        aria-label={label ?? name}
        className={`relative inline-flex items-center justify-center border border-b-[3px] backdrop-blur-md transition-all duration-300 ease-out hover:!rotate-0 hover:-translate-y-1.5 hover:scale-110 active:translate-y-0 active:scale-95 ${sizeClasses} ${surface}`}
      >
        {badge ?? <TechEmblem name={name} className={iconSize} />}
      </button>

      {/* Hover micro-pill tooltip */}
      <span
        className={`pointer-events-none absolute -bottom-7 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider opacity-0 shadow-sm transition-all duration-200 group-hover/cap:translate-y-0.5 group-hover/cap:opacity-100 ${
          dark
            ? "border-white/20 bg-foreground text-white"
            : "border-border bg-background text-foreground"
        }`}
      >
        {label ?? name}
      </span>
    </div>
  );
}

/**
 * Real CSS preserve-3D rotating wireframe cube with interactive hover acceleration.
 */
export function WireframeCube({
  size = 64,
  className = "",
  speed = "slow",
}: {
  size?: number;
  className?: string;
  speed?: "slow" | "fast";
}) {
  const half = size / 2;
  const faceBase =
    "absolute inset-0 border border-primary/65 bg-primary/[0.06] shadow-[inset_0_0_14px_oklch(0.5327_0.2414_264.89/0.16)]";

  return (
    <div
      className={`relative select-none ${className}`}
      style={{
        width: size,
        height: size,
        perspective: 520,
      }}
      aria-hidden
    >
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          animation: `cube-spin-3d ${speed === "fast" ? "7s" : "14s"} linear infinite`,
        }}
      >
        <div className={faceBase} style={{ transform: `rotateY(0deg) translateZ(${half}px)` }} />
        <div className={faceBase} style={{ transform: `rotateY(180deg) translateZ(${half}px)` }} />
        <div className={faceBase} style={{ transform: `rotateY(90deg) translateZ(${half}px)` }} />
        <div className={faceBase} style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }} />
        <div className={faceBase} style={{ transform: `rotateX(90deg) translateZ(${half}px)` }} />
        <div className={faceBase} style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }} />
      </div>
    </div>
  );
}

export function VerifiedBadge() {
  return <Check className="h-3.5 w-3.5 text-primary" />;
}
