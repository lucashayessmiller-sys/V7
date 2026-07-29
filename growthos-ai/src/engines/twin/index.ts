// Deterministic persona derivation from real CRM data. This is the core
// honesty decision behind Digital Twin: personas are not invented fictional
// characters, they are statistical groupings of your actual contacts by
// status and source, with traits computed from that real data. No AI call
// is used to build the panel itself, only to generate each persona's
// reaction to a specific piece of content.
import type { Contact, Deal, TwinPersona, TwinReaction } from "@/lib/types"

const SEGMENT_LABELS: Record<Contact["status"], { label: string; description: string }> = {
  lead: { label: "New Lead", description: "Recently engaged, has not purchased yet" },
  qualified: { label: "Qualified Prospect", description: "Actively evaluating, in an open deal" },
  customer: { label: "Existing Customer", description: "Has purchased before" },
  churned: { label: "Lapsed Customer", description: "Purchased once, has gone quiet" },
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).join("").toUpperCase()
}

export function derivePersonas(contacts: Contact[], deals: Deal[]): TwinPersona[] {
  const byStatus = new Map<Contact["status"], Contact[]>()
  for (const c of contacts) {
    if (!byStatus.has(c.status)) byStatus.set(c.status, [])
    byStatus.get(c.status)!.push(c)
  }

  const personas: TwinPersona[] = []

  for (const [status, group] of byStatus.entries()) {
    if (group.length === 0) continue
    const meta = SEGMENT_LABELS[status]

    const sources = [...new Set(group.map((c) => c.source).filter(Boolean))]
    const companies = group.filter((c) => c.company).length
    const b2bLeaning = companies / group.length > 0.5

    const groupDeals = deals.filter((d) => group.some((c) => c.id === d.contactId))
    const avgDealValue = groupDeals.length ? Math.round(groupDeals.reduce((s, d) => s + d.value, 0) / groupDeals.length) : 0

    const traits: string[] = []
    traits.push(b2bLeaning ? "Represents businesses, not individual consumers" : "Represents individual retail customers")
    if (sources.length) traits.push(`Came in via ${sources.slice(0, 2).join(" or ")}`)
    if (avgDealValue > 0) traits.push(`Average associated deal value around $${avgDealValue.toLocaleString()}`)
    traits.push(meta.description)

    personas.push({
      id: `persona_${status}`,
      segment: meta.label,
      name: meta.label,
      avatarInitials: initials(meta.label),
      traits,
      sampleSize: group.length,
      basedOn: `Derived from ${group.length} contact${group.length === 1 ? "" : "s"} in your CRM with status "${status}"`,
    })
  }

  return personas
}

// Deterministic scoring for message testing, maps to InterceptOS's publicly
// described "automating message testing" capability (interceptgroup.com).
// Scoring itself is plain math, not AI, only the underlying reactions
// (generated per variant, per persona) come from the AI router or its
// fallback.
const SENTIMENT_SCORE: Record<TwinReaction["sentiment"], number> = { resonates: 2, mixed: 1, misses: 0 }

export interface VariantScore {
  variantIndex: number
  totalScore: number
  maxScore: number
  winningPersonaIds: string[]
}

export function scoreVariants(reactionsByVariant: TwinReaction[][]): { scores: VariantScore[]; bestVariantIndex: number } {
  const scores: VariantScore[] = reactionsByVariant.map((reactions, variantIndex) => ({
    variantIndex,
    totalScore: reactions.reduce((s, r) => s + SENTIMENT_SCORE[r.sentiment], 0),
    maxScore: reactions.length * 2,
    winningPersonaIds: [],
  }))

  // For each persona, find which variant scored highest for them specifically.
  const personaCount = reactionsByVariant[0]?.length ?? 0
  for (let p = 0; p < personaCount; p++) {
    let best = 0
    let bestScore = -1
    for (let v = 0; v < reactionsByVariant.length; v++) {
      const score = SENTIMENT_SCORE[reactionsByVariant[v][p].sentiment]
      if (score > bestScore) {
        bestScore = score
        best = v
      }
    }
    scores[best].winningPersonaIds.push(reactionsByVariant[best][p].personaId)
  }

  const bestVariantIndex = scores.reduce((best, s) => (s.totalScore > scores[best].totalScore ? s.variantIndex : best), 0)
  return { scores, bestVariantIndex }
}
