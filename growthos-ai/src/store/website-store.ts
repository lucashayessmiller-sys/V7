"use client"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import { toast } from "sonner"
import type { Site, SiteSection, SiteTheme, SiteTemplate } from "@/lib/types"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { createSiteAction, updateSiteAction, deleteSiteAction } from "@/app/actions/website-actions"

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`
}

interface WebsiteStore {
  sites: Site[]
  hydrated: boolean
  hydrate: (initial?: Site[]) => void
  createSite: (input: { name: string; slug: string; template: SiteTemplate; theme: SiteTheme; sections: SiteSection[] }) => Promise<Site>
  updateSite: (id: string, patch: Partial<Pick<Site, "name" | "sections" | "theme" | "status">>) => void
  deleteSite: (id: string) => void
}

export const useWebsiteStore = create<WebsiteStore>()(
  persist(
    (set, get) => ({
      sites: [],
      hydrated: false,
      hydrate: (initial) => {
        if (isSupabaseConfigured()) {
          set({ sites: initial ?? get().sites, hydrated: true })
        } else if (get().sites.length === 0) {
          set({ sites: initial ?? [], hydrated: true })
        } else {
          set({ hydrated: true })
        }
      },
      createSite: async (input) => {
        const now = new Date().toISOString()

        if (isSupabaseConfigured()) {
          const result = await createSiteAction(input)
          if (result.success) {
            const site: Site = { ...input, id: result.data.id, status: "draft", owner: "You", createdAt: now, updatedAt: now }
            set({ sites: [site, ...get().sites] })
            return site
          }
          toast.error("Couldn't save this site, please try again")
          throw new Error(result.error)
        }

        const site: Site = { ...input, id: uid("site"), status: "draft", owner: "You", createdAt: now, updatedAt: now }
        set({ sites: [site, ...get().sites] })
        return site
      },
      updateSite: (id, patch) => {
        set({ sites: get().sites.map((s) => (s.id === id ? { ...s, ...patch, updatedAt: new Date().toISOString() } : s)) })
        if (isSupabaseConfigured()) {
          updateSiteAction(id, patch).then((r) => { if (!r.success) toast.error("Couldn't sync this site") })
        }
      },
      deleteSite: (id) => {
        set({ sites: get().sites.filter((s) => s.id !== id) })
        if (isSupabaseConfigured()) {
          deleteSiteAction(id).then((r) => { if (!r.success) toast.error("Couldn't delete this site") })
        }
      },
    }),
    { name: "growthos-website-store" }
  )
)
