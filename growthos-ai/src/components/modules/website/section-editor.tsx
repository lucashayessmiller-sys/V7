"use client"
import * as React from "react"
import { toast } from "sonner"
import { Loader2, RefreshCw, GripVertical, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { generateSectionCopy, mockSectionCopy } from "@/lib/ai/website-generate"
import type { Site, SiteSection } from "@/lib/types"

const KIND_LABEL: Record<SiteSection["kind"], string> = {
  hero: "Hero", features: "Features", testimonial: "Testimonial", pricing: "Pricing", cta: "Call to action", footer: "Footer",
}

export function SectionEditor({
  site, section, audience, onChange, onMove, isFirst, isLast,
}: {
  site: Site
  section: SiteSection
  audience: string
  onChange: (patch: Partial<SiteSection>) => void
  onMove: (direction: "up" | "down") => void
  isFirst: boolean
  isLast: boolean
}) {
  const [loading, setLoading] = React.useState(false)
  const [note, setNote] = React.useState("")

  async function handleGenerate(regenerate: boolean) {
    setLoading(true)
    try {
      const result = await generateSectionCopy({
        siteName: site.name, template: site.template, section, audience,
        regenerateNote: regenerate ? note || undefined : undefined,
      })
      onChange(result)
      setNote("")
      toast.success(regenerate ? "Section regenerated" : "Copy generated")
    } catch {
      const fallback = mockSectionCopy(site.name, section, audience)
      onChange(fallback)
      toast.error("AI generation failed, used a fallback draft instead")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-lg border border-border p-3">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <GripVertical className="h-3.5 w-3.5 text-muted" />
          <Badge variant="outline" className="text-[10px]">{KIND_LABEL[section.kind]}</Badge>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6" disabled={isFirst} onClick={() => onMove("up")}><ChevronUp className="h-3.5 w-3.5" /></Button>
          <Button variant="ghost" size="icon" className="h-6 w-6" disabled={isLast} onClick={() => onMove("down")}><ChevronDown className="h-3.5 w-3.5" /></Button>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="space-y-1">
          <Label className="text-xs">Headline</Label>
          <Input value={section.headline} onChange={(e) => onChange({ headline: e.target.value })} />
        </div>
        {section.kind !== "footer" && (
          <div className="space-y-1">
            <Label className="text-xs">Subheadline</Label>
            <Input value={section.subheadline} onChange={(e) => onChange({ subheadline: e.target.value })} />
          </div>
        )}
        {(section.kind === "testimonial" || section.kind === "pricing" || section.kind === "footer") && (
          <div className="space-y-1">
            <Label className="text-xs">Body</Label>
            <Textarea rows={2} value={section.body} onChange={(e) => onChange({ body: e.target.value })} />
          </div>
        )}
        {(section.kind === "hero" || section.kind === "cta" || section.kind === "pricing") && (
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-xs">CTA label</Label>
              <Input value={section.ctaLabel} onChange={(e) => onChange({ ctaLabel: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">CTA link</Label>
              <Input value={section.ctaUrl} onChange={(e) => onChange({ ctaUrl: e.target.value })} placeholder="#" />
            </div>
          </div>
        )}

        {section.kind === "features" && section.features && (
          <div className="space-y-2">
            <Label className="text-xs">Feature items</Label>
            {section.features.map((f, i) => (
              <div key={i} className="grid grid-cols-2 gap-2">
                <Input
                  value={f.title}
                  onChange={(e) => {
                    const next = [...section.features!]
                    next[i] = { ...next[i], title: e.target.value }
                    onChange({ features: next })
                  }}
                  placeholder="Feature title"
                />
                <Input
                  value={f.description}
                  onChange={(e) => {
                    const next = [...section.features!]
                    next[i] = { ...next[i], description: e.target.value }
                    onChange({ features: next })
                  }}
                  placeholder="Short description"
                />
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 border-t border-border pt-2.5">
          <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Feedback for regeneration (optional)" className="h-8 text-xs" />
          <Button size="sm" variant="outline" className="h-8 shrink-0" disabled={loading} onClick={() => handleGenerate(true)}>
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
            Regenerate
          </Button>
        </div>
      </div>
    </div>
  )
}
