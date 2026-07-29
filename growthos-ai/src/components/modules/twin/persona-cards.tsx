import { Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { TwinPersona } from "@/lib/types"

// Plain server-renderable cards. Every trait shown is computed from real
// CRM data, not invented, see engines/twin.
export function PersonaCards({ personas }: { personas: TwinPersona[] }) {
  if (personas.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center py-12 text-center">
          <Users className="h-8 w-8 text-muted" />
          <p className="mt-3 font-display text-sm font-semibold">No personas yet</p>
          <p className="mt-1 max-w-sm text-sm text-muted">Add contacts in the CRM first. Digital Twin builds its panel from real contact segments, not fictional personas.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {personas.map((p) => (
        <Card key={p.id}>
          <CardContent className="pt-5">
            <div className="flex items-center gap-2.5">
              <Avatar className="h-8 w-8"><AvatarFallback>{p.avatarInitials}</AvatarFallback></Avatar>
              <div>
                <p className="text-sm font-semibold">{p.segment}</p>
                <Badge variant="outline" className="text-[10px]">{p.sampleSize} contact{p.sampleSize === 1 ? "" : "s"}</Badge>
              </div>
            </div>
            <ul className="mt-3 space-y-1">
              {p.traits.map((t) => <li key={t} className="text-[11px] text-muted">- {t}</li>)}
            </ul>
            <p className="mt-2 text-[10px] text-muted italic">{p.basedOn}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
