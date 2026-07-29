import { NextRequest, NextResponse } from "next/server"
import type { SiteSection } from "@/lib/types"
import { mockSectionCopy } from "@/lib/ai/website-generate"
import { ai } from "@/services/ai-router"

export const runtime = "nodejs"

function buildPrompt(siteName: string, template: string, section: SiteSection, audience: string, regenerateNote?: string) {
  return `You are writing website copy for "${siteName}", a ${template} site. Write copy for a "${section.kind}" section targeted at: ${audience || "a general audience"}.

Return ONLY a JSON object with these exact keys: "headline" (under 10 words), "subheadline" (under 18 words, can be empty string if not applicable to this section kind), "body" (1-3 sentences, empty string if not applicable), "ctaLabel" (2-4 words, empty string if this section has no call to action).

Current draft headline: "${section.headline}"
${regenerateNote ? `The previous draft needs revision. Specific feedback: ${regenerateNote}` : "Make it specific and benefit-driven, not generic marketing filler."}

Respond with raw JSON only, no markdown formatting, no preamble.`
}

export async function POST(req: NextRequest) {
  try {
    const { siteName, template, section, audience, regenerateNote } = (await req.json()) as {
      siteName: string; template: string; section: SiteSection; audience: string; regenerateNote?: string
    }
    if (!section?.id) return NextResponse.json({ error: "A section is required." }, { status: 400 })

    const result = await ai.generate({
      task: "website.section-copy",
      prompt: buildPrompt(siteName, template, section, audience, regenerateNote),
      maxTokens: 300,
      cacheKey: regenerateNote ? undefined : `website-copy:${section.id}`,
      fallback: () => JSON.stringify(mockSectionCopy(siteName, section, audience)),
    })

    let parsed
    try {
      parsed = JSON.parse(result.text.trim().replace(/^```json\s*|```$/g, ""))
    } catch {
      parsed = mockSectionCopy(siteName, section, audience)
    }

    return NextResponse.json(parsed)
  } catch {
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 })
  }
}
