import "server-only"
import type { Site } from "@/lib/types"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { getCurrentOrgContext } from "@/lib/data/org"

interface SiteRow {
  id: string; name: string; slug: string; template: string
  theme: unknown; sections: unknown; status: string
  owner_name: string | null; created_at: string; updated_at: string
}

function mapSite(row: SiteRow): Site {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    template: row.template as Site["template"],
    theme: (row.theme as Site["theme"]) ?? { accent: "primary", font: "display" },
    sections: (row.sections as Site["sections"]) ?? [],
    status: row.status as Site["status"],
    owner: row.owner_name ?? "Unknown",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

// Same graceful-degrade pattern as Creative Studio: with no Supabase
// project configured (or no resolvable org), the builder simply starts
// empty and every site the user creates lives in the client-side store
// for the session.
export async function getInitialSites(): Promise<Site[]> {
  const ctx = await getCurrentOrgContext()
  if (!ctx) return []

  const supabase = await createSupabaseServerClient()
  if (!supabase) return []

  const { data, error } = await supabase
    .from("sites")
    .select("*")
    .eq("org_id", ctx.orgId)
    .order("updated_at", { ascending: false })

  if (error || !data) {
    if (error) console.error("[data/website] query failed:", error)
    return []
  }
  return (data as SiteRow[]).map(mapSite)
}
