import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatedRule, Eyebrow, Magnetic, RevealBlock, ScrubText, SplitText, VelocityMarquee, easeOut } from "@/components/motion";
import { DigitalId } from "@/components/digital-id";
import { ProjectVisual } from "@/components/project-visual";
import { articles, projects, portfolioMeta } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({ meta: portfolioMeta("Home", "Bhavinash — Grade 11 student, developer, designer and builder in Hyderabad, India.") }),
  component: Home,
});

function Home() {
  return (<><Hero /><Manifesto /><PinnedWork /><Disciplines /><JournalTeaser /></>);
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 22 }); const smy = useSpring(my, { stiffness: 120, damping: 22 });
  const k = reduce ? 0 : 1;
  // scroll depth per layer (back moves least, front most)
  const yBack = useTransform(scrollYProgress, [0, 1], ["0%", `${-8 * k}%`]);
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", `${22 * k}%`]);
  const yHead = useTransform(scrollYProgress, [0, 1], ["0%", `${-60 * k}%`]);
  const yFront = useTransform(scrollYProgress, [0, 1], ["0%", `${-140 * k}%`]);
  const fade = useTransform(scrollYProgress, [0, 0.6], reduce ? [1, 1] : [1, 0]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, 120 * k]);
  // pointer depth per layer
  const px = (d: number) => useTransform(smx, (v) => v * d * k);
  const py = (d: number) => useTransform(smy, (v) => v * d * k);
  const bx = px(-12), by = py(-8), ix = px(18), iy = py(12), hx = px(36), hy = py(22), fx = px(60), fy = py(40);
  const mix = (a: typeof yBack, b: typeof by) => useTransform(() => `calc(${a.get()} + ${b.get()}px)`);
  const yB = mix(yBack, by), yI = mix(yImg, iy), yH = mix(yHead, hy), yF = mix(yFront, fy);

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => { if(e.pointerType !== 'mouse') return; mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduce]);

  return (
    <section ref={ref} className="relative h-[115vh]" data-testid="hero">
      <div className="sticky top-0 h-[94svh] overflow-hidden">
        <div aria-hidden className="hero-aura pointer-events-none absolute inset-0" />
        {/* L0: outlined backdrop word */}
        <motion.div data-layer="back" style={{ y: yB, x: bx }} className="absolute inset-x-0 top-[14%] select-none text-center back-name font-sans font-semibold leading-none text-stroke md:top-[8%]" aria-hidden>
          BHAVINASH®
        </motion.div>
        {/* L1: image monolith */}
        <motion.div data-layer="image" style={{ x: ix, y: yI }} className="absolute left-[16vw] md:left-[35vw] top-[16%] h-[52vh] w-[68vw] md:top-[12%] md:h-[58vh] md:w-[30vw]">
          <DigitalId />
        </motion.div>
        {/* L2: headline */}
        <motion.div data-layer="headline" style={{ y: yH, x: hx, opacity: fade }} className="absolute inset-x-0 bottom-[17%] px-5 md:bottom-[12%] md:px-10">
          <SplitText as="h1" immediate delay={0.08} text={"Bhavinash®"} className="hero-name font-display leading-[0.85]" />
        </motion.div>
        {/* L3: foreground details */}
        <motion.div data-layer="front" style={{ y: yF, x: fx }} className="pointer-events-none absolute inset-0">
          <motion.svg style={{ rotate: rot }} viewBox="0 0 200 200" className="absolute right-[6%] top-[18%] w-28 text-primary md:right-[16%] md:top-[22%] md:w-44" aria-hidden>
            <defs><path id="circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
            <circle cx="100" cy="100" r="6" className="fill-primary/70" />
            <text className="fill-current font-mono text-[13px] uppercase tracking-[0.3em]"><textPath href="#circ">Developer · Designer · Builder ·</textPath></text>
          </motion.svg>
          <motion.div initial={{ clipPath: reduce ? "inset(0%)" : "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: reduce ? 0 : 0.65, delay: reduce ? 0 : .2, ease: easeOut }} className="absolute left-5 top-[11%] max-w-[11rem] md:left-10 md:top-[32%]">
            <Eyebrow>Hyderabad / India</Eyebrow>
            <p className="mt-3 hidden text-sm leading-relaxed text-muted-foreground md:block">Grade 11 student. Exploring technology, design and the things they can become.</p>
          </motion.div>
        </motion.div>
        <motion.div style={{ opacity: fade }} className="absolute bottom-6 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:left-10 md:right-10">
          <span>Scroll to enter</span>
          <span className="relative h-10 w-px overflow-hidden bg-border"><motion.span className="absolute inset-x-0 top-0 h-1/2 bg-primary" animate={{ y: reduce ? 0 : ["-100%", "200%"] }} transition={{ duration: reduce ? 0 : 1.15, repeat: reduce ? 0 : Infinity, ease: "easeInOut" }} /></span>
          <span>Developer · Designer · Builder</span>
        </motion.div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="relative px-5 py-32 md:px-10 md:py-48">
      <Eyebrow>(01) — Position</Eyebrow>
      <AnimatedRule className="mt-8" />
      <ScrubText className="mt-8 max-w-6xl font-display text-4xl leading-[1.02] md:text-7xl"
        text="I’m a student, a developer, a designer and a builder. Exploring AI, digital products and creative technology — with the ambition to become an AI Engineer." />
    </section>
  );
}

function PinnedWork() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  useLayoutEffect(() => {
    const measure = () => track.current && setDist(track.current.scrollWidth - window.innerWidth);
    measure(); window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  if(reduce) return <section className="px-5 py-24 md:px-10" data-testid="static-work"><Eyebrow>(02) — Selected work</Eyebrow><h2 className="mt-3 font-display text-5xl">Recent chapters</h2><div className="mt-10 grid gap-8 md:grid-cols-2">{projects.slice(0,4).map(p=><Link key={p.slug} to="/work/$slug" params={{slug:p.slug}}><ProjectVisual project={p}/><h3 className="mt-4 font-display text-3xl">{p.title}</h3></Link>)}</div></section>;
  return (
    <section ref={ref} className="relative" style={{ height: `${4 * 85 + 60}vh` }} data-testid="pinned-work">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mb-8 flex items-end justify-between px-5 md:px-10">
          <div><Eyebrow>(02) — Selected work</Eyebrow><h2 className="mt-3 font-display text-5xl md:text-7xl">Recent <span className="italic text-primary">chapters</span></h2></div>
          <Magnetic><Link to="/work" className="hidden font-mono text-[11px] uppercase underline-offset-4 hover:underline md:block">All projects →</Link></Magnetic>
        </div>
        <motion.div ref={track} style={{ x }} className="flex w-max gap-6 px-5 md:gap-10 md:px-10">
          {projects.slice(0, 4).map((p, i) => (
            <motion.div key={p.slug} whileHover={reduce ? {} : { y: -6 }} transition={{ duration: 0.3, ease: easeOut }}>
              <Link to="/work/$slug" params={{ slug: p.slug }} data-cursor="View" className="group block w-[82vw] md:w-[50vw]">
                <ProjectVisual project={p} className="h-full w-full" />
                <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-4">
                  <span className="font-mono text-xs text-primary">0{i + 1}</span>
                  <h3 className="truncate font-display text-3xl transition-colors duration-300 group-hover:text-primary md:text-4xl">{p.title}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{p.discipline}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        <div className="mx-5 mt-10 h-px bg-border md:mx-10"><motion.div className="h-px origin-left bg-primary" style={{ scaleX: bar }} /></div>
      </div>
    </section>
  );
}

function Disciplines() {
  const items = ["Artificial intelligence", "UI/UX design", "Digital products", "3D & games", "Creative technology"];
  return (
    <section className="border-y border-border py-10">
      <VelocityMarquee base={2}>
        {items.map((t) => (
          <span key={t} className="flex items-center font-display text-6xl leading-none md:text-8xl">
            <span className="px-6">{t}</span><span className="h-[0.18em] w-[0.18em] rounded-full bg-primary" />
          </span>
        ))}
      </VelocityMarquee>
    </section>
  );
}

function JournalTeaser() {
 return <section className="px-5 py-32 md:px-10"><div className="flex items-center justify-between"><Eyebrow>(03) — Personal journal</Eyebrow><Magnetic><Link to="/journal" className="text-sm hover:text-primary">The journal ↗</Link></Magnetic></div><div className="mt-10 grid gap-10 md:grid-cols-3">{articles.map((a,i)=><Link key={a.slug} to="/journal/$slug" params={{slug:a.slug}} className="group rounded-lg border-t border-border px-2 pt-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-secondary/30"><Eyebrow>{a.section}</Eyebrow><SplitText as="h3" text={a.title} className="mt-5 font-display text-4xl leading-tight transition-colors duration-300 group-hover:text-primary md:text-5xl"/><RevealBlock delay={i*.05}><p className="mt-5 text-muted-foreground">{a.dek}</p></RevealBlock><span className="mt-8 inline-block font-mono text-sm text-primary transition-transform duration-300 group-hover:translate-x-1">0{i+1} ↗</span></Link>)}</div></section>;
}
