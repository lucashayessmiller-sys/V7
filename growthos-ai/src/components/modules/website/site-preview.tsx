import { cn } from "@/lib/utils"
import type { Site, SiteSection } from "@/lib/types"

function accentClasses(accent: Site["theme"]["accent"]) {
  if (accent === "growth") return { bg: "bg-growth", text: "text-growth", solid: "bg-growth text-growth-foreground" }
  if (accent === "amber") return { bg: "bg-amber-500", text: "text-amber-600", solid: "bg-amber-500 text-white" }
  return { bg: "bg-primary", text: "text-primary", solid: "bg-primary text-primary-foreground" }
}

function SectionPreview({ section, accent }: { section: SiteSection; accent: ReturnType<typeof accentClasses> }) {
  switch (section.kind) {
    case "hero":
      return (
        <div className="px-8 py-16 text-center">
          <h1 className="font-display text-3xl font-semibold">{section.headline || "Your headline here"}</h1>
          <p className="mx-auto mt-3 max-w-lg text-muted">{section.subheadline}</p>
          {section.ctaLabel && (
            <button className={cn("mt-6 rounded-lg px-5 py-2.5 text-sm font-medium", accent.solid)}>{section.ctaLabel}</button>
          )}
        </div>
      )
    case "features":
      return (
        <div className="px-8 py-14">
          <h2 className="text-center font-display text-xl font-semibold">{section.headline}</h2>
          <div className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-3">
            {(section.features ?? []).map((f, i) => (
              <div key={i} className="text-center">
                <div className={cn("mx-auto mb-2 h-8 w-8 rounded-full", accent.bg)} />
                <p className="text-sm font-medium">{f.title}</p>
                <p className="mt-1 text-xs text-muted">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      )
    case "testimonial":
      return (
        <div className="bg-surface-2 px-8 py-14 text-center">
          <h2 className="font-display text-lg font-semibold">{section.headline}</h2>
          <p className="mx-auto mt-4 max-w-lg italic text-muted">{section.body}</p>
        </div>
      )
    case "pricing":
      return (
        <div className="px-8 py-14 text-center">
          <h2 className="font-display text-xl font-semibold">{section.headline}</h2>
          <p className="mt-1 text-sm text-muted">{section.subheadline}</p>
          <p className="mt-3 text-sm">{section.body}</p>
          {section.ctaLabel && <button className={cn("mt-5 rounded-lg px-5 py-2.5 text-sm font-medium", accent.solid)}>{section.ctaLabel}</button>}
        </div>
      )
    case "cta":
      return (
        <div className={cn("px-8 py-14 text-center", accent.bg, "bg-opacity-10")}>
          <h2 className="font-display text-xl font-semibold">{section.headline}</h2>
          <p className="mt-1 text-sm text-muted">{section.subheadline}</p>
          {section.ctaLabel && <button className={cn("mt-5 rounded-lg px-5 py-2.5 text-sm font-medium", accent.solid)}>{section.ctaLabel}</button>}
        </div>
      )
    case "footer":
      return <div className="border-t border-border px-8 py-6 text-center text-xs text-muted">{section.body}</div>
  }
}

export function SitePreview({ site }: { site: Site }) {
  const accent = accentClasses(site.theme.accent)
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      {site.sections.map((s) => <SectionPreview key={s.id} section={s} accent={accent} />)}
    </div>
  )
}
