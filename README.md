# ContentFlow

AI content operating system — foundation (Phase 1–2 of the build plan).

## What's in this ZIP

- Next.js 15 App Router project skeleton, strict TypeScript
- Tailwind config wired to CSS-variable design tokens (`app/globals.css`, `lib/design-tokens.ts`)
- Core UI primitives: `Button`, `Card`, `Badge`, `Skeleton` (`components/ui/`)
- `app/page.tsx` — a design-system showcase (temporary; replaced by the real dashboard in Phase 5)
- Prisma-ready `.env.example`, ESLint flat config, `components.json` for adding more shadcn/ui primitives

**Not included yet:** sidebar/app shell, dashboard, Content Hub, Calendar, AI Studio, Research Feed,
Analytics, Automation, Prisma schema, Clerk auth. This ZIP was hand-written outside a real npm
environment (no network access), so **nothing here has been installed or built yet** — treat it as
a scaffold, not a verified build.

## First run (do this before anything else)

```bash
npm install
npm run dev
```

Fix whatever `npm install` or `next dev` surface first — dependency versions in `package.json` were
picked for compatibility but pinned by hand, not resolved by a real installer, so expect to bump a
few. Run `npm run lint` and `npm run typecheck` too before building on top of this.

## Design tokens

Colors, radius, and motion values live in two places that must stay in sync:

- `app/globals.css` — CSS variables, used by Tailwind classes
- `lib/design-tokens.ts` — the same values in TS, for anywhere Tailwind classes don't reach
  (Recharts props, inline SVG, Framer Motion variants)

Radius scale: `rounded-control` (10px, inputs) · `rounded-button` (14px) · `rounded-card` (18px) ·
`rounded-panel` (22px, large surfaces like modals/drawers).

## Next phases (suggested prompts for Claude Code)

Run each as its own session once the previous one builds clean. Point Claude Code at this repo and
at `lib/design-tokens.ts` each time so nothing drifts from the foundation above.

1. **App shell + sidebar** — 280px black sidebar (`bg-sidebar`, `text-sidebar-foreground`), the nav
   sections from the brief, bottom workspace/profile card, collapsible with Framer Motion. Wrap
   `app/(dashboard)/layout.tsx` around it; move today's `app/page.tsx` content out of the way.
2. **Dashboard** — greeting hero, KPI cards, AI Daily Brief (centerpiece card), quick actions,
   publishing schedule preview. Use `Card`/`Badge`/`Skeleton` from `components/ui/`.
3. **Content Hub** — drafts/scheduled/published/archive views, TipTap editor, autosave.
4. **Calendar** — month/week/day views, dnd-kit drag scheduling, platform filters.
5. **Kanban** — Ideas → Research → Writing → Design → Review → Scheduled → Published, dnd-kit.
6. **AI Research Feed** — source timeline cards (summary, source, impact, "Create Post").
7. **AI Studio** — generation workspace for posts/threads/blogs/newsletters/hooks/CTAs.
8. **Analytics** — Recharts dashboards using `chartPalette` from `lib/design-tokens.ts`.
9. **Automation** — node-based workflow builder (dnd-kit or a lightweight custom canvas).
10. **Backend + Prisma schema + seed data**, then **Clerk auth** wired to route protection.
11. **Polish pass** — responsive audit, empty states, error states, reduced-motion check.

Each phase: `npm run lint && npm run typecheck && npm run build` before moving on. Don't start a
phase until the previous one is green.
