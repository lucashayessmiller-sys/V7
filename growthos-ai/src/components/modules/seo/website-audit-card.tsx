"use client"
import * as React from "react"
import { Loader2, Globe } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useSiteAuditStore } from "@/store/site-audit-store"
import { SiteAuditChecklist } from "@/components/modules/seo/site-audit-checklist"

export function WebsiteAuditCard() {
  const { url, audit, status, error, runAudit } = useSiteAuditStore()
  const [input, setInput] = React.useState(url ?? "")

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Globe className="h-4 w-4" /> Website audit</CardTitle>
        <CardDescription>A real fetch-and-analyze technical audit of your site, not simulated data.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex gap-2">
          <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="yourcompany.com" className="h-9" />
          <Button size="sm" disabled={status === "loading" || !input.trim()} onClick={() => runAudit(input.trim())}>
            {status === "loading" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {audit ? "Re-run audit" : "Run audit"}
          </Button>
        </div>
        {status === "error" && <p className="text-sm text-danger">{error}</p>}
        {audit && (
          <div className="rounded-lg border border-border p-3">
            <p className="mb-2 text-sm font-medium">Score: {audit.score}/100 · last checked {audit.url}</p>
            <SiteAuditChecklist audit={audit} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
