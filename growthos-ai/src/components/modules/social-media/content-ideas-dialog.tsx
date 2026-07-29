"use client"
import * as React from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Lightbulb, Loader2, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { PlatformBadge } from "@/components/modules/social-media/platform-badge"
import { generateContentIdeas, generateSocialCaption, type ContentIdea } from "@/lib/ai/social-generate"
import { useSocialStore } from "@/store/social-store"
import type { SocialBrief } from "@/lib/types"

export function ContentIdeasDialog() {
  const router = useRouter()
  const createFromBrief = useSocialStore((s) => s.createFromBrief)
  const [open, setOpen] = React.useState(false)
  const [theme, setTheme] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [creatingIndex, setCreatingIndex] = React.useState<number | null>(null)
  const [ideas, setIdeas] = React.useState<ContentIdea[]>([])

  async function handleGenerate() {
    if (!theme.trim()) {
      toast.error("Enter a theme or topic first")
      return
    }
    setLoading(true)
    setIdeas([])
    try {
      const results = await generateContentIdeas(theme)
      setIdeas(results)
    } catch {
      toast.error("Couldn't generate ideas, please try again")
    } finally {
      setLoading(false)
    }
  }

  async function handleUseIdea(idea: ContentIdea, index: number) {
    setCreatingIndex(index)
    try {
      const brief: SocialBrief = {
        topic: idea.hook, platform: idea.platform, tone: "friendly", mediaType: idea.mediaType,
        audience: "", hashtagCount: 5, cta: "",
      }
      const { caption, hashtags } = await generateSocialCaption(brief)
      const post = await createFromBrief(brief, caption, hashtags)
      setOpen(false)
      router.push(`/social-media/${post.id}`)
    } catch {
      toast.error("Couldn't create a post from this idea, please try again")
    } finally {
      setCreatingIndex(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline"><Lightbulb className="h-4 w-4" /> Content ideas</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Content idea generator</DialogTitle>
          <DialogDescription>Brainstorm a batch of post concepts across platforms and formats, then turn any of them into a real draft in one click.</DialogDescription>
        </DialogHeader>

        <div className="flex gap-2">
          <Input value={theme} onChange={(e) => setTheme(e.target.value)} placeholder="e.g. fall trail season, new boot line" />
          <Button onClick={handleGenerate} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Generate
          </Button>
        </div>

        {ideas.length > 0 && (
          <div className="space-y-2 pt-2">
            {ideas.map((idea, i) => (
              <div key={i} className="flex items-start justify-between gap-3 rounded-lg border border-border p-3">
                <div className="min-w-0">
                  <div className="mb-1"><PlatformBadge platform={idea.platform} /></div>
                  <p className="text-sm font-medium">{idea.hook}</p>
                  <p className="mt-0.5 text-xs text-muted">{idea.rationale}</p>
                </div>
                <Button size="sm" variant="secondary" className="shrink-0" onClick={() => handleUseIdea(idea, i)} disabled={creatingIndex !== null}>
                  {creatingIndex === i ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ArrowRight className="h-3.5 w-3.5" />}
                  Use
                </Button>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
