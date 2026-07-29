"use server"
import { revalidatePath } from "next/cache"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { getCurrentOrgContext } from "@/lib/data/org"
import type { Site, SiteSection, SiteTheme } from "@/lib/types"

type ActionResult<T = undefined> = { success: true; data: T } | { success: false; error: string }

export async function createSiteAction(input: { name: string; slug: string; template: Site["template"]; theme: SiteTheme; sections: SiteSection[] }): Promise<ActionResult<{ id: string }>> {
  const ctx = await getCurrentOrgContext()
  const supabase = await createSupabaseServerClient()
  if (!ctx || !ctx.userId || !supabase) return { success: false, error: "Supabase not configured" }

  const { data, error } = await supabase
    .from("sites")
    .insert({
      org_id: ctx.orgId, name: input.name, slug: input.slug, template: input.template,
      theme: input.theme, sections: input.sections, owner_id: ctx.userId, owner_name: ctx.userName,
    })
    .select("id")
    .single()

  if (error || !data) return { success: false, error: error?.message ?? "Failed to save site" }
  revalidatePath("/ai-website-builder")
  return { success: true, data: { id: data.id } }
}

export async function updateSiteAction(id: string, patch: Partial<Pick<Site, "name" | "sections" | "theme" | "status">>): Promise<ActionResult> {
  const supabase = await createSupabaseServerClient()
  if (!supabase) return { success: false, error: "Supabase not configured" }

  const dbPatch: Record<string, unknown> = {}
  if (patch.name !== undefined) dbPatch.name = patch.name
  if (patch.sections !== undefined) dbPatch.sections = patch.sections
  if (patch.theme !== undefined) dbPatch.theme = patch.theme
  if (patch.status !== undefined) dbPatch.status = patch.status

  const { error } = await supabase.from("sites").update(dbPatch).eq("id", id)
  if (error) return { success: false, error: error.message }
  revalidatePath("/ai-website-builder")
  return { success: true, data: undefined }
}

export async function deleteSiteAction(id: string): Promise<ActionResult> {
  const supabase = await createSupabaseServerClient()
  if (!supabase) return { success: false, error: "Supabase not configured" }
  const { error } = await supabase.from("sites").delete().eq("id", id)
  if (error) return { success: false, error: error.message }
  revalidatePath("/ai-website-builder")
  return { success: true, data: undefined }
}
