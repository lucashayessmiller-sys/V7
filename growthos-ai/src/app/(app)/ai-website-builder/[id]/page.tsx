"use client"
import * as React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { SiteEditorClient } from "@/components/modules/website/website-client"
import { useWebsiteStore } from "@/store/website-store"

// Same rationale as Creative Studio's editor page: this is a heavily
// interactive client surface with no natural demo seed per-site, so it
// resolves the site from the client store rather than a server fetch by id.
export default function WebsiteEditorPage() {
  const params = useParams<{ id: string }>()
  const sites = useWebsiteStore((s) => s.sites)
  const hydrate = useWebsiteStore((s) => s.hydrate)
  React.useEffect(() => { hydrate() }, [hydrate])

  const site = sites.find((s) => s.id === params.id)

  if (!site) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-sm text-muted">This site doesn&apos;t exist, or hasn&apos;t loaded in this session yet.</p>
        <Button variant="outline" className="mt-4" asChild>
          <Link href="/ai-website-builder">Back to AI Website Builder</Link>
        </Button>
      </div>
    )
  }

  return <SiteEditorClient site={site} key={site.id} />
}
