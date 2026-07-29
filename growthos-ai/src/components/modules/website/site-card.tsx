"use client"
import Link from "next/link"
import { MoreHorizontal, Trash2, Layout } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useWebsiteStore } from "@/store/website-store"
import type { Site } from "@/lib/types"
import { formatDistanceToNow } from "date-fns"

export function SiteCard({ site }: { site: Site }) {
  const deleteSite = useWebsiteStore((s) => s.deleteSite)
  const heroHeadline = site.sections.find((s) => s.kind === "hero")?.headline

  return (
    <Card className="overflow-hidden">
      <Link href={`/ai-website-builder/${site.id}`}>
        <div className="flex flex-col items-center justify-center gap-2 bg-surface-2 px-4 py-8 text-center">
          <Layout className="h-6 w-6 text-muted" />
          <p className="line-clamp-2 text-xs text-muted">{heroHeadline || "No hero copy yet"}</p>
        </div>
      </Link>
      <CardContent className="flex items-center justify-between p-3">
        <div className="min-w-0">
          <Link href={`/ai-website-builder/${site.id}`} className="truncate text-sm font-medium hover:text-primary transition-colors block">{site.name}</Link>
          <div className="mt-0.5 flex items-center gap-1.5">
            <Badge variant={site.status === "published" ? "default" : "outline"} className="text-[9px]">{site.status}</Badge>
            <p className="text-xs text-muted">Updated {formatDistanceToNow(new Date(site.updatedAt), { addSuffix: true })}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-7 w-7 shrink-0"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => deleteSite(site.id)} className="text-danger"><Trash2 className="mr-2 h-3.5 w-3.5" /> Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardContent>
    </Card>
  )
}
