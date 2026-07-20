import { Timer, MapPin, Users2, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";

// Every line here is a stated commitment or a plain fact Basecrew controls
// (pricing policy, support target, where it's built). Nothing is phrased as
// a measured historical stat (like "99.9% uptime" or "average response
// time"), since there isn't yet the operating history to back that up
// honestly. Update this the moment there's real, measured data to report.
const commitments = [
  { icon: Timer, label: "We respond within 1 hour" },
  { icon: ShieldCheck, label: "Live within 1 week, guaranteed" },
  { icon: MapPin, label: "Canadian-built & supported" },
  { icon: Users2, label: "Unlimited staff logins, every plan" },
];

const equipmentCategories = ["Skis", "Bikes", "Snowboards", "Kayaks", "Outdoor equipment"];

export function TrustBar() {
  return (
    <section aria-label="What Basecrew commits to" className="border-y border-border bg-surface/40 py-10">
      <Reveal className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c) => (
            <div key={c.label} className="flex flex-col items-center justify-center text-center">
              <c.icon size={18} className="mb-2 text-flare" strokeWidth={1.75} aria-hidden="true" />
              <p className="text-sm font-medium leading-snug text-snow">{c.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 border-t border-border pt-6 sm:flex-row">
          <span className="font-mono text-[11px] uppercase tracking-widest text-mist">
            Built for rental operators managing:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {equipmentCategories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-snow"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
