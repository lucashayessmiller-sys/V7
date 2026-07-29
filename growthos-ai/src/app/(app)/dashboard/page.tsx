import { TrendingUp, FileText, Users, Target } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { getBusinessSnapshot } from "@/lib/data/cmo"
import { getInitialContentItems } from "@/lib/data/content"
import { computeHealthScore, buildPriorities } from "@/engines/cmo"
import { CURRENT_USER } from "@/lib/demo-data"
import { SignalCards } from "@/components/modules/cmo/signal-cards"
import { RecentContent } from "@/components/modules/dashboard/recent-content"
import { HealthScoreCard } from "@/components/modules/dashboard/health-score-card"
import { PrioritiesPanel } from "@/components/modules/dashboard/priorities-panel"

const kpiAccent = "bg-primary/10 text-primary"

// Growth Command Center: every number and every priority on this page
// comes straight from getBusinessSnapshot(), the same cross-module
// aggregation AI CMO already computes. No separate dashboard data source,
// no fabricated figures, no duplicated queries, this page is composition
// only, matching how the rest of this codebase treats "cross-module
// orchestration" as reuse rather than a new subsystem.
export default async function DashboardPage() {
  const [snapshot, initialContentItems] = await Promise.all([
    getBusinessSnapshot(),
    getInitialContentItems(),
  ])

  const health = computeHealthScore(snapshot.signals)
  const priorities = buildPriorities(snapshot.signals)

  const kpis = [
    { label: "Pipeline value", value: `$${snapshot.kpis.pipelineValue.toLocaleString()}`, icon: TrendingUp },
    { label: "Revenue influenced", value: `$${snapshot.kpis.revenueInfluenced.toLocaleString()}`, delta: `${snapshot.kpis.revenueDeltaPct > 0 ? "+" : ""}${snapshot.kpis.revenueDeltaPct}%`, icon: Target },
    { label: "Total contacts", value: snapshot.kpis.totalContacts.toString(), icon: Users },
    { label: "Content published", value: `${snapshot.kpis.contentPublished}/${snapshot.kpis.contentTotal}`, icon: FileText },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <div className="mb-8 flex flex-col gap-1">
        <h1 className="font-display text-2xl font-semibold">Good to see you, {CURRENT_USER.name.split(" ")[0]}</h1>
        <p className="text-sm text-muted">Here&apos;s where things stand across your marketing, and what needs your attention today.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon
          return (
            <Card key={k.label}>
              <CardContent className="pt-5">
                <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${kpiAccent}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <p className="font-display text-2xl font-semibold font-mono-data">{k.value}</p>
                <p className="mt-0.5 text-xs text-muted">{k.label}</p>
                {k.delta && <p className="mt-1.5 text-xs font-medium text-growth">{k.delta} vs. last period</p>}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <HealthScoreCard health={health} />
        <PrioritiesPanel priorities={priorities} />
      </div>

      <div className="mt-6">
        <h2 className="mb-3 font-display text-sm font-semibold text-muted">Every module, at a glance</h2>
        <SignalCards signals={snapshot.signals} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <RecentContent initialItems={initialContentItems} />
      </div>
    </div>
  )
}
