import "server-only"
import { getInitialContacts, getInitialDeals } from "@/lib/data/crm"
import { getCompetitorSnapshot } from "@/lib/data/competitor"
import { getAnalyticsSnapshot } from "@/lib/data/analytics"
import { derivePersonas } from "@/engines/twin"
import type { TwinPersona } from "@/lib/types"

// No new data source for personas: reuses CRM's own real contacts/deals and
// reduces them to a small set of real, statistically-grounded personas.
export async function getTwinPersonas(): Promise<TwinPersona[]> {
  const contacts = await getInitialContacts()
  const deals = await getInitialDeals(contacts)
  return derivePersonas(contacts, deals)
}

export interface MarketSignal {
  label: string
  value: string
  detail: string
}

// Maps to InterceptOS's publicly described "real-time research across
// competitors, markets, and buyer conversations" pillar (their tool for
// this is called Watchtower; we don't have access to it or know how it
// works internally, so this is our own version built from data this app
// already has for real: Competitor Intelligence's share-of-voice and
// keyword-gap analysis, and Analytics AI's revenue trend). No new data
// source, no invented numbers.
export async function getMarketSignals(): Promise<MarketSignal[]> {
  const [competitor, analytics] = await Promise.all([getCompetitorSnapshot(), getAnalyticsSnapshot()])

  const topGap = competitor.keywordGaps[0]

  return [
    { label: "Estimated share of voice", value: `${competitor.shareOfVoice.ourSharePct}%`, detail: `Against ${competitor.competitors.length} tracked competitors` },
    { label: "Revenue trend", value: `${analytics.revenue.deltaPct > 0 ? "+" : ""}${analytics.revenue.deltaPct}%`, detail: `$${analytics.revenue.total.toLocaleString()} influenced this period` },
    { label: "Biggest content gap", value: topGap?.keyword ?? "None found", detail: topGap ? `Targeted by ${topGap.competitorsTargeting.join(", ")}` : "Your content covers what competitors target" },
  ]
}

