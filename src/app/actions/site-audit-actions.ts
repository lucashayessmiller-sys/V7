"use server"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { getCurrentOrgContext } from "@/lib/data/org"
import type { SiteAuditResult } from "@/engines/site-audit"

export async function saveSiteAuditAction(url: string, audit: SiteAuditResult): Promise<{ success: boolean }> {
  const ctx = await getCurrentOrgContext()
  const supabase = await createSupabaseServerClient()
  if (!ctx || !supabase) return { success: false }

  const { error } = await supabase.from("organizations").update({ website_url: url, site_audit: audit }).eq("id", ctx.orgId)
  return { success: !error }
}
