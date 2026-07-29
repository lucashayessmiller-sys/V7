import type { ModuleSignal } from "@/lib/data/cmo"

export interface HealthScoreResult {
  score: number // 0-100
  label: "Excellent" | "Strong" | "Needs attention" | "At risk"
  goodCount: number
  watchCount: number
  attentionCount: number
}

// Composite score straight off the same signals every module's data layer
// already computes (see lib/data/cmo.ts). No new numbers are invented:
// "good" signals count fully, "watch" partially, "attention" barely, then
// averaged, so the score always ties back to something a person can click
// into and verify.
export function computeHealthScore(signals: ModuleSignal[]): HealthScoreResult {
  const weights: Record<ModuleSignal["status"], number> = { good: 100, watch: 60, attention: 20 }
  const goodCount = signals.filter((s) => s.status === "good").length
  const watchCount = signals.filter((s) => s.status === "watch").length
  const attentionCount = signals.filter((s) => s.status === "attention").length

  const score = signals.length
    ? Math.round(signals.reduce((sum, s) => sum + weights[s.status], 0) / signals.length)
    : 0

  const label: HealthScoreResult["label"] =
    score >= 85 ? "Excellent" : score >= 65 ? "Strong" : score >= 45 ? "Needs attention" : "At risk"

  return { score, label, goodCount, watchCount, attentionCount }
}

export interface Priority {
  module: string
  href: string
  title: string
  detail: string
  severity: "attention" | "watch"
}

// Turns "watch"/"attention" signals into a short, ranked to-do list, this
// is the "today's priorities" surface. Deterministic and explainable by
// design: every entry traces back to one real signal and links straight
// to the module that would fix it, rather than a generic AI suggestion.
export function buildPriorities(signals: ModuleSignal[], limit = 5): Priority[] {
  return signals
    .filter((s): s is ModuleSignal & { status: "attention" | "watch" } => s.status !== "good")
    .sort((a, b) => (a.status === b.status ? 0 : a.status === "attention" ? -1 : 1))
    .slice(0, limit)
    .map((s) => ({
      module: s.module,
      href: s.href,
      title: `${s.module}: ${s.label.toLowerCase()} ${s.status === "attention" ? "needs attention" : "could improve"}`,
      detail: s.detail,
      severity: s.status,
    }))
}
