import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import type { HealthScoreResult } from "@/engines/cmo"

const LABEL_STYLE: Record<HealthScoreResult["label"], string> = {
  "Excellent": "text-growth",
  "Strong": "text-growth",
  "Needs attention": "text-amber",
  "At risk": "text-danger",
}

const RING_COLOR: Record<HealthScoreResult["label"], string> = {
  "Excellent": "stroke-growth",
  "Strong": "stroke-growth",
  "Needs attention": "stroke-amber",
  "At risk": "stroke-danger",
}

export function HealthScoreCard({ health }: { health: HealthScoreResult }) {
  const circumference = 2 * Math.PI * 40
  const offset = circumference - (health.score / 100) * circumference

  return (
    <Card className="lg:col-span-1">
      <CardContent className="flex flex-col items-center pt-6 text-center">
        <p className="text-xs font-medium text-muted">Marketing Health Score</p>
        <div className="relative mt-3 h-24 w-24">
          <svg viewBox="0 0 96 96" className="h-24 w-24 -rotate-90">
            <circle cx="48" cy="48" r="40" className="stroke-border" strokeWidth="8" fill="none" />
            <circle
              cx="48" cy="48" r="40" strokeWidth="8" fill="none" strokeLinecap="round"
              className={RING_COLOR[health.label]}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-2xl font-semibold font-mono-data">{health.score}</span>
          </div>
        </div>
        <p className={`mt-2 text-sm font-medium ${LABEL_STYLE[health.label]}`}>{health.label}</p>
        <p className="mt-1 text-xs text-muted">
          {health.goodCount} healthy · {health.watchCount} to watch · {health.attentionCount} need attention
        </p>
        <Link href="/ai-cmo" className="mt-3 text-xs font-medium text-primary hover:underline">Open AI CMO for the full brief →</Link>
      </CardContent>
    </Card>
  )
}
