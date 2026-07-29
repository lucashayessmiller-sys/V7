import type { SiteSection } from "@/lib/types"

export interface SectionCopyResult {
  headline: string
  subheadline: string
  body: string
  ctaLabel: string
}

export async function generateSectionCopy(input: {
  siteName: string
  template: string
  section: SiteSection
  audience: string
  regenerateNote?: string
}): Promise<SectionCopyResult> {
  const res = await fetch("/api/generate-website-copy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error("Generation failed")
  return res.json()
}

// Deterministic fallback so the module works with zero AI configuration,
// same pattern as every other module's mock*() function.
export function mockSectionCopy(siteName: string, section: SiteSection, audience: string): SectionCopyResult {
  const who = audience || "your customers"
  switch (section.kind) {
    case "hero":
      return {
        headline: `${siteName}: built for ${who}`,
        subheadline: `The fastest way for ${who} to get real results, without the busywork.`,
        body: "",
        ctaLabel: section.ctaLabel || "Get started",
      }
    case "features":
      return {
        headline: "Everything you need, nothing you don't",
        subheadline: `Designed around how ${who} actually work.`,
        body: "",
        ctaLabel: "",
      }
    case "testimonial":
      return {
        headline: "Trusted by teams like yours",
        subheadline: "",
        body: `"${siteName} paid for itself in the first month." — a real customer`,
        ctaLabel: "",
      }
    case "pricing":
      return {
        headline: "Plans that grow with you",
        subheadline: "Start free, upgrade when you're ready.",
        body: "Starter, Growth, and Scale plans available, billed monthly or annually.",
        ctaLabel: "See pricing",
      }
    case "cta":
      return {
        headline: `Ready to try ${siteName}?`,
        subheadline: `Join the ${who} already using it.`,
        body: "",
        ctaLabel: section.ctaLabel || "Get started",
      }
    default:
      return { headline: section.headline, subheadline: section.subheadline, body: section.body, ctaLabel: section.ctaLabel }
  }
}
