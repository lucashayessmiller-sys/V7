"use client"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { SiteAuditResult } from "@/engines/site-audit"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { saveSiteAuditAction } from "@/app/actions/site-audit-actions"

interface SiteAuditStore {
  url: string | null
  audit: SiteAuditResult | null
  status: "idle" | "loading" | "done" | "error"
  error: string | null
  runAudit: (url: string) => Promise<void>
}

export const useSiteAuditStore = create<SiteAuditStore>()(
  persist(
    (set) => ({
      url: null,
      audit: null,
      status: "idle",
      error: null,
      runAudit: async (url) => {
        set({ status: "loading", error: null })
        try {
          const res = await fetch("/api/audit-site", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url }) })
          const data = await res.json()
          if (!res.ok) throw new Error(data.error ?? "Audit failed")
          set({ audit: data as SiteAuditResult, url: data.url, status: "done" })
          if (isSupabaseConfigured()) saveSiteAuditAction(data.url, data as SiteAuditResult)
        } catch (err) {
          set({ status: "error", error: err instanceof Error ? err.message : "Audit failed" })
        }
      },
    }),
    { name: "growthos-site-audit" }
  )
)
