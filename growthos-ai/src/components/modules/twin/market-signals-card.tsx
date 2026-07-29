import { Radar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { MarketSignal } from "@/lib/data/twin"

// Server-renderable, real composed data. See lib/data/twin.ts for what
// this pulls from and why.
export function MarketSignalsCard({ signals }: { signals: MarketSignal[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Radar className="h-4 w-4 text-primary" /> Market and competitive signals</CardTitle>
        <CardDescription>Real-time-ish research across your competitors and market position, composed from Competitor Intelligence and Analytics AI.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {signals.map((s) => (
          <div key={s.label} className="rounded-lg bg-surface-2 p-3">
            <p className="font-display text-lg font-semibold font-mono-data">{s.value}</p>
            <p className="text-xs font-medium">{s.label}</p>
            <p className="mt-0.5 text-[11px] text-muted">{s.detail}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
