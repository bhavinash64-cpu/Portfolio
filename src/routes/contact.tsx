import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Copy,
  Cpu,
  Gamepad2,
  Layers,
  MapPin,
  MessageSquare,
  Play,
  Sparkles,
} from "lucide-react";
import { useRef, useState } from "react";
import { KeycapTile, WireframeCube } from "@/components/craft-icons";
import {
  AnimatedRule,
  Eyebrow,
  Magnetic,
  RevealBlock,
  SplitText,
  SpotlightSurface,
  easeOut,
  usePointerDepth,
} from "@/components/motion";
import { github, linkedin, portfolioMeta } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: portfolioMeta(
      "Let's Talk",
      "The Connection Lab — reach Bhavinash to collaborate on AI, software, UI/UX design or 3D game ideas.",
    ),
  }),
  component: ContactLab,
});

const topics = [
  {
    id: "ai",
    label: "AI & Agents",
    icon: Cpu,
    prompt:
      "Hi Bhavinash — I saw your portfolio and would love to discuss an AI / LLM workflow experiment or hackathon collaboration.",
    tags: ["OpenRouter", "Prompting", "NVIDIA NIM", "Claude 101"],
  },
  {
    id: "software",
    label: "Software & Web",
    icon: Code2,
    prompt:
      "Hi Bhavinash — reaching out about a software product or interactive web interface built with React and TypeScript.",
    tags: ["React", "Next.js", "TypeScript", "Node.js"],
  },
  {
    id: "design",
    label: "UI/UX & Figma",
    icon: Layers,
    prompt:
      "Hi Bhavinash — loved your Figma-to-code studies and motion work. Let’s talk design systems and interactive storytelling.",
    tags: ["Figma", "Motion UI", "Typography", "Visual Systems"],
  },
  {
    id: "games",
    label: "3D & Games",
    icon: Gamepad2,
    prompt:
      "Hi Bhavinash — interested in chatting about 3D mechanics, puzzle systems, or atmospheric game prototypes.",
    tags: ["3D Mechanics", "Puzzle Logic", "Atmosphere", "Gameplay"],
  },
  {
    id: "hello",
    label: "Quick Hello",
    icon: MessageSquare,
    prompt: "Hi Bhavinash — great portfolio! Would be awesome to connect on LinkedIn.",
    tags: ["Curiosity", "Hackathons", "Learning", "Community"],
  },
] as const;

const workflowSteps = [
  {
    n: "01",
    title: "Share the spark",
    detail:
      "Pick a topic above or shape a quick intro note — whether it’s an AI idea, UI prototype, game concept, or hackathon collab.",
  },
  {
    n: "02",
    title: "Connect directly",
    detail:
      "Copy your shaped note with one click and open LinkedIn or inspect open repositories on GitHub.",
  },
  {
    n: "03",
    title: "Design & iterate",
    detail:
      "Explore possibilities together through rapid Figma wireframes, clean React interfaces, or experimental builds.",
  },
] as const;

function ContactLab() {
  const reduce = useReducedMotion();
  const depth = usePointerDepth(5);
  const composerRef = useRef<HTMLDivElement>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0].id);
  const [note, setNote] = useState<string>(topics[0].prompt);
  const [copiedNote, setCopiedNote] = useState(false);
  const [copiedHandle, setCopiedHandle] = useState<"linkedin" | "github" | null>(null);
  const [showWorkflow, setShowWorkflow] = useState(false);

  const activeTopic = topics.find((t) => t.id === selectedTopicId) ?? topics[0];

  const selectTopic = (id: string) => {
    setSelectedTopicId(id);
    const match = topics.find((t) => t.id === id);
    if (match) setNote(match.prompt);
  };

  const copyText = async (value: string, kind: "note" | "linkedin" | "github") => {
    try {
      await navigator.clipboard.writeText(value);
      if (kind === "note") {
        setCopiedNote(true);
        window.setTimeout(() => setCopiedNote(false), 2200);
      } else {
        setCopiedHandle(kind);
        window.setTimeout(() => setCopiedHandle(null), 2200);
      }
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const scrollToComposer = () => {
    composerRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <div className="pt-36 md:pt-40">
      {/* 01 — HERO CONNECTION LAB */}
      <section
        data-rail-label="Lab"
        className="relative overflow-hidden px-5 pb-16 md:px-10 md:pb-24"
      >
        <div aria-hidden className="hero-aura pointer-events-none absolute inset-0 opacity-70" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/85">
              <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden>
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-primary" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              <span>The Connection Lab</span>
            </div>

            <h1 className="mt-7 font-display text-6xl leading-[0.9] tracking-tight md:text-8xl xl:text-[5.75rem]">
              <SplitText as="span" immediate delay={0.04} text="Have an idea?" className="block" />
              <motion.span
                initial={{ y: reduce ? 0 : 18, opacity: reduce ? 1 : 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: reduce ? 0 : 0.55,
                  delay: reduce ? 0 : 0.14,
                  ease: easeOut,
                }}
                className="mt-1 block italic text-primary"
              >
                Let’s build it together.
              </motion.span>
            </h1>

            <RevealBlock delay={0.12}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                A project, a creative thought, a collaboration, or simply a conversation across AI,
                software, UI/UX design, or 3D games — I’d love to hear from you.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.16}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={scrollToComposer}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-all duration-150 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_14px_34px_-10px_oklch(0.5327_0.2414_264.89/0.55)] active:scale-[0.97]"
                  >
                    <span>Start a conversation</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </Magnetic>

                <button
                  type="button"
                  onClick={() => setShowWorkflow((v) => !v)}
                  aria-expanded={showWorkflow}
                  className="group inline-flex items-center gap-3 rounded-full border border-border bg-card/90 px-5 py-3 text-sm font-medium text-foreground transition-all duration-150 hover:border-primary/60 hover:text-primary active:scale-[0.97]"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background transition-colors group-hover:border-primary group-hover:text-primary">
                    <Play className="h-2.5 w-2.5 translate-x-[0.5px]" />
                  </span>
                  <span>{showWorkflow ? "Hide lab flow" : "See how it works"}</span>
                </button>
              </div>
            </RevealBlock>
          </div>

          {/* Right Spatial Signal Hub (Sculpted Hardware Keycaps + 3D Cube, zero mascot/robot) */}
          <div
            className="id-perspective lg:col-span-5"
            onPointerMove={depth.onPointerMove}
            onPointerLeave={depth.onPointerLeave}
          >
            <motion.div
              style={{ rotateX: depth.rotateX, rotateY: depth.rotateY }}
              transition={{ duration: 0.25, ease: easeOut }}
            >
              <SpotlightSurface className="rounded-3xl">
                <div className="dot-grid-subtle relative overflow-hidden rounded-3xl border border-primary/25 bg-[color-mix(in_oklab,var(--primary)_6%,var(--card))] p-7 shadow-lg">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      <MapPin className="h-3.5 w-3.5" /> Hyderabad · IST (UTC+5:30)
                    </span>
                    <span>Channel Ready</span>
                  </div>

                  {/* Interactive Orbital Core */}
                  <div className="relative my-8 flex h-56 items-center justify-center">
                    <div
                      aria-hidden
                      className="animate-spin-slow absolute h-52 w-52 rounded-full border border-dashed border-primary/35"
                    />
                    <div
                      aria-hidden
                      className="animate-spin-reverse-slow absolute h-36 w-36 rounded-full border border-foreground/15"
                    />

                    {/* Orbiting Sculpted Keycaps synced with active topic */}
                    <div className="absolute left-3 top-2">
                      <KeycapTile
                        name="React"
                        label="Software"
                        size="md"
                        highlighted={selectedTopicId === "software"}
                        tilt="-8deg"
                        floatClass="animate-float-y"
                        onClick={() => selectTopic("software")}
                      />
                    </div>
                    <div className="absolute right-3 top-3">
                      <KeycapTile
                        name="NVIDIA NIM"
                        label="AI"
                        size="md"
                        accent={selectedTopicId === "ai"}
                        highlighted={selectedTopicId === "ai"}
                        tilt="7deg"
                        floatClass="animate-float-y-reverse"
                        delay="-1.1s"
                        onClick={() => selectTopic("ai")}
                      />
                    </div>
                    <div className="absolute bottom-2 left-4">
                      <KeycapTile
                        name="Figma"
                        label="UI/UX"
                        size="md"
                        highlighted={selectedTopicId === "design"}
                        tilt="6deg"
                        floatClass="animate-float-y-reverse"
                        delay="-1.8s"
                        onClick={() => selectTopic("design")}
                      />
                    </div>
                    <div className="absolute bottom-2 right-4">
                      <KeycapTile
                        name="3D Exploration"
                        label="3D & Games"
                        size="md"
                        dark
                        highlighted={selectedTopicId === "games"}
                        tilt="-6deg"
                        floatClass="animate-float-y"
                        delay="-0.7s"
                        onClick={() => selectTopic("games")}
                      />
                    </div>

                    <WireframeCube size={62} speed="slow" />
                  </div>

                  {/* Active topic status strip */}
                  <div className="flex items-center justify-between rounded-xl border border-border bg-background/95 px-4 py-3 font-mono text-[11px]">
                    <span className="flex items-center gap-2 text-primary">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Active Focus: {activeTopic.label}</span>
                    </span>
                    <span className="hidden text-muted-foreground sm:inline">Click any icon</span>
                  </div>
                </div>
              </SpotlightSurface>
            </motion.div>
          </div>
        </div>

        {/* Expressive flowing cobalt signal spline + Direct Reach Frosted Pill Dock */}
        <div className="relative mx-auto mt-16 max-w-7xl">
          <svg
            viewBox="0 0 1200 72"
            fill="none"
            className="pointer-events-none h-12 w-full md:h-16"
            aria-hidden
          >
            <defs>
              <linearGradient
                id="lab-wave"
                x1="0"
                y1="0"
                x2="1200"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.15" />
                <stop offset="35%" stopColor="var(--primary)" stopOpacity="0.85" />
                <stop offset="70%" stopColor="var(--primary)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M0 44 C 240 68, 420 10, 660 36 C 890 60, 1040 16, 1200 32"
              stroke="url(#lab-wave)"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="195" cy="52" r="4.5" fill="var(--primary)" />
            <circle cx="195" cy="52" r="10" stroke="var(--primary)" strokeOpacity="0.25" />
          </svg>

          <div
            data-rail-label="Direct"
            className="mt-4 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Or reach me directly
            </span>

            {/* Verified Frosted Pill Channel Dock */}
            <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/90 px-5 py-3.5 shadow-sm backdrop-blur-md md:rounded-full md:px-7 lg:w-auto lg:gap-8">
              <div className="flex items-center gap-2.5 text-sm">
                <Compass className="h-4 w-4 text-primary" />
                <span className="font-medium">Hyderabad, India</span>
              </div>

              <span aria-hidden className="hidden h-4 w-px bg-border sm:block" />

              <div className="flex items-center gap-2 text-sm">
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-draw inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary"
                >
                  <span>github/bhavinash64-cpu</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
                </a>
                <button
                  type="button"
                  onClick={() => void copyText(github, "github")}
                  aria-label="Copy GitHub URL"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border/80 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {copiedHandle === "github" ? (
                    <Check className="h-3 w-3 text-primary" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>

              <span aria-hidden className="hidden h-4 w-px bg-border sm:block" />

              <div className="flex items-center gap-2 text-sm">
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-draw inline-flex items-center gap-1.5 font-medium transition-colors hover:text-primary"
                >
                  <span>in/bhavinash-vemuluri</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
                </a>
                <button
                  type="button"
                  onClick={() => void copyText(linkedin, "linkedin")}
                  aria-label="Copy LinkedIn URL"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border/80 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {copiedHandle === "linkedin" ? (
                    <Check className="h-3 w-3 text-primary" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expandable Interactive Collaboration Flow ("See how it works") */}
      <AnimatePresence>
        {showWorkflow && (
          <motion.section
            initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: easeOut }}
            className="overflow-hidden border-y border-border bg-card/50 px-5 md:px-10"
          >
            <div className="mx-auto max-w-7xl py-16">
              <Eyebrow className="text-primary">Lab workflow</Eyebrow>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">How a conversation starts.</h2>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {workflowSteps.map((step) => (
                  <SpotlightSurface key={step.n} className="rounded-2xl">
                    <div className="h-full rounded-2xl border border-border bg-background/95 p-6 transition-colors hover:border-primary/45">
                      <span className="font-mono text-xs uppercase tracking-widest text-primary">
                        {step.n}
                      </span>
                      <h3 className="mt-3 font-display text-3xl">{step.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {step.detail}
                      </p>
                    </div>
                  </SpotlightSurface>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* 02 — INTERACTIVE CONVERSATION COMPOSER */}
      <section
        ref={composerRef}
        data-rail-label="Composer"
        className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28"
      >
        <AnimatedRule className="mb-12" />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Shape your message</Eyebrow>
            <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-6xl">
              Quick <span className="italic text-primary">Note</span> Builder.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Pick a collaboration topic below to draft an intro message, customize it, copy it to
              your clipboard, and jump straight to LinkedIn.
            </p>

            <div className="mt-8 space-y-2.5">
              {topics.map((topic) => {
                const Icon = topic.icon;
                const active = topic.id === selectedTopicId;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => selectTopic(topic.id)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-150 active:scale-[0.99] ${
                      active
                        ? "border-primary bg-primary/10 text-foreground shadow-xs"
                        : "border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <Icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} />
                      {topic.label}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase ${
                        active ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {active ? "Selected" : "Select"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <SpotlightSurface className="h-full rounded-3xl">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card/85 p-6 shadow-sm md:p-9">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    <span className="text-primary">Topic · {activeTopic.label}</span>
                    <span>Direct LinkedIn Handoff</span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeTopic.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setNote((cur) =>
                            cur.includes(tag) ? cur : `${cur.trim()} (Focus: ${tag})`,
                          )
                        }
                        className="rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>

                  <label htmlFor="connection-note" className="sr-only">
                    Custom intro message
                  </label>
                  <textarea
                    id="connection-note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={5}
                    className="mt-5 w-full resize-none rounded-2xl border border-border bg-background/95 p-4 text-sm leading-relaxed text-foreground outline-none transition-colors focus:border-primary md:text-base"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <button
                    type="button"
                    onClick={() => void copyText(note, "note")}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 font-mono text-xs uppercase tracking-wider transition-all hover:border-primary hover:text-primary active:scale-95"
                  >
                    {copiedNote ? (
                      <Check className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedNote ? "Message Copied" : "Copy Note"}</span>
                  </button>

                  <Magnetic strength={0.16}>
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="Talk"
                      className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>Open LinkedIn Profile</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </Magnetic>
                </div>
              </div>
            </SpotlightSurface>
          </div>
        </div>
      </section>
    </div>
  );
}
