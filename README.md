# GrowthOS AI

One unified marketing operating system, not a collection of separate apps. GrowthOS AI shares one auth system, one database, one AI engine, one content model, one design system, and one API layer across every module.

**Build status: 13 of 13 built modules are fully functional today.** Content Factory, Social Media Manager, Reputation Manager, CRM + Lead Engine, Brand Guardian, Local Marketing Suite, Paid Ads Manager, Creative Studio, AI CMO, and Digital Twin all have real persistence. Analytics AI, SEO + AI GEO Engine, and Competitor Intelligence are read-only, composing the other modules' real data through deterministic engines. There are no "coming soon" placeholder pages in this build. Video Studio, AI Website Builder, and Marketing Automation Builder were scoped out entirely rather than shipped as unfinished stubs.

**Planning to launch with real, paying customers? Read `LAUNCH_CHECKLIST.md` first.** This app is genuinely ready for a demo, private beta, or soft launch as-is. It is not yet ready to take payment: there's no billing integration, the legal pages are explicit placeholders, and it has not been tested against a live production database. The checklist lays out exactly what's needed and in what order.

## Two ways to run this

**Zero config (default).** No `.env.local` needed. Auth is a demo stub (any email and password work), and data lives in the browser (zustand plus localStorage) seeded with realistic demo content. This is what makes the whole app usable for free on Vercel's Hobby plan with no setup.

**Real backend.** Add Supabase env vars (see below) and the same UI switches to real Supabase Auth and real Postgres persistence. Every create, edit, regenerate, approve, and schedule action writes through a Server Action to Postgres, scoped by Row Level Security to the signed-in user's org. No code changes are required to switch modes.

## Stack

- Next.js 16 (App Router, Turbopack) with TypeScript
- Tailwind CSS v4 (CSS-first theme, custom design tokens in `src/app/globals.css`)
- A hand-rolled shadcn/ui-style component library in `src/components/ui`
- zustand (with `persist`) as the optimistic-UI and demo-mode data layer
- Supabase for Auth, Postgres, and RLS, with Server Actions for every write (`src/lib/supabase`, `src/app/actions`, `supabase/schema.sql`)
- The Anthropic API via a shared AI router, with a deterministic local fallback for every generation feature
- Framer Motion, Recharts, date-fns, lucide-react

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. With no env vars set, click Start free or Log in. It's demo auth, so any email and password works.

## Connecting real Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor. It creates orgs, memberships, the shared content model, dedicated tables for contacts/deals/locations/ad campaigns/creative designs, the `create_organization_with_owner` bootstrap function, and RLS policies.
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Restart the dev server. Sign up at `/signup`. Depending on your project's email settings, you may need to confirm your email before logging in. After logging in, `/onboarding` creates your workspace (org plus you as Owner) through the `create_organization_with_owner` Postgres function.
5. Everything you do across the ten write-enabled modules now persists to Postgres, scoped to your org by RLS.

`NEXT_PUBLIC_*` vars are inlined at build time. If you add them after already running `npm run build`, rebuild.

## Environment variables

Copy `.env.example` to `.env.local`. Everything is optional; the app is fully functional with none of these set.

| Variable | Required? | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | No | Routed through the AI router for real generation. Without it, every module uses its deterministic fallback generator. |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Enables real Supabase Auth and Postgres persistence. Without them, the app uses the local zustand/localStorage demo store and demo auth. |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Not used by any route yet. Reserved for future admin-only operations that need to bypass RLS. |

## Deploying to Vercel (Hobby plan compatible)

1. Push to GitHub, import in Vercel.
2. Optionally add `ANTHROPIC_API_KEY` for real AI generation.
3. Optionally add the Supabase env vars above for real persistence and auth.
4. Deploy. There are no background workers, cron jobs, queues, or websockets anywhere in this codebase. Every request is a normal on-demand serverless function or a statically prerendered page. 30 of 41 app routes are fully static. This runs cleanly on Hobby and requires zero architectural changes to move to Pro later.

## Architecture principles

- **One AI router, never call a provider directly.** Every module calls `ai.generate()` (`src/services/ai-router`). It handles provider selection, in-memory caching, deterministic fallback, and usage logging. Modules never import an SDK.
- **Deterministic before AI.** SEO scoring, readability, sentiment classification, lead scoring, brand-compliance scanning, NAP consistency checks, ad-pacing simulation, and persona derivation all run as plain TypeScript, not AI calls. AI is reserved for writing, rewriting, and brainstorming.
- **Real data first, honestly labeled sample data second.** Wherever a module would need a paid third-party API this build doesn't have credentials for (SERP tracking, Google Business Profile, Meta/Google/TikTok Ads reporting, SEMrush-style competitor data), the UI says so explicitly. Simulated numbers are grounded in real published industry benchmarks (see "Data realism" below) rather than arbitrary ranges, but they are still simulations, not live feeds. Everything else, including content, contacts, deals, locations, ad campaigns, brand rules, and creative designs, is genuinely real, user-owned data.
- **Server Components by default.** List and dashboard pages fetch data server-side. Client components are reserved for what actually needs interactivity: editors, calendars, charts, and forms.
- **Runs at near-zero cost.** No background workers, cron jobs, or queues anywhere. Every request is a normal on-demand serverless function or a statically prerendered page.

## Data realism

Where this build uses simulated numbers, they're calibrated to real published benchmarks rather than picked arbitrarily:

- Social engagement rates (`src/lib/platforms.ts`, `simulateEngagement`) are anchored to Hootsuite's January 2025 consumer goods and retail industry report: Instagram about 3.0%, Facebook about 1.0%, TikTok about 1.6%, LinkedIn about 3.9%, X about 1.7%.
- Paid ads CPM/CTR ranges (`src/engines/ads`) are anchored to 2025 retail ad benchmark reports (Triple Whale's TikTok Ads report, Billo's Meta video-ad CTR analysis, and commonly cited Google Ads retail search figures).

Two things this deliberately does not do: it does not attach simulated performance numbers to the names of real companies (competitor and review-platform entities in the demo data are generic and fictional, since claiming to know a real company's actual ad spend or rating would be fabrication), and it does not claim these benchmarks are a live feed from any platform. They're realistic starting ranges for a demo workspace, clearly documented as such in code comments at each source.

## The shared AI-workflow and persistence pattern

Used by Content Factory, Social Media Manager, Reputation Manager, CRM, Brand Guardian, Local Marketing, Paid Ads, Creative Studio, and AI CMO:

1. **Brief.** A structured form captures the inputs both the deterministic template and the AI prompt need.
2. **Generate.** A fetch helper posts to an API route, which calls `ai.generate()`. Responses are cached where appropriate, provider-abstracted, and fall back to a deterministic generator on any failure or when no key is set.
3. **Create.** The store calls a Server Action. In Supabase mode this is awaited so the real database id is used for navigation. In demo mode it's instant and local.
4. **Review, edit, regenerate, approve.** Every subsequent mutation updates local state immediately for responsiveness and, when Supabase is configured, fires the matching Server Action in the background. A failed sync shows a toast rather than blocking the UI.
5. **History.** Every version, whether AI-generated or human-edited, is kept, timestamped, and restorable.
6. **Server data stays fresh.** Every Server Action calls `revalidatePath()` on the affected routes, so reloading or navigating back shows the current database state.

## AI CMO: how the cross-module orchestration actually works

AI CMO doesn't introduce a new data source. `getBusinessSnapshot()` (`lib/data/cmo.ts`) calls the same data-access functions every other module's own page already calls, reducing each to one real signal with a status computed by a plain threshold, not AI. The only new piece is the AI-generated weekly brief, which follows the same generate, regenerate-with-feedback, edit, approve workflow as Content Factory, persisted as a `content_items` row (`type = 'cmo-brief'`) rather than a new table. There's one ongoing brief per org, found or created, with full version history.

## Pricing model

`/pricing` uses a hybrid model rather than an arbitrary module-count ladder: a base fee for seats and module access (which is genuinely cheap to run, see the cost architecture above), plus an AI generation allowance that maps to real Anthropic API usage (Free, Starter $39/mo, Growth $149/mo, Scale $399/mo, Enterprise custom, with an annual toggle at roughly two months free). Deterministic-only features never count against the AI allowance, since they don't call a paid API. The settings page's billing tab (`src/app/(app)/settings/page.tsx`) mirrors the same tiers so the two don't drift.

## Content quality and formatting

Every AI generation prompt across the app explicitly instructs the model to avoid em dashes and AI-cliche stock phrases, and to be specific to the exact brief rather than generic. As a second layer that doesn't depend on the model following instructions, `src/services/ai-router/index.ts` strips any em dash that makes it into a real AI response before returning it to a module, safe to run even on JSON-shaped responses since it only rewrites characters inside string content. Deterministic fallback templates never contained em dashes to begin with.

This does not mean AI-generated content is "researched" in the sense of live web lookups. No module in this build gives the AI router access to a search tool, so "highly relevant" here means grounded tightly in the brief's own inputs (topic, audience, tone, keywords), not externally fact-checked. Adding real research grounding would mean wiring web search into the AI router as a tool call, a meaningfully larger change than prompt tuning, and hasn't been done here.

Social Media Manager also includes a content idea generator (`components/modules/social-media/content-ideas-dialog.tsx`, task `social.ideas`): brainstorms a themed batch of post concepts across different platforms and formats, and turns any of them into a real draft (caption, hashtags, saved post) in one click, reusing the same generation pipeline as the main composer.

## Digital Twin: what it actually is

This module is our own build, informed by Intercept Group's publicly described InterceptOS framework (interceptgroup.com, current as of this build), not a copy of their product. We can't see how InterceptOS actually works internally, only what they publish about it: an AI-native operating system for B2B marketing built on three layers (ICP and persona refinement plus real-time market research at the root, content creation and message testing at the core, workflow automation at scale in the branches), a research tool called Watchtower, and custom AI copilots.

What this module actually covers, all built from data this app already has:

- **ICP and persona insights.** `derivePersonas()` (`src/engines/twin`) groups your real CRM contacts by status (lead, qualified, customer, churned) and computes real traits from that group: business versus consumer leaning, common lead sources, average associated deal value. No fictional personas are invented.
- **Market and competitive signals.** `getMarketSignals()` (`lib/data/twin.ts`) composes Competitor Intelligence's share-of-voice and keyword-gap analysis with Analytics AI's revenue trend into one summary. No new data source, no invented numbers, and no claim to real-time external research the way Watchtower might actually work.
- **Message testing.** Paste one message, or up to three variants, and every persona segment reacts through the AI router (or its keyword-heuristic fallback). `scoreVariants()` (`src/engines/twin`) is plain deterministic scoring, not AI, that surfaces which variant scored best overall and which variant won each individual persona.

What this module does not cover: InterceptOS's workflow automation at scale and custom AI copilots are out of scope for this build (Marketing Automation Builder was one of the modules deliberately not built, see above). Simulation and message-test runs are not persisted between sessions.

## Architecture

```
src/
  app/
    (auth)/login, (auth)/signup        real Supabase Auth when configured, demo stub otherwise
    (marketing)/                       public site: home, /product, /pricing, /docs, /privacy, /terms
    (app)/dashboard                    Server Component; KPIs static, recent-activity list is a client boundary
    (app)/content-factory              full content workflow, Supabase-backed when configured
    (app)/social-media                 grid and calendar views, same workflow pattern
    (app)/analytics                    read-only, composes content.ts + social.ts through engines/analytics
    (app)/seo-geo                      read-only, real analysis of Content Factory pieces plus a labeled sample rank tracker
    (app)/reputation                   labeled sample reviews, real AI-drafted responses persisted via content_items
    (app)/competitor-intel             read-only, real keyword-gap analysis against labeled sample competitor metrics
    (app)/crm                          fully real contacts and deal pipeline, own tables, deterministic lead scoring
    (app)/brand-guardian               real compliance scan of actual content, computed client-side so edits re-scan instantly
    (app)/local-marketing              real location records, deterministic listing-completeness and NAP-consistency checks
    (app)/paid-ads                     real campaign CRUD and AI ad copy, labeled seeded pacing simulation for performance
    (app)/creative-studio              a real design canvas (text/shape layers, drag-to-position, real PNG export)
                                        plus a starter template library (engines/creative/templates.ts) grounded
                                        in real design principles (contrast, one focal point, visible CTA), not
                                        copied from any specific brand's creative
    (app)/ai-cmo                       composes every other module's real data into one view, plus an approvable AI brief
    (app)/digital-twin                 personas derived from real CRM data, AI or heuristic reactions to draft content
    (app)/settings                     profile, workspace, roles, billing tabs
    onboarding                         creates the org in Supabase mode, a confirmation step in demo mode
    actions/                           one file per module's Server Actions
    api/                               one route per generation feature, all calling the shared AI router
  services/ai-router/                  the single ai.generate() entry point every module uses
  engines/                             deterministic business logic: seo, analytics, reputation, competitor, crm,
                                        brand, local, ads, creative, twin
  components/
    ui/                                shadcn-style primitives
    shell/                             sidebar, topbar, mobile nav, org switcher, theme toggle, auth guard
    marketing/                         site header, footer, JSON-LD structured data
    modules/                           one folder per module's components
  lib/
    modules.ts                         single source of truth for the module registry (nav, icons, status)
    types.ts                           shared domain types
    platforms.ts, review-platforms.ts, ad-platforms.ts   platform registries with real benchmark constants
    demo-data.ts                       seeded org, users, and starter content for every module (the zero-config fallback)
    data/                              one Server Component data fetcher per module, Supabase query or demo seed
  store/                               one zustand store per write-enabled module, same dual-mode pattern throughout
  proxy.ts                             Next.js 16's renamed middleware convention, refreshes the Supabase session cookie
supabase/
  schema.sql                           organizations, memberships, content_items, content_versions, assets, prompts,
                                        ai_usage, contacts, deals, locations, ad_campaigns, creative_designs,
                                        RLS policies, and the create_organization_with_owner bootstrap function
```

### Design system

Display font is Space Grotesk, body is Inter, data and mono text use JetBrains Mono. The palette is a near-black navy base in dark mode (a soft off-white in light mode) with a two-color signal system: violet for AI and strategic actions, teal for positive metrics. The signature mark is an animated pulse-line logo (`components/shell/pulse-logo.tsx`).

## Extending this project

To add a new module, follow the pattern already used by the ten write-enabled modules:

1. Add domain types to `src/lib/types.ts`. Extend `supabase/schema.sql` only if it needs a new table; most things fit into `content_items` with a new `type` value.
2. If it needs generation, add prompt-building to a new API route that calls `ai.generate()`.
3. If it needs scoring or analysis that doesn't require judgment, add a deterministic engine under `src/engines/`, not an AI call.
4. Add a `getInitial<X>()` function to `src/lib/data/`, with a Supabase query and a demo-data fallback.
5. Add Server Actions for every write to `src/app/actions/`.
6. Add a zustand store in `src/store/`: optimistic local update, calls the Server Action when Supabase is configured.
7. Build the module's pages as a Server Component list page plus a client boundary plus a client editor where needed.
8. Add the module to `src/lib/modules.ts`.
9. Run `npm run build` and `npm run lint` clean before moving on.

## Known limitations

- The SEO rank tracker, Reputation Manager's reviews, and Competitor Intelligence's competitor metrics are seeded sample data, clearly labeled in the UI. There is no live SERP-tracking, review-platform, or competitive-intelligence API connected.
- Paid Ads Manager's performance numbers (impressions, clicks, spend, CPA) are a seeded simulation once a campaign is activated, calibrated to real published benchmarks but not a live feed. There is no Meta, Google, or TikTok Ads connection.
- Creative Studio has no demo seed data, since there's no natural "sample design" to fabricate. Its editor route looks up designs from the client store rather than a server fetch, so a very first deep link to an unsaved design's URL in Supabase mode, skipping the list page, won't find it until the store has synced.
- Digital Twin's simulation runs are not persisted between sessions.
- The AI router's cache is in-memory per warm serverless instance, not durable. Swap for a Supabase-backed cache table for real cross-instance savings.
- `/privacy` and `/terms` are explicitly labeled placeholders. Replace with counsel-reviewed policies before any public launch.
- The `SITE_URL` placeholder (`https://growthos.ai`) appears in `layout.tsx`, `sitemap.ts`, `robots.ts`, and `json-ld.tsx`. Update it to your real domain before deploying publicly.
