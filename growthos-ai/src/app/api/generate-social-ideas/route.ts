import { NextRequest, NextResponse } from "next/server"
import { mockContentIdeas } from "@/lib/ai/social-generate"
import { ai } from "@/services/ai-router"

export const runtime = "nodejs"

function buildPrompt(theme: string) {
  return `You are a social media strategist inside GrowthOS AI. Brainstorm 6 distinct post concepts for the theme below, each with a different angle and platform so they don't repeat. Respond with ONLY valid JSON, no markdown fences, no preamble:
[{"hook": "the post concept, one sentence", "platform": "instagram" | "facebook" | "linkedin" | "x" | "tiktok", "mediaType": "image" | "carousel" | "video" | "text", "rationale": "one sentence on why this angle and platform fit"}]

Theme: ${theme}

Do not use em dashes in any field. Vary the platform and format across the 6 ideas rather than repeating the same one.`
}

export async function POST(req: NextRequest) {
  try {
    const { theme } = (await req.json()) as { theme: string }
    if (!theme?.trim()) return NextResponse.json({ error: "A theme is required." }, { status: 400 })

    const result = await ai.generate({
      task: "social.ideas",
      prompt: buildPrompt(theme),
      maxTokens: 700,
      fallback: () => JSON.stringify(mockContentIdeas(theme)),
    })

    try {
      const cleaned = result.text.replace(/```json|```/g, "").trim()
      const parsed = JSON.parse(cleaned)
      if (Array.isArray(parsed)) return NextResponse.json({ ideas: parsed })
    } catch {
      // fall through
    }
    return NextResponse.json({ ideas: mockContentIdeas(theme) })
  } catch {
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 })
  }
}
