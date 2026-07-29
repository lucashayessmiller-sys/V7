"use client"
import * as React from "react"
import { toast } from "sonner"
import { Sparkles, Loader2, ThumbsUp, Minus, ThumbsDown, Plus, X, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { generateTwinReaction } from "@/lib/ai/twin-generate"
import { scoreVariants } from "@/engines/twin"
import type { TwinPersona, TwinReaction } from "@/lib/types"
import { cn } from "@/lib/utils"

const SENTIMENT_CONFIG = {
  resonates: { icon: ThumbsUp, label: "Resonates", className: "text-growth", variant: "growth" as const },
  mixed: { icon: Minus, label: "Mixed", className: "text-amber", variant: "amber" as const },
  misses: { icon: ThumbsDown, label: "Misses", className: "text-danger", variant: "danger" as const },
}

const MAX_VARIANTS = 3

export function SimulationPanel({ personas }: { personas: TwinPersona[] }) {
  const [variants, setVariants] = React.useState<string[]>([""])
  const [loading, setLoading] = React.useState(false)
  const [reactionsByVariant, setReactionsByVariant] = React.useState<TwinReaction[][]>([])

  function updateVariant(i: number, value: string) {
    setVariants((prev) => prev.map((v, idx) => (idx === i ? value : v)))
  }
  function addVariant() {
    if (variants.length >= MAX_VARIANTS) return
    setVariants((prev) => [...prev, ""])
  }
  function removeVariant(i: number) {
    setVariants((prev) => prev.filter((_, idx) => idx !== i))
  }

  async function handleRun() {
    const activeVariants = variants.map((v) => v.trim()).filter(Boolean)
    if (activeVariants.length === 0) {
      toast.error("Enter at least one message to test")
      return
    }
    if (personas.length === 0) {
      toast.error("Add contacts in the CRM first")
      return
    }
    setLoading(true)
    setReactionsByVariant([])
    try {
      const results = await Promise.all(
        activeVariants.map((content) => Promise.all(personas.map((p) => generateTwinReaction(p, content))))
      )
      setReactionsByVariant(results)
      toast.success(activeVariants.length > 1 ? "Message test complete" : "Simulation complete")
    } catch {
      toast.error("Couldn't run the simulation, please try again")
    } finally {
      setLoading(false)
    }
  }

  const isMultiVariant = reactionsByVariant.length > 1
  const { scores, bestVariantIndex } = isMultiVariant ? scoreVariants(reactionsByVariant) : { scores: [], bestVariantIndex: 0 }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Test messages against your audience</CardTitle>
        <CardDescription>Enter one message, or add up to {MAX_VARIANTS} variants to run a message test. Each persona reacts based on its real, CRM-derived traits.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {variants.map((v, i) => (
            <div key={i} className="flex items-start gap-2">
              <Textarea
                value={v}
                onChange={(e) => updateVariant(i, e.target.value)}
                rows={3}
                placeholder={variants.length > 1 ? `Variant ${i + 1}` : "Paste content to test, e.g. a social caption or ad headline..."}
                className="flex-1"
              />
              {variants.length > 1 && (
                <Button variant="ghost" size="icon" className="mt-1 h-7 w-7 shrink-0" onClick={() => removeVariant(i)}><X className="h-3.5 w-3.5" /></Button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center gap-2">
          {variants.length < MAX_VARIANTS && (
            <Button variant="outline" size="sm" onClick={addVariant}><Plus className="h-3.5 w-3.5" /> Add variant to compare</Button>
          )}
          <Button size="sm" onClick={handleRun} disabled={loading} className={variants.length < MAX_VARIANTS ? "" : "ml-auto"}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Run {variants.filter((v) => v.trim()).length > 1 ? "message test" : "simulation"}
          </Button>
        </div>

        {reactionsByVariant.length > 0 && (
          <div className="mt-5 space-y-5 border-t border-border pt-5">
            {isMultiVariant && (
              <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${reactionsByVariant.length}, minmax(0, 1fr))` }}>
                {scores.map((s) => (
                  <div key={s.variantIndex} className={cn("rounded-lg border p-3 text-center", s.variantIndex === bestVariantIndex ? "border-growth bg-growth/5" : "border-border")}>
                    {s.variantIndex === bestVariantIndex && (
                      <Badge variant="growth" className="mb-1.5 gap-1 text-[10px]"><Trophy className="h-3 w-3" /> Best performing</Badge>
                    )}
                    <p className="text-xs font-medium">Variant {s.variantIndex + 1}</p>
                    <p className="font-mono-data text-lg font-semibold">{s.totalScore}/{s.maxScore}</p>
                  </div>
                ))}
              </div>
            )}

            {reactionsByVariant.map((reactions, variantIndex) => (
              <div key={variantIndex}>
                {isMultiVariant && <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Variant {variantIndex + 1}</p>}
                <div className="space-y-3">
                  {personas.map((p, personaIndex) => {
                    const reaction = reactions[personaIndex]
                    if (!reaction) return null
                    const config = SENTIMENT_CONFIG[reaction.sentiment]
                    const Icon = config.icon
                    return (
                      <div key={p.id} className="flex items-start gap-3 rounded-lg bg-surface-2 p-3">
                        <Avatar className="h-8 w-8 shrink-0"><AvatarFallback>{p.avatarInitials}</AvatarFallback></Avatar>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{p.segment}</span>
                            <Badge variant={config.variant} className="gap-1 text-[10px]">
                              <Icon className={cn("h-3 w-3", config.className)} /> {config.label}
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm text-muted">{reaction.feedback}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
