"use client"
import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2, Plus, Layout } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { SITE_TEMPLATES, blankSectionsForTemplate, slugify } from "@/lib/site-templates"
import { useWebsiteStore } from "@/store/website-store"
import { cn } from "@/lib/utils"
import type { SiteTemplate } from "@/lib/types"

export function NewSiteDialog({ trigger }: { trigger?: React.ReactNode }) {
  const router = useRouter()
  const createSite = useWebsiteStore((s) => s.createSite)
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("")
  const [templateId, setTemplateId] = React.useState<SiteTemplate>(SITE_TEMPLATES[0].id)
  const [loading, setLoading] = React.useState(false)

  function handleOpenChange(next: boolean) {
    if (next) setName("")
    setOpen(next)
  }

  async function handleCreate() {
    if (!name.trim()) {
      toast.error("Give the site a name")
      return
    }
    const template = SITE_TEMPLATES.find((t) => t.id === templateId)!
    setLoading(true)
    try {
      const site = await createSite({
        name: name.trim(),
        slug: slugify(name),
        template: template.id,
        theme: template.defaultTheme,
        sections: blankSectionsForTemplate(template.id),
      })
      setOpen(false)
      router.push(`/ai-website-builder/${site.id}`)
    } catch {
      toast.error("Couldn't create the site, please try again")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger ?? <Button><Plus className="h-4 w-4" /> New site</Button>}</DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>New site</DialogTitle>
          <DialogDescription>Pick a starting layout, then generate copy for each section with AI.</DialogDescription>
        </DialogHeader>

        <div className="space-y-1.5">
          <Label>Site name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ridgeline Launch" />
        </div>

        <div className="space-y-1.5">
          <Label>Template</Label>
          <div className="grid gap-2 sm:grid-cols-3">
            {SITE_TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTemplateId(t.id)}
                className={cn(
                  "flex flex-col items-start gap-1.5 rounded-lg border p-3 text-left transition-colors",
                  templateId === t.id ? "border-primary bg-primary/5" : "border-border hover:bg-surface-2"
                )}
              >
                <Layout className="h-4 w-4 text-muted" />
                <p className="text-xs font-medium">{t.name}</p>
                <p className="text-[11px] text-muted">{t.description}</p>
              </button>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleCreate} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Create site
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
