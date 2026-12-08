import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import {
  AnimatedRule,
  Eyebrow,
  Magnetic,
  RevealBlock,
  ScrubText,
  SplitText,
} from "@/components/motion";
import { articles, portfolioMeta } from "@/lib/content";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const i = articles.findIndex((a) => a.slug === params.slug);
    const article = articles[i];
    const prev = articles[(i - 1 + articles.length) % articles.length];
    const next = articles[(i + 1) % articles.length];
    if (!article || !prev || !next) throw notFound();
    return { article, prev, next };
  },
  head: ({ loaderData }) => ({
    meta: portfolioMeta(
      loaderData?.article.title ?? "Journal unavailable",
      loaderData?.article.dek ?? "This journal entry is unavailable.",
    ),
  }),
  component: ArticlePage,
});

function ArticlePage() {
  const { article: a, prev, next } = Route.useLoaderData();
  const body = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: body,
    offset: ["start center", "end center"],
  });
  const read = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <article key={a.slug}>
      <div aria-hidden className="fixed bottom-6 left-6 z-30">
        <svg
          viewBox="0 0 36 36"
          className="h-10 w-10 -rotate-90 rounded-full bg-background/85 shadow-sm backdrop-blur-md"
        >
          <circle cx="18" cy="18" r="15" className="fill-none stroke-border" strokeWidth="2" />
          <motion.circle
            cx="18"
            cy="18"
            r="15"
            className="fill-none stroke-primary"
            strokeWidth="2"
            style={{ pathLength: read }}
          />
        </svg>
      </div>

      <header className="mx-auto max-w-5xl px-5 pt-36 text-center md:px-10 md:pt-40">
        <div className="flex items-center justify-center gap-3">
          <Eyebrow>{a.section}</Eyebrow>
          <span className="font-mono text-[11px] uppercase text-muted-foreground">
            · {a.contextLabel} · {a.readTime}
          </span>
        </div>
        <SplitText
          as="h1"
          immediate
          delay={0.08}
          text={a.title}
          className="mx-auto mt-6 max-w-5xl font-display text-5xl leading-tight md:text-8xl"
        />
        <RevealBlock delay={0.12}>
          <p className="mx-auto mt-7 max-w-2xl font-display text-2xl italic text-muted-foreground">
            {a.dek}
          </p>
        </RevealBlock>
        <div className="mt-8 flex justify-center">
          <Link
            to="/journal"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Journal</span>
          </Link>
        </div>
      </header>

      <div
        ref={body}
        className="mx-auto max-w-[66ch] px-5 py-20 text-lg leading-relaxed md:text-xl"
      >
        {a.body.map((b, i) =>
          b.type === "p" ? (
            <RevealBlock key={i}>
              <p className={`mb-8 ${i === 0 ? "drop-cap" : ""}`}>{b.text}</p>
            </RevealBlock>
          ) : b.type === "h" ? (
            <h2 key={i} className="mb-6 mt-14 font-display text-4xl">
              {b.text}
            </h2>
          ) : (
            <blockquote key={i}>
              <ScrubText text={b.text} className="font-display text-4xl" />
            </blockquote>
          ),
        )}
      </div>

      <nav
        aria-label="Journal navigation"
        className="border-t border-border bg-card/45 px-5 py-16 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <AnimatedRule className="mb-10" />
          <div className="grid gap-8 md:grid-cols-3 md:items-center">
            <Link to="/journal/$slug" params={{ slug: prev.slug }} className="group block">
              <Eyebrow>← Previous / {prev.section}</Eyebrow>
              <p className="mt-2 font-display text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">
                <ArrowLeft className="mr-2 inline h-5 w-5 transition-transform group-hover:-translate-x-1" />
                {prev.title}
              </p>
            </Link>

            <div className="flex justify-start md:justify-center">
              <Magnetic strength={0.14}>
                <Link
                  to="/journal"
                  className="inline-flex items-center rounded-full border border-border bg-background px-6 py-3 font-mono text-xs uppercase tracking-wider transition-colors hover:border-primary hover:text-primary"
                >
                  All Journal Notes ({articles.length})
                </Link>
              </Magnetic>
            </div>

            <Link
              to="/journal/$slug"
              params={{ slug: next.slug }}
              className="group block md:text-right"
            >
              <Eyebrow>Up next / {next.section} →</Eyebrow>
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
