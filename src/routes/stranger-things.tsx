import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { StrangerThingsExperience } from "@/components/stranger-things/StrangerThingsExperience";
import { portfolioMeta } from "@/lib/content";
import type { StrangerTab } from "@/lib/stranger-things-data";

const validTabs: StrangerTab[] = ["home", "seasons", "characters", "monsters"];

export const Route = createFileRoute("/stranger-things")({
  validateSearch: (s: Record<string, unknown>): { tab?: StrangerTab } =>
    typeof s["tab"] === "string" && validTabs.includes(s["tab"] as StrangerTab)
      ? { tab: s["tab"] as StrangerTab }
      : {},
  head: () => ({
    meta: portfolioMeta(
      "Stranger Things — Interactive Figma Exploration",
      "A working React & Tailwind implementation of Bhavinash's Stranger Things Figma UI/UX design exploration.",
    ),
  }),
  component: StrangerThingsPage,
});

function StrangerThingsPage() {
  const { tab } = Route.useSearch();

  return (
    <StrangerThingsExperience
      initialTab={tab ?? "home"}
      showSplashInitially
      onExitPortfolio={
        <Link
          to="/work/$slug"
          params={{ slug: "stranger-things" }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/80 px-3.5 py-1.5 font-sans text-xs font-medium text-white backdrop-blur-md transition hover:border-[#ff0000] hover:text-[#ff3b3b]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
      }
    />
  );
}
