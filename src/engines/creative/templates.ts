// A curated set of starter templates, built from well-established design
// principles (strong contrast, one clear focal point, an unmissable CTA,
// generous whitespace) rather than copied from any specific brand's actual
// creative, which would raise real copyright concerns. Patterns here are
// deliberately similar in spirit to what performs well on Meta Ads
// Library, Canva's top templates, and Instagram/TikTok native content:
// bold single-message layouts, not busy multi-point designs.
import type { DesignLayer } from "@/lib/types"
import { CANVAS_PRESETS, BRAND_PALETTE } from "@/engines/creative"

export interface CreativeTemplate {
  id: string
  name: string
  category: "Social post" | "Story" | "Ad" | "Promo"
  presetId: string
  rationale: string
  layers: DesignLayer[]
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`
}

const SQ = CANVAS_PRESETS.find((p) => p.id === "ig-post")!
const STORY = CANVAS_PRESETS.find((p) => p.id === "ig-story")!
const AD = CANVAS_PRESETS.find((p) => p.id === "fb-ad")!
const PIN = CANVAS_PRESETS.find((p) => p.id === "pinterest")!

export const CREATIVE_TEMPLATES: CreativeTemplate[] = [
  {
    id: "bold-announcement", name: "Bold Announcement", category: "Social post", presetId: "ig-post",
    rationale: "One oversized headline and nothing else competing for attention. Works when the news itself is the hook.",
    layers: [
      { id: uid("layer"), type: "rect", x: 0, y: 0, width: SQ.width, height: SQ.height, rotation: 0, opacity: 1, fill: BRAND_PALETTE[3] },
      { id: uid("layer"), type: "text", x: 80, y: 380, width: 920, height: 320, rotation: 0, opacity: 1, text: "Your announcement here", fontSize: 96, fontFamily: "display", color: "#FFFFFF", fontWeight: 700, align: "center" },
    ],
  },
  {
    id: "product-spotlight", name: "Product Spotlight", category: "Social post", presetId: "ig-post",
    rationale: "Headline up top, accent shape as a visual anchor, CTA locked to the bottom so the eye has a clear path.",
    layers: [
      { id: uid("layer"), type: "rect", x: 0, y: 0, width: SQ.width, height: SQ.height, rotation: 0, opacity: 1, fill: BRAND_PALETTE[4] },
      { id: uid("layer"), type: "circle", x: SQ.width / 2 - 260, y: 260, width: 520, height: 520, rotation: 0, opacity: 0.9, fill: BRAND_PALETTE[0] },
      { id: uid("layer"), type: "text", x: 80, y: 90, width: 920, height: 120, rotation: 0, opacity: 1, text: "New arrival", fontSize: 56, fontFamily: "display", color: BRAND_PALETTE[3], fontWeight: 700, align: "center" },
      { id: uid("layer"), type: "text", x: 80, y: 880, width: 920, height: 100, rotation: 0, opacity: 1, text: "Shop now", fontSize: 40, fontFamily: "sans", color: BRAND_PALETTE[3], fontWeight: 600, align: "center" },
    ],
  },
  {
    id: "promo-banner", name: "Sale / Promo Callout", category: "Promo", presetId: "ig-post",
    rationale: "The offer is the entire design. Big number, high-contrast background, urgency line underneath.",
    layers: [
      { id: uid("layer"), type: "rect", x: 0, y: 0, width: SQ.width, height: SQ.height, rotation: 0, opacity: 1, fill: BRAND_PALETTE[2] },
      { id: uid("layer"), type: "text", x: 80, y: 320, width: 920, height: 280, rotation: 0, opacity: 1, text: "20% OFF", fontSize: 140, fontFamily: "display", color: "#FFFFFF", fontWeight: 700, align: "center" },
      { id: uid("layer"), type: "text", x: 80, y: 620, width: 920, height: 100, rotation: 0, opacity: 1, text: "This weekend only", fontSize: 44, fontFamily: "sans", color: "#FFFFFF", fontWeight: 500, align: "center" },
    ],
  },
  {
    id: "quote-style", name: "Quote / Testimonial", category: "Social post", presetId: "ig-post",
    rationale: "Minimal, generous margins, and a single voice. Reads as authentic rather than salesy.",
    layers: [
      { id: uid("layer"), type: "rect", x: 0, y: 0, width: SQ.width, height: SQ.height, rotation: 0, opacity: 1, fill: BRAND_PALETTE[3] },
      { id: uid("layer"), type: "text", x: 140, y: 340, width: 800, height: 340, rotation: 0, opacity: 1, text: "\"Add a short customer quote here\"", fontSize: 52, fontFamily: "display", color: "#FFFFFF", fontWeight: 500, align: "center" },
      { id: uid("layer"), type: "text", x: 140, y: 700, width: 800, height: 60, rotation: 0, opacity: 0.7, text: "- Customer name", fontSize: 28, fontFamily: "sans", color: "#FFFFFF", fontWeight: 400, align: "center" },
    ],
  },
  {
    id: "story-cta", name: "Story CTA", category: "Story", presetId: "ig-story",
    rationale: "Vertical formats get one glance. Headline in the top third where thumbs don't cover it, CTA locked near the swipe-up zone.",
    layers: [
      { id: uid("layer"), type: "rect", x: 0, y: 0, width: STORY.width, height: STORY.height, rotation: 0, opacity: 1, fill: BRAND_PALETTE[0] },
      { id: uid("layer"), type: "text", x: 60, y: 260, width: 960, height: 300, rotation: 0, opacity: 1, text: "Swipe up to shop", fontSize: 88, fontFamily: "display", color: "#FFFFFF", fontWeight: 700, align: "center" },
      { id: uid("layer"), type: "rect", x: 340, y: 1600, width: 400, height: 100, rotation: 0, opacity: 1, fill: "#FFFFFF" },
      { id: uid("layer"), type: "text", x: 340, y: 1600, width: 400, height: 100, rotation: 0, opacity: 1, text: "Shop Now", fontSize: 36, fontFamily: "sans", color: BRAND_PALETTE[0], fontWeight: 600, align: "center" },
    ],
  },
  {
    id: "story-question", name: "Story Poll Prompt", category: "Story", presetId: "ig-story",
    rationale: "A direct question drives replies and shares, the highest-engagement story format on most platforms.",
    layers: [
      { id: uid("layer"), type: "rect", x: 0, y: 0, width: STORY.width, height: STORY.height, rotation: 0, opacity: 1, fill: BRAND_PALETTE[5] },
      { id: uid("layer"), type: "text", x: 60, y: 780, width: 960, height: 360, rotation: 0, opacity: 1, text: "Which one would you pick?", fontSize: 72, fontFamily: "display", color: "#FFFFFF", fontWeight: 700, align: "center" },
    ],
  },
  {
    id: "carousel-cover", name: "Ad, Carousel Cover", category: "Ad", presetId: "fb-ad",
    rationale: "Landscape ad real estate rewards a short, benefit-led headline plus a visible CTA rather than a wall of text.",
    layers: [
      { id: uid("layer"), type: "rect", x: 0, y: 0, width: AD.width, height: AD.height, rotation: 0, opacity: 1, fill: BRAND_PALETTE[3] },
      { id: uid("layer"), type: "text", x: 60, y: 180, width: 700, height: 220, rotation: 0, opacity: 1, text: "Built for the trail", fontSize: 68, fontFamily: "display", color: "#FFFFFF", fontWeight: 700, align: "left" },
      { id: uid("layer"), type: "circle", x: 880, y: 100, width: 260, height: 260, rotation: 0, opacity: 0.85, fill: BRAND_PALETTE[1] },
      { id: uid("layer"), type: "text", x: 60, y: 460, width: 500, height: 80, rotation: 0, opacity: 1, text: "Shop the collection", fontSize: 34, fontFamily: "sans", color: BRAND_PALETTE[1], fontWeight: 600, align: "left" },
    ],
  },
  {
    id: "pin-guide", name: "Pinterest Guide Cover", category: "Social post", presetId: "pinterest",
    rationale: "Tall format performs best with a clear numbered or how-to framing. Pinterest users are searching with intent, not scrolling passively.",
    layers: [
      { id: uid("layer"), type: "rect", x: 0, y: 0, width: PIN.width, height: PIN.height, rotation: 0, opacity: 1, fill: BRAND_PALETTE[4] },
      { id: uid("layer"), type: "text", x: 60, y: 140, width: 880, height: 100, rotation: 0, opacity: 1, text: "5 tips for", fontSize: 48, fontFamily: "sans", color: BRAND_PALETTE[3], fontWeight: 500, align: "center" },
      { id: uid("layer"), type: "text", x: 60, y: 260, width: 880, height: 300, rotation: 0, opacity: 1, text: "Your Topic Here", fontSize: 84, fontFamily: "display", color: BRAND_PALETTE[3], fontWeight: 700, align: "center" },
      { id: uid("layer"), type: "rect", x: 400, y: 1300, width: 200, height: 10, rotation: 0, opacity: 1, fill: BRAND_PALETTE[0] },
    ],
  },
]

export function instantiateTemplate(template: CreativeTemplate): DesignLayer[] {
  // Fresh ids per use, so editing one design never mutates the shared template.
  return template.layers.map((l) => ({ ...l, id: uid("layer") }))
}
