"use client"
import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { ArrowRight, CheckCircle2, Loader2, FileText, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { PulseLogo } from "@/components/shell/pulse-logo"
import { cn } from "@/lib/utils"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { createOrganizationAction } from "@/app/actions/onboarding-actions"
import { useContentStore } from "@/store/content-store"
import { useSiteAuditStore } from "@/store/site-audit-store"
import { SiteAuditChecklist } from "@/components/modules/seo/site-audit-checklist"
import type { ContentBrief, Tone } from "@/lib/types"

const TONES: { label: string; value: Tone }[] = [
  { label: "Professional", value: "professional" },
  { label: "Friendly", value: "friendly" },
  { label: "Bold", value: "bold" },
  { label: "Playful", value: "playful" },
  { label: "Authoritative", value: "authoritative" },
  { label: "Empathetic", value: "empathetic" },
]
const CHANNELS = ["Website", "Blog / SEO", "Email", "Instagram", "Facebook", "LinkedIn", "TikTok", "Google Ads"]

export default function OnboardingPage() {
  const router = useRouter()
  const supabaseMode = isSupabaseConfigured()
  const createFromBrief = useContentStore((s) => s.createFromBrief)
  const [step, setStep] = React.useState(0)
  const [company, setCompany] = React.useState(supabaseMode ? "" : "Northbound Outfitters")
  const [websiteUrl, setWebsiteUrl] = React.useState("")
  const [industry, setIndustry] = React.useState(supabaseMode ? "" : "Outdoor & Lifestyle Retail")
  const [audience, setAudience] = React.useState(supabaseMode ? "" : "weekend hikers and campers")
  const [tone, setTone] = React.useState<Tone>("friendly")
  const [channels, setChannels] = React.useState<string[]>(["Website", "Blog / SEO", "Instagram"])
  const [finishing, setFinishing] = React.useState(false)
  const { audit, status: auditStatus, error: auditError, runAudit } = useSiteAuditStore()

  // "Generate first draft" step state. Runs a real generation call (same
  // /api/generate endpoint and deterministic fallback Content Factory
  // itself uses, nothing new) against what was actually entered, so the
  // very first thing a new workspace sees is one real, tailored artifact,
  // not a fabricated "we created 12 things for you" summary screen.
  const [draftStatus, setDraftStatus] = React.useState<"idle" | "loading" | "done" | "error">("idle")
  const [draftPiece, setDraftPiece] = React.useState<{ id: string; title: string } | null>(null)
  const generatingRef = React.useRef(false)

  const steps = ["Your brand", "Brand voice", "Channels", "First draft", "You're set"]
  const progress = ((step + 1) / steps.length) * 100

  function toggleChannel(c: string) {
    setChannels((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))
  }

  const generateFirstDraft = React.useCallback(async () => {
    if (generatingRef.current || draftStatus === "done") return
    generatingRef.current = true
    setDraftStatus("loading")

    const brief: ContentBrief = {
      topic: `${industry || "your industry"}: what ${audience || "your customers"} should know before choosing ${company || "a company like yours"}`,
      type: "blog",
      tone,
      audience: audience || "general audience",
      keywords: [industry].filter(Boolean),
      length: "medium",
      cta: "Learn more",
      notes: `First draft generated during onboarding for ${company || "this workspace"}.`,
    }

    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ brief }) })
      const data = await res.json()
      if (!res.ok || !data.text) throw new Error(data.error ?? "Generation failed")
      const piece = await createFromBrief(brief, data.text)
      setDraftPiece({ id: piece.id, title: piece.title })
      setDraftStatus("done")
    } catch {
      setDraftStatus("error")
      toast.error("Couldn't generate your first draft, you can try again from Content Factory")
    } finally {
      generatingRef.current = false
    }
  }, [company, industry, audience, tone, createFromBrief, draftStatus])

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional one-time kickoff when this step is entered, guarded by generatingRef/draftStatus so it can't loop
    if (step === 3 && draftStatus === "idle") generateFirstDraft()
    if (step === 3 && websiteUrl.trim() && auditStatus === "idle") runAudit(websiteUrl.trim())
  }, [step, draftStatus, generateFirstDraft, websiteUrl, auditStatus, runAudit])

  async function finishOnboarding() {
    if (!supabaseMode) {
      router.push("/dashboard")
      return
    }
    setFinishing(true)
    const result = await createOrganizationAction(
      company || "My Workspace",
      industry,
      { tone, targetAudience: audience },
      { websiteUrl: websiteUrl.trim() || undefined, audit: audit ?? undefined }
    )
    setFinishing(false)
    if (!result.success) {
      toast.error(result.error === "Not signed in" ? "Please log in first, then finish setup." : result.error)
      if (result.error === "Not signed in") router.push("/login")
      return
    }
    toast.success("Workspace created")
    router.push("/dashboard")
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-xl flex-col justify-center px-4 py-12">
      <div className="mb-8 flex items-center gap-2">
        <PulseLogo className="h-7 w-7 text-primary" />
        <span className="font-display text-base font-semibold">GrowthOS <span className="text-gradient-signal">AI</span></span>
      </div>

      <Progress value={progress} className="mb-6" />

      <Card className="animate-fade-up">
        {step === 0 && (
          <>
            <CardHeader>
              <CardTitle>Tell us about your brand</CardTitle>
              <CardDescription>This sets the context every AI module uses, including your first generated draft.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Company name</Label>
                <Input value={company} onChange={(e) => setCompany(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Website <span className="font-normal text-muted">(optional, we&apos;ll run a real technical audit on it)</span></Label>
                <Input value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} placeholder="yourcompany.com" />
              </div>
              <div className="space-y-1.5">
                <Label>Industry</Label>
                <Input value={industry} onChange={(e) => setIndustry(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Who are you trying to reach?</Label>
                <Input value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="e.g. small business owners, new homeowners" />
              </div>
            </CardContent>
          </>
        )}

        {step === 1 && (
          <>
            <CardHeader>
              <CardTitle>What&apos;s your brand voice?</CardTitle>
              <CardDescription>Every AI-generated draft will default to this tone, you can override it per piece.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {TONES.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setTone(t.value)}
                    className={cn(
                      "rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                      tone === t.value ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-surface-2"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </CardContent>
          </>
        )}

        {step === 2 && (
          <>
            <CardHeader>
              <CardTitle>Which channels do you use?</CardTitle>
              <CardDescription>We&apos;ll tailor content types and templates to these.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CHANNELS.map((c) => (
                  <button
                    key={c}
                    onClick={() => toggleChannel(c)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                      channels.includes(c) ? "border-growth bg-growth/10 text-growth" : "border-border hover:bg-surface-2"
                    )}
                  >
                    {channels.includes(c) && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {c}
                  </button>
                ))}
              </div>
            </CardContent>
          </>
        )}

        {step === 3 && (
          <>
            <CardHeader>
              <CardTitle>Setting up your workspace</CardTitle>
              <CardDescription>A real blog draft, and a real technical audit of your site if you gave us one, not placeholders.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {websiteUrl.trim() && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted"><Globe className="h-3.5 w-3.5" /> Website audit</p>
                  {auditStatus === "loading" && (
                    <div className="flex items-center gap-2.5 rounded-lg bg-surface-2 px-3 py-3 text-sm text-muted">
                      <Loader2 className="h-4 w-4 animate-spin" /> Fetching and analyzing {websiteUrl}...
                    </div>
                  )}
                  {auditStatus === "done" && audit && (
                    <div className="rounded-lg border border-border p-3">
                      <p className="mb-2 text-sm font-medium">Score: {audit.score}/100</p>
                      <SiteAuditChecklist audit={audit} />
                    </div>
                  )}
                  {auditStatus === "error" && (
                    <p className="text-sm text-muted">{auditError ?? "Couldn't audit that URL."} You can retry later from SEO + AI GEO Engine.</p>
                  )}
                </div>
              )}
              <div>
                <p className="mb-2 text-xs font-medium text-muted">First content draft</p>
                {draftStatus === "loading" && (
                  <div className="flex items-center gap-2.5 rounded-lg bg-surface-2 px-3 py-3 text-sm text-muted">
                    <Loader2 className="h-4 w-4 animate-spin" /> Generating a draft about {industry || "your industry"} for {audience || "your audience"}...
                  </div>
                )}
                {draftStatus === "done" && draftPiece && (
                  <div className="flex items-start gap-2.5 rounded-lg bg-growth/10 px-3 py-3 text-sm">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-growth" />
                    <div>
                      <p className="font-medium">{draftPiece.title}</p>
                      <p className="mt-0.5 text-xs text-muted">Saved to Content Factory as a draft, ready for you to review and edit.</p>
                    </div>
                  </div>
                )}
                {draftStatus === "error" && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted">That didn&apos;t go through. You can retry now, or generate your first piece later from Content Factory.</p>
                    <Button variant="outline" size="sm" onClick={() => setDraftStatus("idle")}>Try again</Button>
                  </div>
                )}
              </div>
            </CardContent>
          </>
        )}

        {step === 4 && (
          <>
            <CardHeader>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-growth/15 text-growth">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <CardTitle className="mt-3">You&apos;re all set, {company.split(" ")[0] || "there"}</CardTitle>
              <CardDescription>
                Your brand voice ({TONES.find((t) => t.value === tone)?.label}) now applies by default across every module.
                {draftPiece && " Your first draft is waiting in Content Factory."}
              </CardDescription>
            </CardHeader>
            {draftPiece && (
              <CardContent>
                <Link href={`/content-factory/${draftPiece.id}`} className="text-sm font-medium text-primary hover:underline">
                  Open your first draft →
                </Link>
              </CardContent>
            )}
          </>
        )}

        <CardContent className="flex items-center justify-between border-t border-border pt-5">
          <Button variant="ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button
              onClick={() => setStep((s) => s + 1)}
              disabled={(step === 0 && supabaseMode && !company.trim()) || (step === 3 && draftStatus === "loading")}
            >
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={finishOnboarding} disabled={finishing}>
              {finishing && <Loader2 className="h-4 w-4 animate-spin" />}
              Go to dashboard <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
