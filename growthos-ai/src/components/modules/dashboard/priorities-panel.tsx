import Link from "next/link"
import { AlertCircle, AlertTriangle, CheckCircle2 } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import type { Priority } from "@/engines/cmo"

export function PrioritiesPanel({ priorities }: { priorities: Priority[] }) {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Today&apos;s priorities</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        {priorities.length === 0 && (
          <div className="flex items-center gap-2 rounded-lg px-2 py-4 text-sm text-muted">
            <CheckCircle2 className="h-4 w-4 text-growth" /> Everything tracked is in good shape right now.
          </div>
        )}
        {priorities.map((p, i) => {
          const Icon = p.severity === "attention" ? AlertCircle : AlertTriangle
          return (
            <Link
              key={i}
              href={p.href}
              className="flex items-start gap-3 rounded-lg px-2 py-2.5 text-sm hover:bg-surface-2 transition-colors"
            >
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${p.severity === "attention" ? "text-danger" : "text-amber"}`} />
              <div className="min-w-0">
                <p className="font-medium capitalize">{p.title}</p>
                <p className="text-xs text-muted">{p.detail}</p>
              </div>
            </Link>
          )
        })}
      </CardContent>
    </Card>
  )
}
