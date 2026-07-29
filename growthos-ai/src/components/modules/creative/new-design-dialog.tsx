"use client"
import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { CANVAS_PRESETS } from "@/engines/creative"
import { CREATIVE_TEMPLATES, instantiateTemplate, type CreativeTemplate } from "@/engines/creative/templates"
import { TemplatePreview } from "@/components/modules/creative/template-preview"
import { useCreativeStore } from "@/store/creative-store"
import { cn } from "@/lib/utils"

export function NewDesignDialog({ trigger }: { trigger?: React.ReactNode }) {
  const router = useRouter()
  const createDesign = useCreativeStore((s) => s.createDesign)
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("")
  const [presetId, setPresetId] = React.useState(CANVAS_PRESETS[0].id)
  const [selectedTemplate, setSelectedTemplate] = React.useState<CreativeTemplate | null>(null)
  const [loading, setLoading] = React.useState(false)

  function handleOpenChange(next: boolean) {
    if (next) {
      setName("")
      setSelectedTemplate(null)
    }
    setOpen(next)
  }

  async function handleCreateBlank() {
    if (!name.trim()) {
      toast.error("Give the design a name")
      return
    }
    const preset = CANVAS_PRESETS.find((p) => p.id === presetId)!
    setLoading(true)
    try {
      const design = await createDesign({ name, canvasWidth: preset.width, canvasHeight: preset.height, layers: [], thumbnailDataUrl: null })
      setOpen(false)
      router.push(`/creative-studio/${design.id}`)
    } catch {
      toast.error("Couldn't create the design, please try again")
    } finally {
      setLoading(false)
    }
  }

  async function handleUseTemplate(template: CreativeTemplate) {
    const preset = CANVAS_PRESETS.find((p) => p.id === template.presetId)!
    setLoading(true)
    try {
      const design = await createDesign({
        name: name.trim() || template.name, canvasWidth: preset.width, canvasHeight: preset.height,
        layers: instantiateTemplate(template), thumbnailDataUrl: null,
      })
      setOpen(false)
      router.push(`/creative-studio/${design.id}`)
    } catch {
      toast.error("Couldn't create the design, please try again")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger ?? <Button><Plus className="h-4 w-4" /> New design</Button>}</DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>New design</DialogTitle>
          <DialogDescription>Start from a template built on proven layout patterns, or a blank canvas.</DialogDescription>
        </DialogHeader>

        <div className="space-y-1.5">
          <Label>Design name <span className="font-normal text-muted">(optional for templates)</span></Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ridgeline Launch, IG Post" />
        </div>

        <Tabs defaultValue="templates">
          <TabsList>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="blank">Blank canvas</TabsTrigger>
          </TabsList>

          <TabsContent value="templates">
            <div className="grid max-h-96 grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3">
              {CREATIVE_TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTemplate(t)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-lg border p-3 text-center transition-colors",
                    selectedTemplate?.id === t.id ? "border-primary bg-primary/5" : "border-border hover:bg-surface-2"
                  )}
                >
                  <TemplatePreview template={t} size={120} />
                  <div>
                    <p className="text-xs font-medium">{t.name}</p>
                    <Badge variant="outline" className="mt-1 text-[9px]">{t.category}</Badge>
                  </div>
                </button>
              ))}
            </div>

            {selectedTemplate && (
              <p className="mt-3 rounded-lg bg-surface-2 p-2.5 text-xs text-muted">{selectedTemplate.rationale}</p>
            )}

            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={() => selectedTemplate && handleUseTemplate(selectedTemplate)} disabled={loading || !selectedTemplate}>
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Use this template
              </Button>
            </DialogFooter>
          </TabsContent>

          <TabsContent value="blank">
            <div className="grid grid-cols-2 gap-2">
              {CANVAS_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPresetId(p.id)}
                  className={cn("rounded-lg border p-2.5 text-left transition-colors", presetId === p.id ? "border-primary bg-primary/5" : "border-border hover:bg-surface-2")}
                >
                  <p className="text-xs font-medium">{p.label}</p>
                  <p className="text-[11px] text-muted">{p.width} x {p.height}, {p.description}</p>
                </button>
              ))}
            </div>
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateBlank} disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Create blank design
              </Button>
            </DialogFooter>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
