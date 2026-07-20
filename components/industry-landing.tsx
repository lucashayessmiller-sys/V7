import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FAQ } from "@/components/faq";
import { blogPosts } from "@/lib/blog-content";
import { landingPages, type LandingPageContent } from "@/lib/landing-content";

export function IndustryLandingPage({ content }: { content: LandingPageContent }) {
  const relatedPosts = content.relatedBlogSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter(Boolean);
  const relatedPages = content.relatedLandingSlugs
    .map((slug) => landingPages.find((p) => p.slug === slug))
    .filter(Boolean);

  const pageFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageFaqJsonLd) }}
      />
      <Nav />
      <main id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden pt-16 md:pt-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px]" aria-hidden="true">
            <div className="absolute -top-24 right-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(closest-side,rgba(255,107,53,0.10),transparent)] blur-3xl" />
          </div>
          <div className="container-px relative mx-auto max-w-4xl py-10 text-center md:py-16">
            <Reveal>
              <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-mist backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-piste-green" />
                {content.eyebrow}
              </div>
              <h1 className="text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-snow sm:text-5xl">
                {content.h1}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-mist">
                {content.subhead}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/#contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Book a Personalized Demo
                  </Button>
                </Link>
                <Link href="/#pricing">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    See pricing
                  </Button>
                </Link>
              </div>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-mist">
                <ShieldCheck size={14} className="text-piste-green" aria-hidden="true" />
                Your first week is free · Live within 1 week, guaranteed
              </p>
            </Reveal>
          </div>
        </section>

        {/* Problem */}
        <section aria-labelledby="problem-heading" className="container-px mx-auto max-w-6xl py-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] uppercase tracking-widest text-flare">The problem</span>
            <h2 id="problem-heading" className="mt-3 text-balance font-display text-2xl font-bold tracking-tight text-snow sm:text-3xl">
              What slows {content.keyword.replace(" software", "")} operators down
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {content.problems.map((p) => (
              <Card key={p.title} className="p-6">
                <h3 className="font-display text-base font-semibold text-snow">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{p.copy}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Solution */}
        <section aria-labelledby="solution-heading" className="container-px mx-auto max-w-4xl py-16">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-widest text-piste-green">The fix</span>
            <h2 id="solution-heading" className="mt-3 text-balance font-display text-2xl font-bold tracking-tight text-snow sm:text-3xl">
              How Basecrew handles it
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-mist">{content.solutionIntro}</p>
            <ul className="mt-6 space-y-3">
              {content.solutionPoints.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm text-mist">
                  <Check size={16} className="mt-0.5 shrink-0 text-piste-green" aria-hidden="true" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Features */}
        <section aria-labelledby="features-heading" className="container-px mx-auto max-w-6xl py-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] uppercase tracking-widest text-piste-blue">Features</span>
            <h2 id="features-heading" className="mt-3 text-balance font-display text-2xl font-bold tracking-tight text-snow sm:text-3xl">
              Built for {content.keyword}
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.features.map((f) => (
              <Card key={f.title} className="p-6">
                <h3 className="font-display text-base font-semibold text-snow">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{f.copy}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Workflow */}
        <section aria-labelledby="workflow-heading" className="container-px mx-auto max-w-6xl py-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] uppercase tracking-widest text-flare">Workflow</span>
            <h2 id="workflow-heading" className="mt-3 text-balance font-display text-2xl font-bold tracking-tight text-snow sm:text-3xl">
              From booking to return
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4">
            {content.workflowSteps.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-border bg-surface/50 p-6">
                <span className="font-mono text-xs text-flare">0{i + 1}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-snow">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{step.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Equipment / Customer / Inventory benefit blocks */}
        <section aria-label="Benefits" className="container-px mx-auto max-w-6xl py-16">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {[content.equipmentBenefits, content.customerBenefits, content.inventoryBenefits].map((b) => (
              <Reveal key={b.heading}>
                <div className="h-full rounded-2xl border border-border bg-surface/40 p-7">
                  <h3 className="font-display text-lg font-semibold text-snow">{b.heading}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist">{b.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Internal links: related landing pages + blog posts */}
        {(relatedPages.length > 0 || relatedPosts.length > 0) && (
          <section aria-label="Related resources" className="container-px mx-auto max-w-6xl py-16">
            <Reveal className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedPages.map(
                (p) =>
                  p && (
                    <Link
                      key={p.slug}
                      href={`/${p.slug}`}
                      className="rounded-xl border border-border bg-surface/50 p-5 transition-colors hover:border-mist/30"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest text-piste-blue">Also see</span>
                      <h3 className="mt-2 font-display text-sm font-semibold text-snow">{p.metaTitle}</h3>
                    </Link>
                  )
              )}
              {relatedPosts.map(
                (p) =>
                  p && (
                    <Link
                      key={p.slug}
                      href={`/blog/${p.slug}`}
                      className="rounded-xl border border-border bg-surface/50 p-5 transition-colors hover:border-mist/30"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest text-flare">From the blog</span>
                      <h3 className="mt-2 font-display text-sm font-semibold text-snow">{p.title}</h3>
                    </Link>
                  )
              )}
            </Reveal>
          </section>
        )}

        <FAQ faqs={content.faqs} contactHref="/#contact" />

        {/* CTA */}
        <section className="container-px mx-auto max-w-4xl py-16 text-center">
          <Reveal>
            <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-snow sm:text-3xl">
              Ready to see it on your own fleet?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-mist">
              Every demo is built around your shop, your equipment, and your season.
            </p>
            <div className="mt-6">
              <Link href="/#contact">
                <Button size="lg">Book a Personalized Demo</Button>
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
