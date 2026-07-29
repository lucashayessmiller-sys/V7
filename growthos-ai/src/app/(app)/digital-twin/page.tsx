import { getTwinPersonas, getMarketSignals } from "@/lib/data/twin"
import { PersonaCards } from "@/components/modules/twin/persona-cards"
import { MarketSignalsCard } from "@/components/modules/twin/market-signals-card"
import { SimulationPanel } from "@/components/modules/twin/simulation-panel"

// Server Component. Personas are derived from real CRM contacts and market
// signals are composed from Competitor Intelligence and Analytics AI, none
// of it invented, see lib/data/twin.ts and engines/twin.
//
// This module is our own build, informed by Intercept Group's publicly
// described InterceptOS framework (interceptgroup.com): ICP and persona
// insights, real-time market and competitive research (their tool for this
// is called Watchtower, which we don't have access to or know the internals
// of), and automated message testing. It is not a copy of their product,
// we can't see how InterceptOS actually works internally, only what they
// publish about it.
export default async function DigitalTwinPage() {
  const [personas, marketSignals] = await Promise.all([getTwinPersonas(), getMarketSignals()])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold">Digital Twin</h1>
        <p className="text-sm text-muted mt-0.5">ICP and persona insights from your real CRM data, market and competitive signals, and AI-powered message testing before you publish.</p>
      </div>

      <div className="space-y-5">
        <PersonaCards personas={personas} />
        <MarketSignalsCard signals={marketSignals} />
        <SimulationPanel personas={personas} />
      </div>
    </div>
  )
}
