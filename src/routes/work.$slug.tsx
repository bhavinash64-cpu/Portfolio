import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Cpu,
  Database,
  ExternalLink,
  KeyRound,
  Layout,
  PenTool,
  Server,
  Sparkles,
} from "lucide-react";
import {
  AnimatedRule,
  Eyebrow,
  Magnetic,
  RevealBlock,
  ScrubText,
  SplitText,
} from "@/components/motion";
import { ProjectVisual } from "@/components/project-visual";
import { StrangerThingsExperience } from "@/components/stranger-things/StrangerThingsExperience";
import { Button } from "@/components/ui/button";
import { projects, portfolioMeta, type TechGroupName } from "@/lib/content";

const groupIcons: Record<TechGroupName, typeof Layout> = {
  FRONTEND: Layout,
  BACKEND: Server,
  DATABASE: Database,
  AUTHENTICATION: KeyRound,
  "AI / APIS": Cpu,
  "INFRASTRUCTURE / HOSTING": Cloud,
  "TOOLS / DESIGN": PenTool,
};

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const i = projects.findIndex((p) => p.slug === params.slug);
    const project = projects[i];
    const prev = projects[(i - 1 + projects.length) % projects.length];
    const next = projects[(i + 1) % projects.length];
    if (!project || !prev || !next) throw notFound();
    return { project, prev, next, number: String(i + 1).padStart(2, "0") };
  },
  head: ({ loaderData }) => ({
    meta: portfolioMeta(
      loaderData?.project.title ?? "Project unavailable",
      loaderData?.project.summary ?? "This project is unavailable.",
    ),
  }),
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectError,
  component: ProjectPage,
});

function ProjectNotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-5 pt-28 md:px-10">
      <Eyebrow>Work / Project not found</Eyebrow>
      <h1 className="mt-4 font-display text-5xl md:text-7xl">Case study unavailable.</h1>
      <p className="mt-4 text-muted-foreground">
        That project URL doesn’t match an existing entry in this portfolio.
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild className="rounded-full">
          <Link to="/work">Browse All Projects</Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/">Go Home</Link>
        </Button>
      </div>
    </section>
  );
}

function ProjectError({ reset }: { error: unknown; reset: () => void }) {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-5 pt-28 md:px-10">
      <Eyebrow>Work / Unable to load</Eyebrow>
      <h1 className="mt-4 font-display text-5xl md:text-7xl">Couldn’t load this project.</h1>
      <p className="mt-4 text-muted-foreground">
        Something interrupted loading this case study. You can retry or return to the full Work
        catalogue.
      </p>
      <div className="mt-8 flex gap-3">
        <Button onClick={reset} className="rounded-full">
          Try Again
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/work">All Projects</Link>
        </Button>
      </div>
    </section>
  );
}

function ProjectPage() {
  const { project: p, prev, next, number } = Route.useLoaderData();

  const isGames = p.discipline === "Games";
  const isFigma = p.discipline === "Figma";

  return (
    <article key={p.slug}>
      <header className={`px-5 pb-14 pt-36 md:px-10 md:pt-40 ${isGames ? "dark-section" : ""}`}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-primary">{number}</span>
              <Eyebrow className={isGames ? "text-white/70" : undefined}>
                {p.discipline === "Figma"
                  ? "Figma / Creative Exploration"
                  : `${p.discipline} / Case Study`}
              </Eyebrow>
            </div>
            <Link
              to="/work"
              className={`inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider transition-colors hover:text-primary ${
                isGames ? "text-white/80" : "text-muted-foreground"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Work</span>
            </Link>
          </div>

          <SplitText
            as="h1"
            immediate
            delay={0.08}
            text={p.title}
            className="mt-6 max-w-6xl font-display text-5xl leading-[0.95] md:text-8xl"
          />

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase ${
                  isGames
                    ? "border-white/20 bg-white/10 text-white"
                    : "border-border bg-card text-foreground"
                }`}
              >
                {p.status}
              </span>
              {p.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase ${
                    isGames
                      ? "border-white/15 bg-white/5 text-white/80"
                      : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {p.prototypeRoute && (
                <Magnetic strength={0.14}>
                  <Button asChild size="sm" className="rounded-full">
                    <Link to={p.prototypeRoute}>
                      <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                      Launch Prototype
                    </Link>
                  </Button>
                </Magnetic>
              )}
              {p.website && (
                <Magnetic strength={0.14}>
                  <Button asChild size="sm" className="rounded-full">
                    <a href={p.website} target="_blank" rel="noreferrer">
                      Live Website
                      <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </Magnetic>
              )}
              {p.repository && (
                <Magnetic strength={0.14}>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className={`rounded-full ${isGames ? "border-white/25 text-white hover:bg-white/10" : ""}`}
                  >
                    <a href={p.repository} target="_blank" rel="noreferrer">
                      Source Code
                      <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </Magnetic>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className={isGames ? "dark-section pb-16" : ""}>
        <div className="mx-auto max-w-7xl overflow-hidden px-5 md:px-10">
          <ProjectVisual project={p} immediate className="max-h-[78vh] w-full" />
          <p
            className={`mt-4 font-mono text-[11px] uppercase tracking-wider ${
              isGames ? "text-white/60" : "text-muted-foreground"
            }`}
          >
            {p.screenshot
              ? "Screenshot of the linked public website."
              : p.thumbnail
                ? "Project visual thumbnail."
                : isFigma
                  ? "Original Figma screenshots have not been supplied yet — showing deliberate title artwork."
                  : "Original project screenshots are not yet available — showing deliberate title artwork."}
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
        <ScrubText
          text={p.summary}
          className="max-w-5xl font-display text-4xl leading-tight md:text-6xl"
        />

        {isFigma && (
          <div className="mt-8 rounded-2xl border border-primary/25 bg-primary/5 p-6">
            <Eyebrow className="text-primary">Creative Disclaimer</Eyebrow>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground/85">
              This is a personal UI/UX design exploration created for creative study and learning.
              It is not an official product and is not affiliated with or endorsed by the franchise.
            </p>
          </div>
        )}

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            {(p.overview || p.problem || p.purpose) && (
              <RevealBlock>
                <div className="space-y-6 border-t border-border pt-7">
                  <Eyebrow>01 — Overview & Purpose</Eyebrow>
                  {p.overview && (
                    <div>
                      <h2 className="font-display text-3xl">Project Overview</h2>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{p.overview}</p>
                    </div>
                  )}
                  {p.problem && (
                    <div>
                      <h3 className="font-display text-2xl">Problem & Idea</h3>
                      <p className="mt-1.5 leading-relaxed text-muted-foreground">{p.problem}</p>
                    </div>
                  )}
                  {p.purpose && (
                    <div>
                      <h3 className="font-display text-2xl">Purpose</h3>
                      <p className="mt-1.5 leading-relaxed text-muted-foreground">{p.purpose}</p>
                    </div>
                  )}
                </div>
              </RevealBlock>
            )}

            {p.features && p.features.length > 0 && (
              <RevealBlock delay={0.05}>
                <div className="border-t border-border pt-7">
                  <Eyebrow>02 — Core Features</Eyebrow>
                  <ul className="mt-5 space-y-3">
                    {p.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 rounded-xl border border-border bg-card/65 p-4 text-sm leading-relaxed text-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealBlock>
            )}

            {(p.architecture || p.designApproach || p.challenges) && (
              <RevealBlock delay={0.08}>
                <div className="space-y-6 border-t border-border pt-7">
                  <Eyebrow>03 — Architecture, Design & Status</Eyebrow>
                  {p.architecture && (
                    <div>
                      <h3 className="font-display text-2xl">Architecture & Technical Decisions</h3>
                      <p className="mt-1.5 leading-relaxed text-muted-foreground">
                        {p.architecture}
                      </p>
                    </div>
                  )}
                  {p.designApproach && (
                    <div>
                      <h3 className="font-display text-2xl">Design Approach</h3>
                      <p className="mt-1.5 leading-relaxed text-muted-foreground">
                        {p.designApproach}
                      </p>
                    </div>
                  )}
                  {p.challenges && (
                    <div>
                      <h3 className="font-display text-2xl">Current Status & Notes</h3>
                      <p className="mt-1.5 leading-relaxed text-muted-foreground">{p.challenges}</p>
                    </div>
                  )}
                </div>
              </RevealBlock>
            )}

            {p.body.length > 0 && (
              <div className="grid gap-6 border-t border-border pt-7 md:grid-cols-2">
                {p.body.map((text) => (
                  <RevealBlock key={text}>
                    <p className="leading-relaxed text-muted-foreground">{text}</p>
                  </RevealBlock>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-6 rounded-2xl border border-border bg-card/80 p-6 md:p-8">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <Eyebrow>Technology Stack</Eyebrow>
                <span className="font-mono text-[10px] uppercase text-primary">Verified Stack</span>
              </div>

              {p.techGroups && p.techGroups.length > 0 ? (
                <div className="space-y-5">
                  {p.techGroups.map((group) => {
                    const GroupIcon = groupIcons[group.group] ?? Layout;
                    return (
                      <div key={group.group} className="group/stack">
                        <div className="flex items-center gap-2">
                          <GroupIcon className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover/stack:scale-110" />
                          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                            {group.group}
                          </p>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              tabIndex={0}
                              className="inline-flex cursor-default items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary focus-visible:border-primary focus-visible:outline-none"
                            >
                              <span className="h-1 w-1 rounded-full bg-primary/70" aria-hidden />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Source code configuration for this project has not been published yet. Focus
                    areas recorded:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2.5 border-t border-border pt-5">
                {p.website && (
                  <Button asChild className="w-full justify-between rounded-full">
                    <a href={p.website} target="_blank" rel="noreferrer">
                      <span>Visit Live Website</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                {p.repository && (
                  <Button asChild variant="outline" className="w-full justify-between rounded-full">
                    <a href={p.repository} target="_blank" rel="noreferrer">
                      <span>Inspect GitHub Repository</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                )}
                {p.prototypeRoute && (
                  <Button asChild className="w-full justify-between rounded-full">
                    <Link to={p.prototypeRoute}>
                      <span>Open Fullscreen Prototype</span>
                      <Sparkles className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </aside>
        </div>

        {p.slug === "stranger-things" && (
          <div className="mt-20">
            <div className="mb-4 flex items-center justify-between gap-4">
              <Eyebrow>Interactive Figma-to-Code Prototype</Eyebrow>
              <Link
                to="/stranger-things"
                className="font-mono text-xs uppercase text-primary hover:underline"
              >
                Open fullscreen ↗
              </Link>
            </div>
            <StrangerThingsExperience embedded />
          </div>
        )}
      </section>

      <nav
        aria-label="Project navigation"
        className="border-t border-border bg-card/50 px-5 py-16 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <AnimatedRule className="mb-10" />
          <div className="grid gap-8 md:grid-cols-3 md:items-center">
            <Link to="/work/$slug" params={{ slug: prev.slug }} className="group block">
              <Eyebrow>← Previous project</Eyebrow>
              <p className="mt-2 font-display text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">
                <ArrowLeft className="mr-2 inline h-5 w-5 transition-transform group-hover:-translate-x-1" />
                {prev.title}
              </p>
            </Link>

            <div className="flex justify-start md:justify-center">
              <Magnetic strength={0.15}>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 font-mono text-xs uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
                >
                  All Projects ({projects.length})
                </Link>
              </Magnetic>
            </div>

            <Link
              to="/work/$slug"
              params={{ slug: next.slug }}
              className="group block md:text-right"
            >
              <Eyebrow>Next project →</Eyebrow>
              <p className="mt-2 font-display text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">
                {next.title}
                <ArrowRight className="ml-2 inline h-5 w-5 transition-transform group-hover:translate-x-1" />
              </p>
            </Link>
          </div>
        </div>
      </nav>
    </article>
  );
}
