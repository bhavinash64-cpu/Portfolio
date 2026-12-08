import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Menu, RotateCcw, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  charactersData,
  monstersData,
  seasonsData,
  strangerAssets,
  trailerUrl,
  type StrangerTab,
} from "@/lib/stranger-things-data";

const FONT_SERIF = "'Cinzel', Georgia, serif";
const FONT_CONDENSED = "'Anton', Impact, sans-serif";

interface StrangerThingsExperienceProps {
  embedded?: boolean;
  initialTab?: StrangerTab;
  showSplashInitially?: boolean;
  onExitPortfolio?: React.ReactNode;
}

const navItems: { id: StrangerTab; label: string }[] = [
  { id: "home", label: "HOME" },
  { id: "seasons", label: "SEASONS" },
  { id: "characters", label: "CHARACTERS" },
  { id: "monsters", label: "MONSTERS" },
];

const SPORE_PARTICLES = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 37) % 100}%`,
  top: `${(idx * 53) % 100}%`,
  size: 2 + (idx % 3),
  duration: 6 + (idx % 5) * 1.6,
  delay: (idx % 7) * 0.45,
}));

export function StrangerThingsExperience({
  embedded = false,
  initialTab = "home",
  showSplashInitially = false,
  onExitPortfolio,
}: StrangerThingsExperienceProps) {
  const reduced = useReducedMotion();
  const [showSplash, setShowSplash] = useState(
    Boolean(showSplashInitially) && !embedded && !reduced,
  );
  const [activeTab, setActiveTab] = useState<StrangerTab>(initialTab);
  const [selectedSeasonIdx, setSelectedSeasonIdx] = useState(0);
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);
  const [upsideDownMode, setUpsideDownMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [synthPlaying, setSynthPlaying] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscStopRef = useRef<(() => void) | null>(null);
  const charStripRef = useRef<HTMLDivElement>(null);

  // Auto-dismiss splash after 2.3s unless user clicks earlier
  useEffect(() => {
    if (!showSplash) return;
    const timer = window.setTimeout(() => setShowSplash(false), 2300);
    return () => window.clearTimeout(timer);
  }, [showSplash]);

  // Clean up Web Audio synth on unmount
  useEffect(() => {
    return () => {
      oscStopRef.current?.();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const toggleSynth = useCallback(() => {
    if (synthPlaying) {
      oscStopRef.current?.();
      oscStopRef.current = null;
      setSynthPlaying(false);
      return;
    }
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current ?? new Ctx();
      audioCtxRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.6);
      master.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, ctx.currentTime);
      filter.connect(master);

      // Subtle analog C-major-7 retro arpeggio drone
      const notes = [65.41, 130.81, 164.81, 196.0, 246.94, 196.0, 164.81, 130.81];
      const pad = ctx.createOscillator();
      pad.type = "sawtooth";
      pad.frequency.setValueAtTime(65.41, ctx.currentTime);
      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.28, ctx.currentTime);
      pad.connect(padGain);
      padGain.connect(filter);
      pad.start();

      const arp = ctx.createOscillator();
      arp.type = "triangle";
      const arpGain = ctx.createGain();
      arpGain.gain.setValueAtTime(0.35, ctx.currentTime);
      arp.connect(arpGain);
      arpGain.connect(filter);
      arp.frequency.setValueAtTime(notes[0], ctx.currentTime);
      arp.start();

      let step = 0;
      const interval = window.setInterval(() => {
        step = (step + 1) % notes.length;
        arp.frequency.setTargetAtTime(notes[step], ctx.currentTime, 0.03);
      }, 240);

      oscStopRef.current = () => {
        window.clearInterval(interval);
        try {
          master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
          window.setTimeout(() => {
            pad.stop();
            arp.stop();
          }, 120);
        } catch {
          // ignore cleanup errors
        }
      };
      setSynthPlaying(true);
    } catch {
      setSynthPlaying(false);
    }
  }, [synthPlaying]);

  const switchTab = useCallback(
    (tab: StrangerTab) => {
      setActiveTab(tab);
      setMobileMenuOpen(false);
      if (embedded) {
        rootRef.current?.scrollIntoView?.({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
      } else {
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }
    },
    [embedded, reduced],
  );

  const scrollToAbout = useCallback(() => {
    aboutRef.current?.scrollIntoView?.({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [reduced]);

  const selectCharacter = useCallback((idx: number) => {
    const normalized = (idx + charactersData.length) % charactersData.length;
    setSelectedCharIdx(normalized);
    const strip = charStripRef.current;
    const card = strip?.children[normalized] as HTMLElement | undefined;
    card?.scrollIntoView?.({ behavior: "smooth", inline: "center", block: "nearest" });
  }, []);

  const currentSeason = seasonsData[selectedSeasonIdx];
  const currentChar = charactersData[selectedCharIdx];

  return (
    <div
      ref={rootRef}
      className={`relative overflow-hidden bg-black text-white selection:bg-[#ff0000] selection:text-white ${
        embedded
          ? "rounded-[24px] border border-[#ff0000]/80 shadow-[0_24px_80px_rgba(255,0,0,0.18)]"
          : "min-h-screen"
      }`}
      style={{ fontFamily: FONT_SERIF }}
      data-testid="stranger-things-experience"
    >
      {/* Subtle outer red border matching Figma frames */}
      {!embedded && (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-2 z-40 rounded-[24px] border border-[#ff0000]/55"
        />
      )}

      {/* Optional Upside Down drifting spores */}
      {upsideDownMode && !reduced && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,0,0,0.14),rgba(0,0,0,0.35))]" />
          {SPORE_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-[#ff3b3b]/60 blur-[0.5px]"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{ y: [0, -60, 0], x: [0, 18, -12, 0], opacity: [0.2, 0.85, 0.2] }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Splash Intro (Desktop - 6) */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="st-splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            onClick={() => setShowSplash(false)}
            className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-between bg-black px-6 py-12"
            data-testid="st-splash"
          >
            <div className="text-xs tracking-widest text-white/40 uppercase">
              Click anywhere to enter Hawkins
            </div>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9 }}
              className="w-full max-w-[649px]"
            >
              <img
                src={strangerAssets.splashLogo}
                alt="Stranger Things"
                className="h-auto w-full object-contain"
              />
            </motion.div>
            <p className="bg-gradient-to-r from-[#ff0000] to-[#999999] bg-clip-text text-xl font-bold text-transparent md:text-[29px]">
              By V.Bhavinash
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navigation Bar + Center Curved Notch */}
      <header className="relative z-30 mx-auto flex max-w-[1440px] items-start justify-between px-5 pt-0 md:px-12">
        {/* Left Portfolio Back / Utility Slot (Fullscreen mode) */}
        <div className="mt-4 flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white hover:border-[#ff0000]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Desktop 5-slot Header matching Figma */}
        <nav
          aria-label="Stranger Things navigation"
          className="mx-auto hidden w-full max-w-[820px] items-end justify-between lg:flex xl:max-w-[1020px]"
        >
          {navItems.slice(0, 2).map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className="group relative cursor-pointer pb-2 pt-7 text-[22px] font-bold text-white transition-colors hover:text-[#ff3b3b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff0000]/70 xl:text-[26px]"
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={embedded ? "st-nav-line-emb" : "st-nav-line"}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-white"
                  />
                )}
              </button>
            );
          })}

          {/* Center Curved Notch Logo */}
          <button
            type="button"
            onClick={() => switchTab("home")}
            aria-label="Stranger Things Home"
            className="relative -mt-1 w-[240px] shrink-0 cursor-pointer transition-transform duration-300 hover:scale-[1.03] xl:w-[265px]"
          >
            <img
              src={strangerAssets.navMask}
              alt="Stranger Things"
              className="block h-auto w-full object-contain"
            />
          </button>

          {navItems.slice(2).map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className="group relative cursor-pointer pb-2 pt-7 text-[22px] font-bold text-white transition-colors hover:text-[#ff3b3b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff0000]/70 xl:text-[26px]"
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={embedded ? "st-nav-line-emb" : "st-nav-line"}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-white"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Center Logo */}
        <button
          type="button"
          onClick={() => switchTab("home")}
          aria-label="Stranger Things Home"
          className="mx-auto block w-[180px] cursor-pointer lg:hidden"
        >
          <img src={strangerAssets.navMask} alt="Stranger Things" className="h-auto w-full" />
        </button>

        {/* Utility buttons on mobile right spacer */}
        <div className="mt-4 flex items-center gap-2 lg:hidden">
          {!embedded && (
            <button
              type="button"
              onClick={() => setShowSplash(true)}
              aria-label="Replay intro"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white hover:border-[#ff0000]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="relative z-30 border-b border-[#ff0000]/40 bg-black/95 px-6 py-4 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`flex items-center justify-between py-2 text-left text-lg font-bold ${
                    activeTab === item.id ? "text-[#ff0000]" : "text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {activeTab === item.id && <span className="h-2 w-2 rounded-full bg-[#ff0000]" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Portfolio Back + Replay Controls (Full-screen route) */}
      {!embedded && (
        <div className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/80 px-2.5 py-1.5 backdrop-blur-md">
          {onExitPortfolio}
          <button
            type="button"
            onClick={() => setShowSplash(true)}
            className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-sans text-xs text-white/85 transition hover:border-[#ff0000] hover:text-white sm:inline-flex"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Intro
          </button>
          <button
            type="button"
            onClick={() => setUpsideDownMode((u) => !u)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-sans text-xs transition ${
              upsideDownMode
                ? "border-[#ff0000] bg-[#ff0000]/25 text-white"
                : "border-white/20 bg-black/75 text-white/85 hover:border-[#ff0000] hover:text-white"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#ff3b3b]" />
            {upsideDownMode ? "Upside Down: ON" : "Upside Down"}
          </button>
        </div>
      )}

      {/* Right-Edge Vertical "U P  S I D E  D O W N" Rail */}
      <button
        type="button"
        onClick={() => setUpsideDownMode((u) => !u)}
        title="Toggle Upside Down atmosphere"
        aria-pressed={upsideDownMode}
        className={`fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 cursor-pointer flex-col items-center text-[15px] font-bold leading-tight transition-colors md:flex ${
          embedded ? "!absolute right-3" : ""
        } ${upsideDownMode ? "text-[#ff2a2a]" : "text-white/90 hover:text-[#ff3b3b]"}`}
      >
        {"UP SIDE DOWN"
          .split("")
          .map((ch, idx) =>
            ch === " " ? <span key={idx} className="h-3" /> : <span key={idx}>{ch}</span>,
          )}
      </button>

      {/* Main Active Screen */}
      <AnimatePresence mode="wait">
        {activeTab === "home" && (
          <motion.div
            key="tab-home"
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* HERO (Desktop - 32) */}
            <section
              className={`relative mx-auto -mt-16 max-w-[1440px] overflow-hidden md:-mt-20 ${
                embedded ? "min-h-[680px] md:min-h-[760px]" : "min-h-[100svh]"
              }`}
            >
              {/* Full-bleed bikes artwork with radial dark-red vignette */}
              <img
                src={strangerAssets.heroBikes}
                alt="Hawkins kids on bicycles facing the red storm sky"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,16,16,0.18)_0%,rgba(5,5,5,0.65)_85%,rgba(0,0,0,0.92)_100%)]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/45 to-transparent"
              />

              {/* Headline */}
              <div
                className={`relative z-10 mx-auto flex max-w-[1440px] flex-col justify-between px-6 pb-8 pt-24 md:px-16 md:pt-32 ${
                  embedded ? "min-h-[680px] md:min-h-[760px]" : "min-h-[100svh]"
                }`}
              >
                <div className="mt-8 max-w-xl uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] md:mt-12">
                  <p className="text-3xl font-bold leading-tight text-white/80 md:text-[44px]">
                    THE <span className="text-4xl text-white md:text-[48px]">DARKNESS</span>
                  </p>
                  <p className="text-3xl font-bold leading-tight text-white/80 md:text-[44px]">
                    NEVER LEFT
                  </p>
                </div>

                {/* Bottom Hero Action Bar */}
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <a
                    href={trailerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-4 rounded-xl bg-black/45 p-2 pr-4 backdrop-blur-sm transition hover:bg-black/70"
                  >
                    <img
                      src={strangerAssets.netflixTrailerBtn}
                      alt="Watch Trailer"
                      width={65}
                      height={65}
                      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
                    />
                    <div style={{ fontFamily: FONT_CONDENSED }} className="leading-none">
                      <div className="bg-gradient-to-b from-[#ff0000] to-[#990000] bg-clip-text text-[25px] text-transparent">
                        Trailer
                      </div>
                      <div className="mt-0.5 text-[25px] text-white">Watch now</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={toggleSynth}
                      aria-label={synthPlaying ? "Mute synth ambience" : "Play synth ambience"}
                      title={synthPlaying ? "Mute synth ambience" : "Play 80s synth ambience"}
                      className={`group relative cursor-pointer rounded-lg p-2 transition ${
                        synthPlaying ? "bg-[#ff0000]/20 ring-1 ring-[#ff0000]" : "hover:bg-white/10"
                      }`}
                    >
                      <img
                        src={strangerAssets.soundWave}
                        alt=""
                        width={67}
                        height={43}
                        className={synthPlaying && !reduced ? "animate-pulse" : "opacity-90"}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={scrollToAbout}
                      aria-label="Scroll to overview"
                      className="cursor-pointer rounded-full p-1 transition-transform hover:translate-y-1"
                    >
                      <img src={strangerAssets.scrollArrow} alt="" width={46} height={52} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* ABOUT SECTION (Desktop - 12) */}
            <section
              ref={aboutRef}
              id="st-about"
              className="relative mx-auto max-w-[1440px] bg-black px-6 py-16 md:px-16 md:py-24"
            >
              <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,522px)_minmax(0,525px)] lg:justify-between">
                {/* Left Glassmorphic Info Card */}
                <div className="overflow-hidden rounded-[25px] border border-[#9f6b6b] bg-[rgba(158,135,135,0.11)] p-7 md:p-10">
                  <p className="text-lg font-bold leading-snug text-white md:text-[25px]">
                    Stranger Things is an American sci-fi television series created by the{" "}
                    <a
                      href="https://strangerthings.fandom.com/wiki/Duffer_Brothers"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#ff0000] underline decoration-solid underline-offset-4 hover:text-[#ff4d4d]"
                    >
                      Duffer Brothers
                    </a>
                    . It was first released as a{" "}
                    <a
                      href="https://strangerthings.fandom.com/wiki/Netflix"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#ff0000] underline decoration-solid underline-offset-4 hover:text-[#ff4d4d]"
                    >
                      Netflix
                    </a>{" "}
                    original series on{" "}
                    <a
                      href="https://strangerthings.fandom.com/wiki/2016#July"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-solid underline-offset-4 hover:text-[#ff4d4d]"
                    >
                      July 15
                    </a>
                    ,{" "}
                    <a
                      href="https://strangerthings.fandom.com/wiki/2016"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-solid underline-offset-4 hover:text-[#ff4d4d]"
                    >
                      2016
                    </a>
                    .
                  </p>

                  <div className="mt-8 overflow-hidden rounded-[9px] border border-[#a39898]">
                    <img
                      src={strangerAssets.dufferBrothers}
                      alt="The Duffer Brothers"
                      className="aspect-[275/183] w-full object-cover"
                    />
                  </div>
                </div>

                {/* Right Poster + Netflix Icon */}
                <div className="relative">
                  <img
                    src={strangerAssets.netflixIcon}
                    alt="Netflix"
                    width={65}
                    height={65}
                    className="mb-4 ml-auto"
                  />
                  <div className="overflow-hidden rounded-[20px]">
                    <img
                      src={strangerAssets.aboutPoster}
                      alt="Stranger Things cast and Vecna poster"
                      className="mx-auto max-h-[673px] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* UPSIDE DOWN CTA BANNER (Desktop - 13) */}
            <section className="relative mx-auto max-w-[1440px] overflow-hidden bg-black py-16">
              <div className="relative flex min-h-[280px] flex-col items-center justify-center border-y border-[#6e5d5d] px-6 py-12 text-center shadow-[13px_14px_4px_rgba(0,0,0,0.25)]">
                <img
                  src={strangerAssets.upsideDownForest}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-luminosity"
                />
                <div aria-hidden className="absolute inset-0 bg-black/45" />
                <div className="relative z-10 flex flex-col items-center">
                  <p className="text-lg font-bold tracking-wide text-[#ff0000]/80 md:text-[22px]">
                    UPSIDE DOWN
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-white md:text-[46px]">
                    CREATURES OF DARKNESS
                  </h2>
                  <button
                    type="button"
                    onClick={() => switchTab("monsters")}
                    className="mt-6 cursor-pointer rounded-[8px] bg-[#ff0000]/70 px-7 py-3 text-sm font-bold text-white/85 transition hover:bg-[#ff0000] hover:text-white md:text-[16px]"
                  >
                    EXPLORE MONSTERS
                  </button>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {/* SEASONS PAGE (Desktop - 15 & Desktop - 35..38) */}
        {activeTab === "seasons" && (
          <motion.section
            key="tab-seasons"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative mx-auto min-h-[900px] max-w-[1440px] overflow-hidden px-6 pb-16 pt-12 md:px-14"
          >
            <img
              src={strangerAssets.seasonsBg}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-10"
            />

            <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
              {/* Season Synopsis Display */}
              <div className="flex min-h-[240px] items-center rounded-2xl border border-white/10 bg-black/45 p-6 backdrop-blur-sm md:p-8">
                <p className="text-xl font-bold leading-relaxed text-white md:text-[26px]">
                  {currentSeason.segments.map((seg, i) => (
                    <span key={i} className={seg.highlight ? "text-[#ff0000]" : "text-white"}>
                      {seg.text}
                    </span>
                  ))}
                </p>
              </div>

              {/* Right "All Seasons" Selector List */}
              <div>
                <p className="mb-2 text-xs font-bold capitalize text-[#705c5c]">all seasons</p>
                <div className="flex flex-col gap-1.5">
                  {seasonsData.map((s, idx) => {
                    const active = idx === selectedSeasonIdx;
                    return (
                      <button
                        key={s.number}
                        type="button"
                        onClick={() => setSelectedSeasonIdx(idx)}
                        className={`flex h-[75px] w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-[7px] bg-[rgba(63,51,51,0.63)] px-3 text-left transition ${
                          active
                            ? "border-[1.5px] border-[#ff0000] shadow-[0_0_16px_rgba(255,0,0,0.28)]"
                            : "border border-transparent hover:border-white/30"
                        }`}
                      >
                        <div className="relative h-[63px] w-[43px] shrink-0 overflow-hidden rounded-[4px]">
                          <img
                            src={s.poster}
                            alt={`Season ${s.number} poster`}
                            className="absolute max-w-none"
                            style={s.posterCrop}
                          />
                        </div>
                        <div>
                          <div className="text-[20px] leading-tight text-white uppercase">
                            {s.title}
                          </div>
                          <div className="text-[10px] tracking-wider text-[#9c8181] uppercase">
                            episodes {s.episodes}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom "ALL SEASONS RATING" Poster Grid */}
            <div className="relative z-10 mt-14">
              <div className="inline-block border-b border-white pb-2">
                <h2 className="text-2xl font-bold uppercase text-white md:text-[39px]">
                  ALL SEASONS RATING
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
                {seasonsData.map((s, idx) => {
                  const active = idx === selectedSeasonIdx;
                  return (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => setSelectedSeasonIdx(idx)}
                      className="group cursor-pointer text-left"
                    >
                      <div
                        className={`relative aspect-[152/225] w-full overflow-hidden rounded-[14px] transition-transform duration-300 group-hover:-translate-y-1 ${
                          active
                            ? "border-[3px] border-[#ff0000] shadow-[0_0_24px_rgba(255,0,0,0.45)]"
                            : "border border-[#676767]/80"
                        }`}
                      >
                        <img
                          src={s.poster}
                          alt={`Stranger Things Season ${s.number} (${s.year})`}
                          className="absolute max-w-none"
                          style={s.posterCrop}
                        />
                      </div>
                      <div className="mt-2.5 flex items-center justify-between px-1 text-xs font-bold">
                        <span className="text-white">{s.year}</span>
                        <span className="text-[#fd0707]">{s.rating}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* CHARACTERS PAGE (Desktop - 45 & Desktop - 72..82) */}
        {activeTab === "characters" && (
          <motion.section
            key="tab-characters"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative mx-auto min-h-[900px] max-w-[1440px] overflow-hidden px-6 pb-24 pt-12 md:px-16"
          >
            <img
              src={strangerAssets.charactersBg}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-5"
            />

            <div className="relative z-10">
              <div className="inline-block border-b border-[#ff0000]/60 pb-1">
                <p className="text-lg font-bold uppercase text-[#ff0000]/75 md:text-[28px]">
                  HAWKINS AND BEYOND
                </p>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-4xl font-bold uppercase text-white md:text-[52px]">
                  CHARACTERS
                </h1>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectCharacter(selectedCharIdx - 1)}
                    aria-label="Previous character"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-black/60 text-white transition hover:border-[#ff0000] hover:text-[#ff3b3b]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="min-w-[90px] text-center text-sm font-bold uppercase text-[#ff3b3b]">
                    {currentChar.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => selectCharacter(selectedCharIdx + 1)}
                    aria-label="Next character"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-black/60 text-white transition hover:border-[#ff0000] hover:text-[#ff3b3b]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Character 7-Line Bio */}
              <div className="mt-6 min-h-[220px] max-w-[1232px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentChar.id}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1 text-lg font-bold leading-snug text-white md:text-[26px] xl:text-[31px]"
                  >
                    {currentChar.lines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Horizontal Character Poster Strip (All 12 Characters) */}
              <div
                ref={charStripRef}
                className="st-scrollbar mt-10 flex gap-8 overflow-x-auto pb-4 pt-2"
                role="listbox"
                aria-label="Stranger Things characters"
              >
                {charactersData.map((char, idx) => {
                  const active = idx === selectedCharIdx;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => selectCharacter(idx)}
                      className={`group relative h-[210px] w-[140px] shrink-0 cursor-pointer overflow-hidden rounded-[8px] transition-all duration-300 ${
                        active
                          ? "-translate-y-1 border-2 border-[#ff0000] shadow-[0_0_24px_rgba(255,0,0,0.45)]"
                          : "border border-white/15 opacity-80 hover:opacity-100"
                      }`}
                    >
                      {char.sheetCrop ? (
                        <img
                          src={char.image}
                          alt={char.name}
                          className="absolute max-w-none"
                          style={char.sheetCrop}
                        />
                      ) : (
                        <img
                          src={char.image}
                          alt={char.name}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* MONSTERS PAGE (Desktop - 17) */}
        {activeTab === "monsters" && (
          <motion.section
            key="tab-monsters"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative mx-auto max-w-[1440px] overflow-hidden px-6 pb-20 pt-12 md:px-16"
          >
            <img
              src={strangerAssets.monstersBg}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[900px] w-full object-cover opacity-15"
            />
            <img
              src={strangerAssets.monstersBottomBg}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[500px] w-full object-cover opacity-10"
            />

            <div className="relative z-10">
              <div className="inline-block border-b border-[#ff0000]/60 pb-1">
                <p className="text-lg font-bold uppercase text-[#ff0000]/80 md:text-[24px]">
                  HAWKINS AND BEYOND
                </p>
              </div>
              <h1 className="mt-2 text-4xl font-bold uppercase text-white md:text-[52px]">
                MONSTERS
              </h1>

              {/* 4 Alternating Monster Dossiers */}
              <div className="mt-14 space-y-24">
                {monstersData.map((monster) => (
                  <article
                    key={monster.id}
                    className={`grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_300px] ${
                      monster.align === "left" ? "lg:grid-cols-[300px_minmax(0,1fr)]" : ""
                    }`}
                  >
                    <div className={monster.align === "left" ? "lg:order-2" : ""}>
                      <a
                        href={monster.searchUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block text-3xl font-bold text-[#ff0000] transition hover:text-[#ff4d4d] hover:underline md:text-[43px]"
                      >
                        {monster.name}
                      </a>
                      <div className="mt-5 space-y-3 text-lg font-bold leading-relaxed text-white md:text-[26px]">
                        {monster.paragraphs.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`relative mx-auto h-[365px] w-[300px] overflow-hidden rounded-[10px] border border-[#929292] shadow-[0_12px_40px_rgba(0,0,0,0.65)] ${
                        monster.align === "left" ? "lg:order-1" : ""
                      }`}
                    >
                      <img
                        src={monster.image}
                        alt={monster.name}
                        className="absolute max-w-none"
                        style={monster.crop}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
