import { NextRequest, NextResponse } from "next/server"
import type { TwinPersona } from "@/lib/types"
import { mockTwinReaction } from "@/lib/ai/twin-generate"
import { ai } from "@/services/ai-router"

export const runtime = "nodejs"

function buildPrompt(persona: TwinPersona, content: string) {
  return `You are simulating how a real customer segment would react to this marketing content. Respond with ONLY valid JSON, no markdown fences, no preamble:
{"sentiment": "resonates" | "mixed" | "misses", "feedback": "one or two sentences, written as if you are a member of this segment reacting honestly"}

Segment: ${persona.segment}
Real traits of this segment (derived from actual CRM data): ${persona.traits.join(". ")}
Sample size this segment is based on: ${persona.sampleSize} real contacts

Content to react to:
"""
${content}
"""`
}

export async function POST(req: NextRequest) {
  try {
    const { persona, content } = (await req.json()) as { persona: TwinPersona; content: string }
    if (!persona?.id || !content?.trim()) return NextResponse.json({ error: "A persona and content are required." }, { status: 400 })

    const result = await ai.generate({
      task: "twin.reaction",
      prompt: buildPrompt(persona, content),
      maxTokens: 200,
      fallback: () => JSON.stringify(mockTwinReaction(persona, content)),
    })

    try {
      const cleaned = result.text.replace(/```json|```/g, "").trim()
      const parsed = JSON.parse(cleaned)
      if (parsed.sentiment) return NextResponse.json({ personaId: persona.id, sentiment: parsed.sentiment, feedback: parsed.feedback })
    } catch {
      // fall through
    }
    return NextResponse.json(mockTwinReaction(persona, content))
  } catch {
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 })
  }
}
