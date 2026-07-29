import type { SiteSection, SiteTemplate, SiteTheme } from "@/lib/types"

export interface SiteTemplateDef {
  id: SiteTemplate
  name: string
  description: string
  defaultTheme: SiteTheme
}

export const SITE_TEMPLATES: SiteTemplateDef[] = [
  {
    id: "launch",
    name: "Product Launch",
    description: "Single-page launch site: hero, feature grid, testimonial, pricing, CTA.",
    defaultTheme: { accent: "growth", font: "display" },
  },
  {
    id: "agency",
    name: "Agency / Services",
    description: "Services-led layout: hero, capabilities, social proof, contact CTA.",
    defaultTheme: { accent: "primary", font: "display" },
  },
  {
    id: "saas",
    name: "SaaS Product",
    description: "Feature-forward SaaS page: hero, features, pricing tiers, footer.",
    defaultTheme: { accent: "primary", font: "sans" },
  },
]

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`
}

// Starting sections per template. Headlines/body are short, editable
// placeholders, not filled by AI until the user generates copy for a
// section, they exist so the preview never renders empty.
export function blankSectionsForTemplate(template: SiteTemplate): SiteSection[] {
  const base: Record<SiteTemplate, SiteSection[]> = {
    launch: [
      { id: uid("sec"), kind: "hero", headline: "Your product, launching soon", subheadline: "A one-line pitch that makes the value obvious.", body: "", ctaLabel: "Get early access", ctaUrl: "#" },
      { id: uid("sec"), kind: "features", headline: "Why it's different", subheadline: "", body: "", ctaLabel: "", ctaUrl: "", features: [
        { title: "Feature one", description: "Describe the first key capability." },
        { title: "Feature two", description: "Describe the second key capability." },
        { title: "Feature three", description: "Describe the third key capability." },
      ] },
      { id: uid("sec"), kind: "testimonial", headline: "What early users say", subheadline: "", body: "\"This changed how our team works.\" — A happy customer", ctaLabel: "", ctaUrl: "" },
      { id: uid("sec"), kind: "cta", headline: "Ready to try it?", subheadline: "Join the waitlist today.", body: "", ctaLabel: "Join waitlist", ctaUrl: "#" },
      { id: uid("sec"), kind: "footer", headline: "", subheadline: "", body: "© " + new Date().getFullYear() + " Your Company", ctaLabel: "", ctaUrl: "" },
    ],
    agency: [
      { id: uid("sec"), kind: "hero", headline: "Marketing that moves the needle", subheadline: "A full-service team for brands ready to grow.", body: "", ctaLabel: "Book a call", ctaUrl: "#" },
      { id: uid("sec"), kind: "features", headline: "What we do", subheadline: "", body: "", ctaLabel: "", ctaUrl: "", features: [
        { title: "Strategy", description: "Positioning, planning, and go-to-market." },
        { title: "Content", description: "Blog, social, and email production." },
        { title: "Paid media", description: "Cross-channel campaign management." },
      ] },
      { id: uid("sec"), kind: "testimonial", headline: "Client results", subheadline: "", body: "\"Revenue up 40% in two quarters.\" — A client", ctaLabel: "", ctaUrl: "" },
      { id: uid("sec"), kind: "cta", headline: "Let's talk about your goals", subheadline: "", body: "", ctaLabel: "Get in touch", ctaUrl: "#" },
      { id: uid("sec"), kind: "footer", headline: "", subheadline: "", body: "© " + new Date().getFullYear() + " Your Agency", ctaLabel: "", ctaUrl: "" },
    ],
    saas: [
      { id: uid("sec"), kind: "hero", headline: "The platform your team will actually use", subheadline: "Set up in minutes, not months.", body: "", ctaLabel: "Start free trial", ctaUrl: "#" },
      { id: uid("sec"), kind: "features", headline: "Built for how you work", subheadline: "", body: "", ctaLabel: "", ctaUrl: "", features: [
        { title: "Fast onboarding", description: "Live in minutes with guided setup." },
        { title: "Integrates everywhere", description: "Connects to the tools you already use." },
        { title: "Enterprise-ready", description: "SSO, RBAC, and audit logs included." },
      ] },
      { id: uid("sec"), kind: "pricing", headline: "Simple, transparent pricing", subheadline: "", body: "Starter · Growth · Scale plans, billed monthly or annually.", ctaLabel: "See pricing", ctaUrl: "#" },
      { id: uid("sec"), kind: "cta", headline: "Start your free trial", subheadline: "No credit card required.", body: "", ctaLabel: "Get started", ctaUrl: "#" },
      { id: uid("sec"), kind: "footer", headline: "", subheadline: "", body: "© " + new Date().getFullYear() + " Your Company", ctaLabel: "", ctaUrl: "" },
    ],
  }
  return base[template]
}

export function slugify(name: string) {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || uid("site")
}
