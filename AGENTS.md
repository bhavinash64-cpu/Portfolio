<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Motion architecture
- Reusable motion primitives live in src/components/motion.tsx (SplitText, RevealImage, ScrubText, VelocityMarquee, Magnetic); reuse them instead of ad-hoc fades. Why: consistent easing and reveal language.
- Pointer depth uses the shared usePointerDepth spring hook with stationary pointer targets; touch and reduced-motion modes remain still. Why: avoid geometry feedback and preserve accessible motion.
- Editorial reveals, rules and restrained parallax use shared motion primitives; reduced motion replaces pinned reels/stacks with normal-flow content and offscreen marquees pause. Why: keep reading accessible and avoid unnecessary continuous animation.
- Shared header, menu, cursor, Lenis smooth scroll and route curtain live in src/components/site-shell.tsx, mounted in __root.tsx. Why: one shell for all pages.
- framer-motion useTransform input ranges must stay within [0,1] for scroll progress. Why: out-of-range offsets throw in WAAPI and break hydration.
- Verified profile, project catalogue and journal entries live in src/lib/content.ts. Why: keep facts in one source and avoid fabricated case studies.

- ProjectVisual renders optional source-backed screenshots from the content catalogue, otherwise labelled title artwork; DigitalId is the only portrait host. Why: never misrepresent generated graphics as evidence of real work.
- The shared shell derives active navigation from route families, not scroll; /studio redirects to /about. Why: detail pages retain their correct tab and old URLs keep working.
