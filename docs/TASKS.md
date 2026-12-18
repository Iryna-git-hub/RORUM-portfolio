# Task backlog

Each task is one reviewable unit of work: ~1 hour, ≤ ~150 changed lines, one commit.
Run one with `/next-task T-03` in Claude Code. Tick the box only after the change is reviewed and committed.

Format: **Goal** · **Files** · **Done when** · **Verify**

---

## Phase 0 — Make the project trustworthy

- [x] **T-01 Verify the Sanity import**
  **Goal:** Confirm the new Sanity project contains the imported content and that the site and Studio read from it (not from the old client project).
  **Files:** none changed (read-only check; may add notes to `docs/PROGRESS.md`).
  **Done when:** project id in `.env.local` differs from the client's; Studio at `/studio` shows pages, events and images; the home page renders real content.
  **Verify:** `npm run dev`, open `/` and `/studio`; compare document counts with the old project (the owner runs `npx sanity documents query`).

- [x] **T-02 Add `.env.example`**
  **Goal:** Document every environment variable by name only, with a one-line comment each.
  **Files:** `.env.example`, `README.md` (setup section).
  **Done when:** a fresh clone can follow the README and start `npm run dev`.
  **Verify:** `git diff`; no real values or tokens appear anywhere.

- [x] **T-03 Fix TypeScript errors, batch 1**
  **Goal:** Get `npm run typecheck` from 41 errors to fewer by fixing the first group (same root cause).
  **Files:** decided in the plan step after running typecheck.
  **Done when:** the chosen group of errors is gone, nothing else changed.
  **Verify:** `npm run typecheck` (count before/after).

- [x] **T-04 Fix TypeScript errors, batch 2…n** — not needed: all 41 errors had one root cause, fixed in T-03.
  **Goal:** Repeat T-03 until typecheck is clean. Split into as many tasks as needed.
  **Verify:** `npm run typecheck` → 0 errors.

- [x] **T-05 Fix failing unit tests (form tests), batch 1** — not needed: all 873 tests already passed once `.env.example`/`.env.local` were complete.
  **Goal:** Find why the form tests fail, fix the root cause (not the assertions).
  **Verify:** `npm run test:unit` — report passing count before/after.

- [x] **T-06 Fix failing unit tests, batch 2…n** — not needed, see T-05.
  **Verify:** `npm run test:unit` → all green.

- [x] **T-07 Replace the old project id in tests**
  **Goal:** Remove the hard-coded client project id (`939cqwfo`) from `tests/event-sharing.spec.ts`; read it from env.
  **Files:** `tests/event-sharing.spec.ts`.
  **Verify:** `grep` finds no occurrence; the spec still lists/loads.

- [x] **T-08 Replace `.claude/settings.json` with the safe version**
  **Goal:** Remove the old allow-list (contains personal paths and risky `git`/`npm run *` permissions); add the new settings, hook and skill from the starter kit.
  **Files:** `.claude/settings.json`, `.claude/hooks/block-git-writes.mjs`, `.claude/skills/next-task/SKILL.md`.
  **Verify:** ask the agent to run `git status` (works) and `git add .` (blocked).

- [x] **T-09 GitHub Actions CI**
  **Goal:** On every push and pull request run `typecheck`, `lint`, `test:unit`.
  **Files:** `.github/workflows/ci.yml`.
  **Done when:** green check on a pull request.
  **Verify:** open the Actions tab on GitHub.

- [x] **T-10 Slim down the repo (decision first)** — decided: option A, do nothing now; revisit after T-17.
  **Goal:** Decide what to do with heavy media in git history (≈590 MB). Agent only prepares the options and the exact commands; the owner decides and runs them.
  **Result:** options, numbers and commands in `docs/REPO_SIZE.md`. Most of the size is in the current images, still used by the fallbacks that T-14…T-17 remove — rewrite history once, after those.

## Phase 1 — Deploy a preview

- [x] **T-11 Vercel preview deploy** — *Owner: manual, no agent*
  **Goal:** Deploy the current frontend + embedded Studio to Vercel Hobby.
  **Steps:**
  1. Vercel → Add New Project → import the GitHub repository (Framework: Next.js, build command stays `npm run build`).
  2. Add environment variables from `.env.example` (see T-02): `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN` (Viewer, read-only), plus the other variables the site needs. Do NOT add the write token.
  3. Deploy once. Copy the resulting `https://<project>.vercel.app` URL.
  4. Set `NEXT_PUBLIC_SITE_URL` to that URL and redeploy (the site rejects an unset or localhost value by design).
  5. sanity.io/manage → project → API → CORS origins → add the Vercel URL, with credentials allowed (needed for `/studio`).
  **Done when:** the preview URL renders real content in EN/DA/UK and `/studio` opens and loads data.
  **Verify:** open the URL on desktop and phone; check the Vercel build log for warnings.

- [x] **T-12 English-only Studio help text, step 1: tooling**
  **Goal:** Write a script that lists all `"English. / Ukrainian."` strings under `sanity/` (dry run, prints only).
  **Verify:** output count matches the earlier analysis (~220 lines).

- [x] **T-13 English-only Studio help text, step 2…n: apply per folder**
  **Goal:** Replace bilingual descriptions with English-only (drop the " / Ukrainian" half, keep the English unchanged), update the matching test assertions in the same task. Ukrainian *content* in test fixtures stays.
  **Verify:** `npx tsx scripts/list-bilingual-help-text.ts` (count drops), `npm run test:unit`, open Studio for the touched type.
  - [x] **T-13a** `sanity/lib/videoUrl.ts`, `schemaTypes/documents/` (`event.ts`, `page.ts`) + `videoUrl.unit.test.ts`
  - [x] **T-13b** `sanity/components/`: `ContactDetailsOrderInput`, `ContactFormItemsInput`, `ContactFormSectionInput`, `SeoObjectInput`
  - [x] **T-13c** `sanity/components/`: the other 9 inputs + `CateringOfferItemsInput.test.tsx`
  - [x] **T-13d** `schemaTypes/objects/`: `bodyPortableText` … `imageWithAlt` (8 files)
  - [x] **T-13e** `schemaTypes/objects/`: `keyedString` … `titledText` (11 files)
  - [x] **T-13f** `schemaTypes/singletons/`: `formMessages`, `eventMessages`
  - [x] **T-13g** `schemaTypes/singletons/`: the other 6 files

- [x] **T-14 Make Sanity the only source of event data, step 1: move event types**
  **Goal:** `lib/data.ts` mixes TypeScript types with legacy hard-coded content. Move the event-related types (`RorumEvent`, `ShareAction`, `TicketProviderInfo`, `DEFAULT_SHARE_ACTIONS`, …) into their own file and update imports. No behavior change.
  **Files:** `lib/data.ts`, a new `lib/eventTypes.ts` (name decided in the plan step), the files that import these types.
  **Verify:** `npm run typecheck`, `npm run test:unit`.

- [x] **T-15 Make Sanity the only source of event data, step 2: remove the runtime fallback**
  **Goal:** The event detail page, events listing, home page and sitemap fall back to the static `events` array in `lib/data.ts` when Sanity returns nothing, so a missing or mistyped slug silently shows stale hard-coded content instead of a 404. Remove that fallback (and the per-field `staticBySlug` fallback in `lib/sanityEvents.ts`); decide in the plan step what happens when Sanity is not configured.
  **Files:** `app/[locale]/(site)/events/[slug]/page.tsx`, `app/[locale]/(site)/events/page.tsx`, `app/[locale]/(site)/page.tsx`, `app/sitemap.ts`, `lib/sanityEvents.ts`.
  **Done when:** an event that exists only in `lib/data.ts` (e.g. `/events/community-reset-night`) returns 404.
  **Verify:** `npm run typecheck`, `npm run test:unit`, open an existing and a non-existing event in the browser.

- [x] **T-16 Make Sanity the only source of event data, step 3: delete static events and fix tests** — split in two:
  - [x] **T-16a Delete the static events**
    **Goal:** Delete the event arrays (`events`, `homeEvents` and their sources) from `lib/data.ts`. No unit test used them. The three one-off seed scripts that read them (`scripts/import-content.ts`, `import-images.ts`, `import-translations.ts`) are deleted with their `sanity:import*` npm scripts — the content is already in Sanity and git history keeps them. Fix comments in `lib/eventTypes.ts` and elsewhere that still point at the static events or `lib/data.ts`.
    **Verify:** `npm run typecheck`, `npm run lint`, `npm run test:unit`; events listing, Home and a detail page still render.
  - [x] **T-16b Point the Playwright specs at real Sanity events**
    **Goal:** Static-only slugs now return 404 (since T-15). These files use them and must move to real Sanity events: `tests/routes.ts`, `breakpoints.spec.ts`, `cms-events-contract.spec.ts`, `event-detail-content.spec.ts`, `event-sharing.spec.ts`, `favicon.spec.ts`, `interactions.spec.ts`, `locale.spec.ts`. Plan step: a read-only check of which live events fit each spec (e.g. `cms-events-contract` needs a sold-out event); `event-sharing.spec.ts` titles/descriptions are updated to match.
    **Verify:** the touched specs run green (`npx playwright test <files>`).

- [ ] **T-17 Remove the remaining hard-coded content (audit first)**
  **Goal:** No editorial content in source code — Sanity is the only source. After T-16, `lib/data.ts` still holds nav items, page metadata, membership/about texts, packages, service cards and FAQs. First list which of these are already served from Sanity (code is dead) and which are still rendered; then remove them one group per follow-up task, moving any missing content into Sanity.
  **Files:** audit is read-only; follow-up tasks decided from the audit.
  **Done when:** `lib/data.ts` contains no editorial content (or is deleted).
  **Audit result (read-only: code paths + public Sanity API query, published perspective):**

  | `lib/data.ts` export | Used by | In Sanity (EN/DA/UK) | Static copy shown when |
  |---|---|---|---|
  | `membershipBenefits`, `communityPillars`, `membershipAudiences`, `aboutValues`, `serviceCards`, `packages.host` | nobody | — | never (dead code) |
  | `pages` | `app/sitemap.ts` (only `href`) | n/a — a route list, not content | always; same 14 routes as `ROUTE_TO_PAGE_KEY` in `sitemap.ts` |
  | `navItems` | `lib/sanityNav.ts`, `Header.tsx` default prop | `navigation`: 6 items, complete | Sanity not configured, or the menu is empty |
  | `faqs` | `FAQAccordion.tsx` default prop | `page-faq`: 4 groups / 9 questions, complete | Sanity not configured, or `page-faq` is missing |
  | `packages.booking` | `host-at-rorum/page.tsx` | `page-hostAtRorum` packages: `package0`–`package2`, complete | Sanity not configured, or no `package*` items |

  Nothing needs to be moved into Sanity first. Without Sanity, each group becomes empty (same rule as T-15).

  - [ ] **T-17a Delete dead content** — the unused exports in the first row and their types. No behavior change.
  - [ ] **T-17b Sitemap without `pages`** — build the static routes from `ROUTE_TO_PAGE_KEY`; delete `pages`/`PageMeta`.
  - [ ] **T-17c Navigation from Sanity only** — remove the `navItems` fallback; move `NavItem`/`NavChild` types next to `resolveNavItems`.
  - [ ] **T-17d FAQ from Sanity only** — remove the `faqs` fallback in `FAQAccordion`.
  - [ ] **T-17e Packages from Sanity only** — remove the `packages.booking` fallback; then delete `lib/data.ts`.

- [ ] **T-18 Page-level hard-coded fallback text (decision first)**
  **Goal:** 27 files outside `lib/data.ts` (15 pages, 8 components, 4 lib/shared modules) still hold English `fallback`/`default*` texts used when a Sanity field is empty (e.g. every page in `app/[locale]/(site)/`, `lib/sanityForms.ts`, `shared/eventFilterDefinitions.ts`, `components/EventCard.tsx`). One page/component group per task.
  **Decision (owner, 2026-12-18):**
  - *Page content* (headings, paragraphs, lists, steps, images — the page `fallback` blocks) → delete from code; Sanity only; an empty field renders nothing (same rule as T-15).
  - *Short UI labels* (button texts, toast messages, form labels/errors, filter labels) → keep as English code defaults; Sanity still overrides them.
  - *Business data with no safe default* (e.g. `lib/wecodaBankFields.ts` bank details, external form URLs) → delete; show nothing rather than stale data.
  - Unclear items are raised individually in that task's plan.

## Phase 2 — Backend foundation

- [ ] **T-20 PostgreSQL in Docker**
  **Goal:** `docker-compose.yml` with Postgres; `DATABASE_URL` in `.env.example`.
  **Verify:** `docker compose up -d`, connect with `psql` or a GUI.

- [ ] **T-21 Drizzle setup**
  **Goal:** Install Drizzle, add `server/db/client.ts`, `drizzle.config.ts`, npm scripts for generate/migrate.
  **Verify:** `npm run db:migrate` runs on an empty database.

- [ ] **T-22 Schema: `submissions` table + first migration**
- [ ] **T-23 Zod schema for the contact form (shared by client and server)**
- [ ] **T-24 `POST /api/contact` route handler → service → repository (no email yet)**
- [ ] **T-25 Unit + integration tests for `/api/contact`**
- [ ] **T-26 Switch the contact form from Formspree to `/api/contact`**
- [ ] **T-27 Send email through Resend (+ failure handling)**
- [ ] **T-28 Rate limiting stored in Postgres**

## Phase 3 — Event registrations

- [ ] **T-30 Schema: `registrations` (UNIQUE event + email) + migration**
- [ ] **T-31 `POST /api/events/[slug]/register` with capacity check in a transaction**
- [ ] **T-32 Signed cancel link + `DELETE`/cancel route**
- [ ] **T-33 Tests for race conditions (two simultaneous last-seat requests)**
- [ ] **T-34 Registration form UI in the event page**

## Phase 4 — Admin and polish

- [ ] **T-40 Admin auth (Auth.js or Better Auth) + `admin_users`**
- [ ] **T-41 Admin: list submissions and registrations**
- [ ] **T-42 `audit_log` for admin actions**
- [ ] **T-43 README with architecture diagram, screenshots, "how to run"**
- [ ] **T-44 Neon production database + migrations on deploy**

> Detailed acceptance criteria for T-22 and later are written when the previous phase is done — the plan step of `/next-task` expands them.
