import type { Metadata } from "next"
import { PricingTable } from "@/components/marketing/pricing-table"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FaqJsonLd } from "@/components/marketing/json-ld"

export const metadata: Metadata = {
  title: "Pricing | GrowthOS AI",
  description: "Transparent, usage-aware pricing for GrowthOS AI. Start free, scale to every module and real AI generation as you grow, no custom retainers.",
}

const FAQS = [
  { q: "Why is pricing tied to AI generations instead of just a flat fee per module?", a: "Because that's what actually costs money once you connect a real AI provider. Module access itself is close to free to host (most of this app is statically rendered), so charging a large flat fee for it wouldn't reflect real costs. AI generations map directly to the Anthropic API calls each plan's credit pool covers." },
  { q: "What happens if I go over my included AI generations?", a: "You're never hard-cut-off mid-month. Overage is billed per generation at a transparent per-unit rate, or you can upgrade to the next plan if you're consistently going over." },
  { q: "Why is Free actually free, not a time-limited trial?", a: "GrowthOS AI is built to run at near-zero infrastructure cost without an AI key or database connected: no background workers, mostly static pages, and a deterministic fallback for every AI feature. That lets us offer a genuinely free tier instead of a countdown timer." },
  { q: "Do I need a credit card to start?", a: "No. Free requires no payment method." },
]

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <FaqJsonLd items={FAQS.map((f) => ({ question: f.q, answer: f.a }))} />

      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="outline" className="mb-4">Seats and modules, plus AI generations, priced separately</Badge>
        <h1 className="font-display text-3xl font-semibold sm:text-5xl">Pricing that reflects what actually costs money</h1>
        <p className="mt-4 text-muted">
          Most SaaS pricing bundles infrastructure and AI usage into one number that has nothing to do with your actual usage. We split it: a base fee for seats and module access (which is genuinely cheap to run), plus an AI generation allowance that maps to real API usage. Heavy AI users and light AI users pay differently, on purpose.
        </p>
      </div>

      <div className="mt-12">
        <PricingTable />
      </div>

      <div className="mx-auto mt-16 max-w-2xl">
        <Card>
          <CardContent className="pt-6">
            <p className="font-display text-sm font-semibold">How the AI generation allowance works</p>
            <p className="mt-1.5 text-sm text-muted">
              Every AI-powered action across every module (a content draft, a social caption, a regenerate, an ad copy variant, a digital twin reaction) counts as one generation. Deterministic features (SEO scoring, lead scoring, brand compliance, ad-pacing simulation, and every other engine that doesn&apos;t call an AI model) never count against your allowance, since they don&apos;t cost anything to run.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mx-auto mt-16 max-w-2xl">
        <h2 className="text-center font-display text-2xl font-semibold">Pricing questions</h2>
        <div className="mt-6 space-y-4">
          {FAQS.map((f) => (
            <Card key={f.q}>
              <CardContent className="pt-5">
                <p className="font-display text-sm font-semibold">{f.q}</p>
                <p className="mt-1.5 text-sm text-muted">{f.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
