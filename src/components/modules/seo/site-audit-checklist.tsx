import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react"
import type { SiteAuditResult } from "@/engines/site-audit"

const ICON = { pass: CheckCircle2, warn: AlertTriangle, fail: XCircle }
const COLOR = { pass: "text-growth", warn: "text-amber", fail: "text-danger" }

export function SiteAuditChecklist({ audit }: { audit: SiteAuditResult }) {
  return (
    <div className="space-y-1">
      {audit.findings.map((f) => {
        const Icon = ICON[f.status]
        return (
          <div key={f.id} className="flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-sm">
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${COLOR[f.status]}`} />
            <div>
              <p className="font-medium">{f.label}</p>
              <p className="text-xs text-muted">{f.detail}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
