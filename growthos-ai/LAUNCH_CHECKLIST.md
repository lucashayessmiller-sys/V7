# Launch Checklist

Honest, sequenced list of what stands between this codebase and taking real customer payments, split into what blocks launch versus what can follow shortly after. Nothing here is filler. Each item exists because skipping it creates real risk (legal, financial, or trust).

## Before you can take a single paying customer

These are hard blockers, not nice-to-haves.

1. **Payment processing.** No Stripe (or any billing provider) is integrated anywhere in this codebase. You need: a Stripe account, Checkout or Billing integration, webhook handling for subscription events (created, updated, canceled, payment failed), and a way to gate module/feature access by plan. This is the single largest remaining build item.
2. **Real legal pages.** `/privacy` and `/terms` currently say, in the page itself, that they are placeholders. Have a lawyer draft or review real Privacy Policy and Terms of Service before collecting any customer data or payment. If you're US-based, also consider a Data Processing Agreement if any customer will be in the EU/UK (GDPR).
3. **Business entity and payment account.** Confirm you have a registered business entity and a Stripe (or equivalent) account fully verified and able to receive payouts in your jurisdiction.
4. **Transactional email.** No email sending is wired up. At minimum you need: signup confirmation, password reset, and billing receipts/failed-payment notices. Resend, Postmark, or SES are common choices that pair well with Supabase.
5. **A real, tested Supabase project.** Everything in this codebase has been verified through build and lint checks and route-level smoke tests in a sandboxed environment, not against a live Supabase project with real concurrent users. Before onboarding anyone: create the production Supabase project, run `supabase/schema.sql`, and walk through the full signup, onboarding, and core workflows yourself end to end.
6. **Update the placeholder domain.** `SITE_URL` is currently set to `https://growthos.ai` in `layout.tsx`, `sitemap.ts`, `robots.ts`, and `json-ld.tsx`. Point it at your real domain.
7. **Decide what you tell customers about simulated data.** SEO rank tracking, Reputation Manager's reviews, Competitor Intelligence's competitor metrics, and Paid Ads performance are clearly labeled as sample/simulated data in the UI, since no live third-party API is connected. A customer paying you needs to understand this upfront, ideally in your onboarding flow or a pinned in-app notice, not discover it later and feel misled.

## Strongly recommended before launch, not hard blockers, but close

8. **Error tracking and uptime monitoring.** Sentry (or similar) for errors, and a simple uptime check (UptimeRobot, Vercel's own monitoring, or Better Uptime) so you find out about outages before your customers tell you.
9. **A support channel.** Even just a monitored support@ email or a simple in-app "contact us" that goes somewhere you actually check.
10. **Rate limiting on AI generation endpoints.** Right now nothing stops a single user from hammering `/api/generate*` repeatedly. If you connect a real `ANTHROPIC_API_KEY`, that's a real cost exposure. Add basic per-user rate limiting before real usage.
11. **A staging environment.** A second Vercel deployment (or preview deployments) connected to a separate Supabase project, so you can test changes before they hit real customer data.
12. **Manually verify Row Level Security.** The RLS policies in `supabase/schema.sql` are written to be correct, but "written to be correct" and "verified against a real multi-tenant attack" are different things. Before real customer data is on the line, try logging in as two different orgs and confirm neither can see the other's data.
13. **Backups.** Confirm Supabase's point-in-time recovery or your own backup schedule is actually turned on for the production project.

## Realistic sequencing

- **Today / tomorrow:** deploy as-is for a private demo, beta waitlist, or invite-only soft launch with people who know it's early. This is genuinely ready for that.
- **Within 1 to 2 weeks:** Stripe integration, real legal pages, transactional email, and a tested production Supabase project. This is the real "open the doors" milestone.
- **Within the first month post-launch:** error tracking, support workflow, rate limiting, staging environment, and RLS verification, ideally before you have more than a handful of real customers, not after.

## Post-launch, once clients are in

- **Watch AI spend closely for the first few weeks.** Real usage patterns will differ from anything simulated here. Set a Anthropic usage alert/budget cap.
- **Collect feedback on what's simulated.** If customers rely on the SEO tracker, reputation data, or ad performance numbers and are surprised they're not live, that's a signal to prioritize a real third-party integration for that specific module.
- **Decide on Creative Studio's ceiling.** It's a genuinely real design tool (text/shape layers, real PNG export, now a starter template library), but it's not a Canva competitor in depth. Watch whether customers ask for image uploads, more shape types, or real AI image generation, and treat that as prioritization signal rather than guessing upfront.
- **Revisit pricing after 30 to 60 days of real usage data.** The AI-generation-allowance model in this build is a reasoned starting point, not a number tested against real customer willingness to pay. Expect to adjust the included-generation counts once you see real usage.
- **Plan the next module based on actual requests, not assumption.** Sales Enablement content (battlecards, case studies) was flagged as the clearest gap versus Intercept's offering, but let real customer requests confirm that before building it.
