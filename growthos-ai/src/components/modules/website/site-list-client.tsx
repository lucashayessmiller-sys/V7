"use client"
import * as React from "react"
import { Layout } from "lucide-react"
import { SiteCard } from "@/components/modules/website/site-card"
import { NewSiteDialog } from "@/components/modules/website/new-site-dialog"
import { useWebsiteStore } from "@/store/website-store"
import type { Site } from "@/lib/types"

export function SiteListClient({ initialSites }: { initialSites: Site[] }) {
  const sites = useWebsiteStore((s) => s.sites)
  const hydrated = useWebsiteStore((s) => s.hydrated)
  const hydrate = useWebsiteStore((s) => s.hydrate)
  React.useEffect(() => { hydrate(initialSites) }, [hydrate, initialSites])

  const source = hydrated ? sites : initialSites

  if (source.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
        <Layout className="h-8 w-8 text-muted" />
        <p className="mt-3 font-display text-sm font-semibold">No sites yet</p>
        <p className="mt-1 max-w-xs text-sm text-muted">Generate a launch page, agency site, or SaaS page with AI copy for every section.</p>
        <div className="mt-4"><NewSiteDialog /></div>
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {source.map((s) => <SiteCard key={s.id} site={s} />)}
    </div>
  )
}
