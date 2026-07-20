import { MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function TrustedBy() {
  return (
    <section aria-label="Where Basecrew operates" className="container-px mx-auto max-w-7xl py-10">
      <Reveal>
        <div className="mx-auto flex max-w-xl flex-col items-center gap-2 text-center">
          <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-mist">
            <MapPin size={12} className="text-piste-green" aria-hidden="true" />
            Where we operate
          </span>
          <p className="text-sm text-mist">
            Basecrew just launched and is currently operating with rental shops in the{" "}
            <span className="text-snow">Blue Mountain Village</span> area, including{" "}
            <span className="text-snow">Rick&apos;s Pro Shop</span>. We&apos;re growing deliberately, one
            shop at a time.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
