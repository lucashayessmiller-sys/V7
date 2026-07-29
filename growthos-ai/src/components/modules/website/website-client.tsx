"use client"
import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Download, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SectionEditor } from "@/components/modules/website/section-editor"
import { SitePreview } from "@/components/modules/website/site-preview"
import { downloadSiteHtml } from "@/lib/site-export"
import { useWebsiteStore } from "@/store/website-store"
import type { Site, SiteSection } from "@/lib/types"

export function SiteEditorClient({ site }: { site: Site }) {
  const updateSite = useWebsiteStore((s) => s.updateSite)
  const [audience, setAudience] = React.useState("")

  function patchSection(id: string, patch: Partial<SiteSection>) {
    const sections = site.sections.map((s) => (s.id === id ? { ...s, ...patch } : s))
    updateSite(site.id, { sections })
  }

  function moveSection(id: string, direction: "up" | "down") {
    const idx = site.sections.findIndex((s) => s.id === id)
    const swapWith = direction === "up" ? idx - 1 : idx + 1
    if (swapWith < 0 || swapWith >= site.sections.length) return
    const sections = [...site.sections]
    ;[sections[idx], sections[swapWith]] = [sections[swapWith], sections[idx]]
    updateSite(site.id, { sections })
  }

  function togglePublish() {
    updateSite(site.id, { status: site.status === "published" ? "draft" : "published" })
  }

  return (
    <div className="flex h-[calc(100svh-3.5rem)] flex-col">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" asChild>
            <Link href="/ai-website-builder"><ArrowLeft className="h-4 w-4" /></Link>
          </Button>
          <p className="truncate text-sm font-medium">{site.name}</p>
          <Badge variant={site.status === "published" ? "default" : "outline"} className="shrink-0 text-[9px]">{site.status}</Badge>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => downloadSiteHtml(site)}><Download className="h-3.5 w-3.5" /> Export HTML</Button>
          <Button size="sm" onClick={togglePublish}><Globe className="h-3.5 w-3.5" /> {site.status === "published" ? "Unpublish" : "Publish"}</Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-full max-w-md shrink-0 border-r border-border">
          <ScrollArea className="h-full">
            <div className="space-y-3 p-4">
              <div className="space-y-1">
                <Label className="text-xs">Target audience (used for AI generation)</Label>
                <Input value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="e.g. small business owners" className="h-8 text-sm" />
              </div>
              {site.sections.map((section, i) => (
                <SectionEditor
                  key={section.id}
                  site={site}
                  section={section}
                  audience={audience}
                  onChange={(patch) => patchSection(section.id, patch)}
                  onMove={(dir) => moveSection(section.id, dir)}
                  isFirst={i === 0}
                  isLast={i === site.sections.length - 1}
                />
              ))}
            </div>
          </ScrollArea>
        </div>

        <ScrollArea className="flex-1">
          <div className="mx-auto max-w-3xl p-6">
            <SitePreview site={site} />
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
