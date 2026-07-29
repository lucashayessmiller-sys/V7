import { getInitialSites } from "@/lib/data/website"
import { SiteListClient } from "@/components/modules/website/site-list-client"
import { NewSiteDialog } from "@/components/modules/website/new-site-dialog"

export default async function AiWebsiteBuilderPage() {
  const sites = await getInitialSites()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">AI Website Builder</h1>
          <p className="text-sm text-muted mt-0.5">Generate and edit launch, agency, and SaaS pages, section by section.</p>
        </div>
        <NewSiteDialog />
      </div>
      <SiteListClient initialSites={sites} />
    </div>
  )
}
