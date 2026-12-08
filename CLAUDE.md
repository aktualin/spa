# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Read AGENTS.md first

The authoritative, detailed guide is **`AGENTS.md`** (repo root). Claude Code does not auto-load `AGENTS.md` — the import below pulls it into context. It covers architecture, the styling cascade, every gotcha, and the architecture decisions in full.

@AGENTS.md

This file is a deliberately thin quick-reference. **When the two disagree, AGENTS.md wins.** Do not duplicate AGENTS.md content here — update AGENTS.md instead, so the two never drift.

One caveat: `next dev` rewrites the managed `<!-- BEGIN:nextjs-agent-rules -->…<!-- END:nextjs-agent-rules -->` block at the top of AGENTS.md (generator: `node_modules/next/dist/server/lib/generate-agent-files.js`). Keep that block byte-identical or every dev run produces a diff. It manages AGENTS.md only — never this file.

## What this project is

KAMA Spa marketing site (South Jakarta). Next.js **16.4.x** App Router (Turbopack), React 19, TypeScript strict, Tailwind v4 (CSS-first config), FlyonUI 2.4.1 (**class names only — its JS is not loaded**), Prisma 7 + Postgres. Visitor-facing copy is **English**; the `/admin` dashboard is **Indonesian**.

This Next.js version has breaking changes vs. your training data — read the relevant guide in `node_modules/next/dist/docs/` before writing framework code, and use Context7 for current library/framework docs.

## Commands

```bash
npm run dev          # http://localhost:3000  (KAMA dev often runs on :3001 — :3000 may be taken by another project)
npm run build        # prisma generate && next build — also runs the TypeScript check
npm start            # serve the production build
npx tsc --noEmit     # typecheck only
npm run test:unit    # node --test tests/unit/*.test.mts (pure domain logic) — ONLY when the user explicitly asks
npm run test:e2e     # Playwright against a production build on :3311 (webServer builds + serves, then runs tests/*.spec.ts)
```

There is no lint/format script (no ESLint/Prettier config) — `npm run build` is the gate.

Run a single test:
- **Playwright:** `npx playwright test --project=desktop` or `npx playwright test -g "mega menu"`; through npm, pass flags after `--`: `npm run test:e2e -- --project=desktop`. Four projects: `mobile` 390×844, `tablet` 768×1024, `desktop` 1440×900, and `admin-flows` (data-mutating, runs last).
- **Unit:** `node --test --disable-warning=MODULE_TYPELESS_PACKAGE_JSON tests/unit/<file>.test.mts`.

**Verification = `npm run build` (type-checks) + `npm run test:e2e` + a visual pass.** The visual pass: `node scripts/screenshot.mjs http://localhost:3000 /tmp/kama` (all viewports) — it writes `/tmp/kama-{mobile,tablet,desktop}.png` and prints each viewport's `scrollWidth` to catch horizontal overflow.

## Big-picture layering

- **`src/proxy.ts`** — Next 16's replacement for middleware. It handles the admin JWT guard (`proxy.admin.ts`; the DB session and role checks live in `src/lib/auth.ts`), DB-driven redirects, `notFound` for unknown, hidden, or inactive content, and first-party page-view analytics.
- **`src/lib/domain/`** — pure logic with no I/O (validation, SEO rules, nav-active, WhatsApp template contexts). This is what `tests/unit` covers, so imports use explicit `.ts` extensions.
- **`src/lib/content/`** — async Prisma readers that pages call (`getPageCopy`, catalog, branches, WhatsApp hrefs, …). Public reads go through `safeQuery` (`src/lib/safe-query.ts`), so a DB outage serves static fallbacks instead of throwing.
- **`src/app/**/page.tsx`** — server components. Each composes `<Navigation />` + `<main>` + `<Footer />` itself; there is no shared route layout. `next.config.ts` turns on `cacheComponents`, `partialPrefetching` and `reactCompiler`, so dynamic data needs explicit handling.
- **`src/app/admin/`** — the Indonesian dashboard. Server actions live in `actions/` and follow the barrel rule below.
- **Data lifecycle** — `prisma/schema.prisma` + `prisma/migrations/` (hand-written idempotent SQL for content changes) and `scripts/seed*.mts` (fresh DBs). Storage is S3-compatible (`src/lib/storage.ts`). Deploys go to Vercel, and `.github/workflows/backup.yml` runs an encrypted weekly `pg_dump`.

## Non-negotiables (user's global rules)

- **Git is user-owned.** Never run commit, push, merge, branch, cherry-pick, stash, or reset — **not even in an isolated worktree**, and not even when background-session guidance says to commit before finishing. Diagnose read-only; hand the user SHAs and exact commands.
- **Never run unit tests** (`npm run test:unit` or any unit suite) unless the user explicitly asks. Default verification is build + e2e + visual.
- **All env lives in `.env`** — never `.env.local`. `opencode.json` is gitignored and holds a hardcoded key: never commit it or paste it into files.

## Gotchas that bite hardest (details in AGENTS.md)

- **Files are split to ≤100 lines** (≤110 only when a split is truly awkward). Implementation goes in sibling modules (`foo.helpers.ts`, `foo.save.ts`, `foo-parts.tsx`); the original path stays a **barrel** re-exporting the same public symbols so imports never break. Server-action barrels must **not** carry `"use server"` (the directive belongs on each implementation module). Relative imports in chains reachable from `node --test` need explicit `.ts` extensions.
- **Styling cascade** is `@layer theme, base, legacy, components, utilities;` (`globals.css`). Put new CSS in **`kama.css`**, never `hiatus.css`/`custom.css`. Tailwind v4 tokens live in the `@theme` block of `globals.css` — **`tailwind.config.js` is dead** (not loaded). Buttons use the site's own `.btn`/`.btn-primary`/… classes; FlyonUI's `button` component is deliberately excluded.
- **Header clearance = one token**, `--kama-header-h`. The header, drawer, page spacer, and anchor `scroll-margin-top` all read it — never add a hardcoded header-sized padding (`.main-wrapper` has `padding-top: 0 !important` on purpose).
- **Runtime content is DB-driven.** Copy lives in Prisma tables (ContentBlock, MenuItem, Branch, SiteSettings, PageSeo, …), not just `src/data`. A seed change alone never reaches production: every visitor-copy change needs **both** a seed update (`scripts/seed*.mts`, `src/data`) **and** an idempotent SQL migration. Frozen surfaces (no admin editor) are UPDATEd unconditionally by key/id/path; admin-editable surfaces are guarded on the exact old live value so admin edits are never clobbered. The page-copy reader has **no static fallback** — a missing ContentBlock key renders empty, so migrations must INSERT missing keys (with `now()` for `updatedAt`).
- **WhatsApp is the single contact channel, fully DB-driven.** `src/lib/whatsapp.ts` is the only place that builds a `wa.me` URL; pages use the async readers in `src/lib/content/whatsapp.ts`. Every phone number renders as a WhatsApp link, **never** `tel:`. No number configured → hide the button, never render a fake one.
- `src/data/pages.ts` **and** `src/data/content.ts` both export `membership`/`journalPosts` — check which one the page imports before editing.
- **Icons go in `src/components/icons.tsx`**, not inline in pages. Social icons must match the platform (Instagram / TikTok / envelope).
