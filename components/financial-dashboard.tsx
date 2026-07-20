import { TrendingUp, PieChart, FileDown, Building2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { FinanceMockup } from "@/components/mockups";

const points = [
  {
    icon: TrendingUp,
    title: "Revenue, updated as it happens",
    copy: "Every checkout and return updates your revenue picture immediately, not at end of day or after a manual export.",
  },
  {
    icon: PieChart,
    title: "See what's actually earning",
    copy: "Revenue broken down by equipment category, so you know whether skis, boards, or bikes are carrying the season.",
  },
  {
    icon: FileDown,
    title: "Export when you need to",
    copy: "CSV and PDF exports for your accountant, ready at tax time or whenever you need a real number, not a guess.",
  },
  {
    icon: Building2,
    title: "Roll up multiple locations",
    copy: "Multi-location shops see revenue by site as well as combined, on the Peak Season plan.",
  },
];

export function FinancialDashboard() {
  return (
    <section aria-labelledby="financial-heading" className="container-px mx-auto max-w-7xl py-20">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-widest text-piste-green">New</span>
          <h2 id="financial-heading" className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-snow sm:text-4xl">
            Real-Time Financial Reporting
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Stop waiting until the season ends to find out how it actually went. Basecrew&apos;s
            financial dashboard shows revenue, category performance, and trends live, so you
            can make decisions during the season, not after it.
          </p>
          <ul className="mt-6 space-y-4">
            {points.map(({ icon: Icon, title, copy }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-raised">
                  <Icon size={16} className="text-flare" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-snow">{title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-mist">{copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <FinanceMockup />
        </Reveal>
      </div>
    </section>
  );
}
