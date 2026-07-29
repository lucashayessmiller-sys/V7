"use client"
import * as React from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Plan {
  name: string
  monthlyPrice: number | null
  yearlyPrice: number | null
  priceLabel?: string
  description: string
  features: string[]
  cta: string
  href: string
  highlight: boolean
}

const PLANS: Plan[] = [
  {
    name: "Free", monthlyPrice: 0, yearlyPrice: 0,
    description: "Try the full product with demo data. No card required.",
    features: ["3 modules of your choice", "1 seat", "Demo workspace, no database needed", "Deterministic AI fallback (no API key needed)", "Community support"],
    cta: "Start free", href: "/signup", highlight: false,
  },
  {
    name: "Starter", monthlyPrice: 39, yearlyPrice: 390,
    description: "For one person running a handful of modules for real.",
    features: ["6 modules", "2 seats", "Real Supabase persistence", "300 AI generations / month included", "Email support"],
    cta: "Start free", href: "/signup", highlight: false,
  },
  {
    name: "Growth", monthlyPrice: 149, yearlyPrice: 1490,
    description: "For a team running every module day to day.",
    features: ["All modules", "5 seats", "2,000 AI generations / month included", "Priority support", "Overage billed per generation, no hard cutoff"],
    cta: "Start free", href: "/signup", highlight: true,
  },
  {
    name: "Scale", monthlyPrice: 399, yearlyPrice: 3990,
    description: "For teams that need higher volume and dedicated support.",
    features: ["All modules", "Unlimited seats", "8,000 AI generations / month included", "Dedicated onboarding", "Priority feature requests"],
    cta: "Start free", href: "/signup", highlight: false,
  },
  {
    name: "Enterprise", monthlyPrice: null, yearlyPrice: null, priceLabel: "Custom",
    description: "For multi-brand or multi-location businesses with custom needs.",
    features: ["Custom AI generation pool", "SSO and custom data retention", "Dedicated success manager", "SLA-backed support", "Multi-workspace support"],
    cta: "Contact us", href: "/docs", highlight: false,
  },
]

export function PricingTable() {
  const [annual, setAnnual] = React.useState(true)

  return (
    <div>
      <div className="mb-8 flex items-center justify-center gap-3">
        <span className={cn("text-sm", !annual && "font-medium")}>Monthly</span>
        <button
          onClick={() => setAnnual((a) => !a)}
          className={cn("relative h-6 w-11 rounded-full transition-colors", annual ? "bg-primary" : "bg-muted-2")}
          aria-label="Toggle annual billing"
        >
          <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform", annual ? "translate-x-5" : "translate-x-0.5")} />
        </button>
        <span className={cn("text-sm", annual && "font-medium")}>Annual <Badge variant="growth" className="ml-1 text-[10px]">2 months free</Badge></span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PLANS.map((plan) => {
          const price = plan.priceLabel ?? (annual ? plan.yearlyPrice : plan.monthlyPrice)
          const cadence = plan.priceLabel ? "" : annual ? "/yr" : "/mo"
          return (
            <Card key={plan.name} className={plan.highlight ? "border-primary ring-1 ring-primary/30" : undefined}>
              <CardContent className="pt-6">
                {plan.highlight && <Badge className="mb-3">Most popular</Badge>}
                <p className="font-display text-lg font-semibold">{plan.name}</p>
                <p className="mt-1 text-sm text-muted">{plan.description}</p>
                <p className="mt-4">
                  <span className="font-display text-3xl font-semibold">{typeof price === "number" ? `$${price}` : price}</span>
                  <span className="text-sm text-muted">{cadence}</span>
                </p>
                <Button className="mt-5 w-full" variant={plan.highlight ? "default" : "outline"} asChild>
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-growth" /> {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
