import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatedRule, ease, easeOut, Magnetic, RevealBlock } from "./motion";
import { Button } from "./ui/button";
import { activeSection, github, linkedin } from "@/lib/content";

interface RailItem {
  id: string;
  label: string;
  el: HTMLElement;
}

/**
 * Unobtrusive right-edge margin section rail that auto-discovers [data-rail-label]
 * landmarks on each route via IntersectionObserver (zero scroll-handler reflows).
 */
function SideSectionRail({ pathname }: { pathname: string }) {
  const [items, setItems] = useState<RailItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const reduce = useReducedMotion();

  useEffect(() => {
    const discover = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-rail-label]"));
      const mapped = nodes
        .map((el, idx) => {
          const label = el.getAttribute("data-rail-label") ?? "";
          if (!el.id) el.id = `rail-section-${idx}`;
          return { id: el.id, label, el };
        })
        .filter((x) => x.label.length > 0);
      setItems(mapped);
      if (mapped[0]) setActiveId(mapped[0].id);
      return mapped;
    };

    let observer: IntersectionObserver | null = null;
    const timer = window.setTimeout(() => {
      const found = discover();
      if (found.length < 2 || typeof IntersectionObserver === "undefined") return;
      const visible = new Map<string, number>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
            else visible.delete(entry.target.id);
          }
          let best = "";
          let bestRatio = -1;
          for (const [id, ratio] of visible.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = id;
            }
          }
          if (best) setActiveId(best);
        },
        { rootMargin: "-25% 0px -35% 0px", threshold: [0, 0.2, 0.5] },
      );
      for (const item of found) observer.observe(item.el);
    }, 180);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [pathname]);

  if (items.length < 2) return null;

  return (
    <aside
      aria-label="Section quick navigation"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {items.map((item, i) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() =>
              item.el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
            }
            aria-label={`Jump to ${item.label}`}
            className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span
              className={`rounded-full border border-border/80 bg-background/95 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest shadow-xs backdrop-blur-sm transition-all duration-200 ${
                isActive
                  ? "translate-x-0 border-primary/40 text-primary opacity-100"
                  : "pointer-events-none translate-x-2 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {String(i + 1).padStart(2, "0")} · {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "h-2.5 w-2.5 bg-primary shadow-[0_0_8px_var(--primary)]"
                  : "h-1.5 w-1.5 bg-foreground/25 group-hover:scale-125 group-hover:bg-primary/70"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}

const nav = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Let's Talk" },
] as const;

function Monogram() {
  return (
    <svg viewBox="0 0 32 40" className="h-8 w-7 shrink-0" fill="none" aria-hidden>
      <path
        d="M3 3h15l11 9-11 8H3V3Zm0 17h15l11 8-11 9H3V20Z"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path d="M12 3v34" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

/** Dual-layer signature cursor (fast cobalt dot + trailing outer halo ring). */
function Cursor() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dx = useSpring(x, { stiffness: 680, damping: 38 });
  const dy = useSpring(y, { stiffness: 680, damping: 38 });
  const rx = useSpring(x, { stiffness: 240, damping: 26 });
  const ry = useSpring(y, { stiffness: 240, damping: 26 });
  const [label, setLabel] = useState<string | null>(null);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const prevLabel = useRef<string | null>(null);
  const prevHover = useRef(false);

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = cursorEl?.dataset["cursor"] ?? null;
      const nextHover = Boolean(cursorEl || target?.closest("a, button, [role='button']"));
      if (nextLabel !== prevLabel.current) {
        prevLabel.current = nextLabel;
        setLabel(nextLabel);
      }
      if (nextHover !== prevHover.current) {
        prevHover.current = nextHover;
        setHoverInteractive(nextHover);
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y, reduce]);

  if (reduce) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[69]"
        style={{ x: rx, y: ry }}
      >
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary/50 bg-primary/5 font-mono text-[10px] uppercase tracking-wider text-primary-foreground"
          animate={{
            width: label ? 78 : hoverInteractive ? 34 : 22,
            height: label ? 78 : hoverInteractive ? 34 : 22,
            backgroundColor: label ? "var(--primary)" : "rgba(36, 87, 245, 0.06)",
            borderColor: label ? "var(--primary)" : "rgba(36, 87, 245, 0.45)",
          }}
          transition={{ duration: 0.22, ease }}
        >
          {label}
        </motion.div>
      </motion.div>
      {!label && (
        <motion.div
          aria-hidden
          className="custom-cursor pointer-events-none fixed left-0 top-0 z-[70]"
          style={{ x: dx, y: dy }}
        >
          <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
        </motion.div>
      )}
    </>
  );
}

/** Stylish contextual Back pill: floats near top hero on subpages and tucks into the bottom dock while scrolling so it never overlaps sticky headings. */
function useBackAction(pathname: string) {
  const router = useRouter();
  const isSubpage = pathname !== "/";
  const fallback = pathname.startsWith("/work/")
    ? "/work"
    : pathname.startsWith("/journal/")
      ? "/journal"
      : "/";
  const label = pathname.startsWith("/work/")
    ? "Back to Work"
    : pathname.startsWith("/journal/")
      ? "Back to Journal"
      : "Back";

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.history.back();
    } else {
      void router.navigate({ to: fallback });
    }
  };

  return { isSubpage, label, handleBack };
}

function TopBackButton({ pathname, tucked }: { pathname: string; tucked: boolean }) {
  const { isSubpage, label, handleBack } = useBackAction(pathname);
  const reduce = useReducedMotion();
  if (!isSubpage) return null;

  return (
    <motion.div
      animate={{
        opacity: tucked ? 0 : 1,
        y: tucked ? (reduce ? 0 : -10) : 0,
      }}
      transition={{ duration: reduce ? 0 : 0.22, ease: easeOut }}
      className={`fixed left-5 top-24 z-40 md:left-10 ${tucked ? "pointer-events-none" : "pointer-events-auto"}`}
    >
      <Magnetic strength={0.18}>
        <button
          type="button"
          onClick={handleBack}
          aria-label={label}
          tabIndex={tucked ? -1 : 0}
          className="group inline-flex items-center gap-2 rounded-full border border-border/90 bg-background/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground shadow-sm backdrop-blur-sm transition-all duration-150 hover:-translate-x-0.5 hover:border-primary/60 hover:text-primary active:scale-95"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>{label}</span>
        </button>
      </Magnetic>
    </motion.div>
  );
}

function FloatingBottomDock({
  pathname,
  scrollPct,
  scrolledDeep,
}: {
  pathname: string;
  scrollPct: number;
  scrolledDeep: boolean;
}) {
  const { isSubpage, label, handleBack } = useBackAction(pathname);
  const reduce = useReducedMotion();
  const showBackInDock = isSubpage && scrolledDeep;
  const showTop = scrollPct > 3;

  if (!showBackInDock && !showTop) return null;

  return (
    <div className="fixed bottom-6 right-5 z-30 flex items-center gap-2 md:right-6">
      {showBackInDock && (
        <button
          type="button"
          onClick={handleBack}
          aria-label={label}
          className="group inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/90 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground shadow-sm backdrop-blur-md transition-all duration-150 hover:border-primary/60 hover:text-primary active:scale-95"
        >
          <ArrowLeft className="h-3 w-3 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span className="hidden sm:inline">{label}</span>
          <span className="sm:hidden">Back</span>
        </button>
      )}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          aria-label={`Scroll progress ${scrollPct}%, click to scroll to top`}
          className="hidden items-center gap-2 rounded-full border border-border/80 bg-background/90 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground shadow-sm backdrop-blur-md transition-all hover:border-primary/50 hover:text-primary active:scale-95 xl:inline-flex"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-ring" aria-hidden />
          <span>{String(scrollPct).padStart(2, "0")}% · TOP ↑</span>
        </button>
      )}
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const isStandaloneShowcase =
    pathname.startsWith("/stranger-things") || pathname.startsWith("/harry-potter");
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  const active = activeSection(pathname);

  const [scrolledDeep, setScrolledDeep] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
    setScrolledDeep(latest > 130);
    const delta = latest - (scrollY.getPrevious() ?? 0);
    if (latest <= 120) setHidden(false);
    else if (Math.abs(delta) > 4) setHidden(delta > 0);
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const pct = Math.round(v * 100);
    setScrollPct((prev) => (prev === pct ? prev : pct));
  });

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (e.key === "Tab") {
        const items = [
          toggle.current,
          ...Array.from(menu.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []),
        ].filter((el): el is HTMLButtonElement | HTMLAnchorElement => el !== null);
        const index = items.indexOf(document.activeElement as HTMLAnchorElement);
        const next = items[(index + (e.shiftKey ? -1 : 1) + items.length) % items.length];
        e.preventDefault();
        next?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  if (isStandaloneShowcase) {
    return (
      <MotionConfig reducedMotion="user">
        <main key={`content-${pathname}`}>{children}</main>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-background text-foreground">
        <Cursor />
        <motion.div
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-primary shadow-[0_0_10px_var(--primary)]"
          style={{ scaleX: progress }}
        />

        <motion.header
          data-testid="site-header"
          animate={{ y: hidden && !open ? "-110%" : "0%" }}
          transition={{ duration: reduce ? 0 : 0.28, ease }}
          className={`site-header fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between gap-6 border-b px-5 md:px-10 ${scrolled || open ? "is-scrolled" : "border-transparent"}`}
        >
          <Link
            to="/"
            aria-label="Bhavinash Home"
            className="group flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 group-hover:text-primary">
              <Monogram />
            </span>
            <span className="font-sans text-sm font-semibold md:text-base">BHAVINASH®</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="absolute left-1/2 hidden -translate-x-1/2 gap-9 lg:flex"
          >
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                aria-current={active === n.label ? "page" : undefined}
                className={`link-draw group relative inline-flex py-3 text-sm transition-colors hover:text-primary ${
                  active === n.label ? "font-medium text-foreground" : "text-foreground/80"
                }`}
              >
                {n.label}
                {active === n.label && (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-primary"
                    transition={{ duration: reduce ? 0 : 0.28, ease }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <Magnetic>
            <Link
              to="/contact"
              aria-label="Open The Connection Lab"
              className={`group hidden items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all duration-150 active:scale-[0.97] lg:inline-flex ${
                active === "Let's Talk"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border/80 bg-card/80 text-foreground hover:border-primary/60 hover:text-primary"
              }`}
            >
              <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden>
                <span
                  className={`animate-pulse-ring absolute inset-0 rounded-full ${
                    active === "Let's Talk" ? "bg-white" : "bg-primary"
                  }`}
                />
                <span
                  className={`relative h-1.5 w-1.5 rounded-full ${
                    active === "Let's Talk" ? "bg-white" : "bg-primary"
                  }`}
                />
              </span>
              <span>Connection Lab</span>
              <span className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </Link>
          </Magnetic>

          <Button
            ref={toggle}
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="h-11 w-11 rounded-none hover:bg-transparent hover:text-primary lg:hidden"
          >
            <span className="relative h-4 w-6">
              <motion.span
                className="absolute left-0 top-1 h-px w-full bg-foreground"
                animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              />
              <motion.span
                className="absolute left-0 bottom-1 h-px w-full bg-foreground"
                animate={open ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
              />
            </span>
          </Button>
        </motion.header>

        <TopBackButton pathname={pathname} tucked={scrolledDeep} />
        <SideSectionRail pathname={pathname} />
        <FloatingBottomDock pathname={pathname} scrollPct={scrollPct} scrolledDeep={scrolledDeep} />

        <AnimatePresence>
          {open && (
            <motion.div
              ref={menu}
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-background px-6 pb-8 pt-24"
              initial={{ opacity: 0, y: reduce ? 0 : -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -12 }}
              transition={{ duration: reduce ? 0 : 0.25, ease }}
            >
              <nav>
                {nav.map((n, i) => (
                  <div key={n.to} className="overflow-hidden border-b border-border">
                    <Link
                      to={n.to}
                      onClick={() => setOpen(false)}
                      aria-current={active === n.label ? "page" : undefined}
                      className={`flex items-center justify-between py-5 font-display text-6xl transition-colors ${active === n.label ? "text-primary" : ""}`}
                    >
                      {n.label}
                      <span className="font-mono text-xs">0{i + 1}</span>
                    </Link>
                  </div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {!reduce && (
          <motion.div
            key={`sweep-${pathname}`}
            aria-hidden
            className="pointer-events-none fixed inset-x-0 top-20 z-30 h-[2px] origin-left bg-gradient-to-r from-primary/0 via-primary to-primary/0"
            initial={{ scaleX: 0, opacity: 0.9 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.38, ease: easeOut }}
          />
        )}

        <motion.main
          key={pathname}
          initial={reduce ? false : { opacity: 0.94, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.26, ease: easeOut }}
        >
          {children}
        </motion.main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="dark-section overflow-hidden border-t border-border px-5 pb-8 pt-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <AnimatedRule className="mb-8" />
            <RevealBlock>
              <p className="font-mono text-[11px] uppercase text-muted-foreground">
                Ideas, conversations, possibilities.
              </p>
            </RevealBlock>
            <Link
              to="/contact"
              data-cursor="Talk"
              className="group mt-4 inline-block font-display text-5xl transition-colors hover:text-primary md:text-7xl"
            >
              Let's build{" "}
              <span className="italic underline decoration-primary/40 decoration-1 underline-offset-8 transition-all group-hover:decoration-primary">
                something ↗
              </span>
            </Link>
          </div>
          <ul className="space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="link-draw inline-block transition-colors hover:text-primary"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-3 text-sm">
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-draw inline-flex items-center gap-1 hover:text-primary"
            >
              <span>LinkedIn</span>
              <span aria-hidden>↗</span>
            </a>
            <br />
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="link-draw inline-flex items-center gap-1 hover:text-primary"
            >
              <span>GitHub</span>
              <span aria-hidden>↗</span>
            </a>
            <p>Hyderabad, India</p>
            <p className="text-muted-foreground">Developer · Designer · Builder</p>
          </div>
        </div>
        <p
          aria-hidden
          className="footer-word mt-20 select-none font-sans font-semibold leading-none text-stroke"
        >
          BHAVINASH®
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] uppercase text-muted-foreground">
          <span>Personal portfolio · Technology / Design / Exploration</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-[10px] uppercase text-white/80 transition-all duration-150 hover:border-primary hover:text-primary active:scale-[0.97]"
          >
            <span>Back to top</span>
            <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
