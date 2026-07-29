import type { TwinPersona, TwinReaction } from "@/lib/types"

export async function generateTwinReaction(persona: TwinPersona, content: string): Promise<TwinReaction> {
  const res = await fetch("/api/generate-twin-reaction", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ persona, content }),
  })
  if (!res.ok) throw new Error("Generation failed")
  return res.json()
}

const POSITIVE_WORDS = ["free", "save", "new", "guide", "easy", "help", "you", "your", "quality", "trusted"]
const NEGATIVE_WORDS = ["buy now", "limited time", "act fast", "cheap", "hurry"]

// Deterministic fallback: simple keyword-driven heuristic scoped to what
// the persona's real traits suggest they'd respond to, not a genuine
// simulation of human reaction, just a reasonable placeholder until a real
// AI provider is configured.
export function mockTwinReaction(persona: TwinPersona, content: string): TwinReaction {
  const lower = content.toLowerCase()
  const posHits = POSITIVE_WORDS.filter((w) => lower.includes(w)).length
  const negHits = NEGATIVE_WORDS.filter((w) => lower.includes(w)).length
  const isB2B = persona.traits.some((t) => t.includes("businesses"))

  let sentiment: TwinReaction["sentiment"] = "mixed"
  if (negHits > posHits) sentiment = "misses"
  else if (posHits > negHits) sentiment = "resonates"

  const feedback = isB2B
    ? `As a ${persona.segment.toLowerCase()}, I'd want to see clearer business value here before acting on this.`
    : `As a ${persona.segment.toLowerCase()}, this ${sentiment === "resonates" ? "catches my attention" : sentiment === "misses" ? "feels a bit pushy" : "is fine but not memorable"}.`

  return { personaId: persona.id, sentiment, feedback }
}
