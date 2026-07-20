import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { blogPosts, type BlogPost } from "@/lib/blog-content";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
}

export function BlogPostView({ post }: { post: BlogPost }) {
  const related = post.relatedSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));

  return (
    <div>
      <Nav />
      <main id="main-content">
        <article className="container-px mx-auto max-w-3xl py-16">
          <Reveal>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-mist hover:text-snow">
              <ArrowLeft size={14} aria-hidden="true" />
              Back to blog
            </Link>

            <div className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-flare">
              <span>{post.category}</span>
              <span className="text-mist">·</span>
              <span className="flex items-center gap-1 text-mist">
                <Clock size={12} aria-hidden="true" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-snow sm:text-4xl">
              {post.title}
            </h1>

            <p className="mt-3 font-mono text-xs text-mist">
              Published {formatDate(post.publishedAt)}
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-8 space-y-4">
            {post.intro.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-mist">
                {p}
              </p>
            ))}
          </Reveal>

          {post.sections.map((section, i) => (
            <Reveal key={section.heading} delay={0.05} className="mt-10">
              <h2 className="font-display text-xl font-semibold text-snow sm:text-2xl">{section.heading}</h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="text-base leading-relaxed text-mist">
                    {p}
                  </p>
                ))}
              </div>
              {i === Math.floor(post.sections.length / 2) - 1 && (
                <div className="mt-8 rounded-2xl border border-flare/30 bg-flare/5 p-6">
                  <p className="text-sm text-mist">
                    Curious how this looks in practice? See how Basecrew handles it in a{" "}
                    <Link href="/#contact" className="font-medium text-flare hover:text-flare-hover">
                      personalized demo
                    </Link>
                    , built around your fleet and your season.
                  </p>
                </div>
              )}
            </Reveal>
          ))}

          <Reveal delay={0.05} className="mt-12">
            <h2 className="font-display text-xl font-semibold text-snow sm:text-2xl">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-surface/40">
              {post.faqs.map((f) => (
                <div key={f.q} className="p-6">
                  <h3 className="font-display text-base font-medium text-snow">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{f.a}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05} className="mt-12 rounded-2xl border border-border bg-surface/60 p-7 text-center">
            <h2 className="font-display text-lg font-semibold text-snow">
              See how Basecrew handles {post.relatedLandingPage.label}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-mist">
              Book a personalized demo built around your shop, or explore what Basecrew includes for{" "}
              <Link href={post.relatedLandingPage.href} className="text-flare hover:text-flare-hover">
                {post.relatedLandingPage.label}
              </Link>
              .
            </p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/#contact">
                <Button className="w-full sm:w-auto">Book a Personalized Demo</Button>
              </Link>
              <Link href={post.relatedLandingPage.href}>
                <Button variant="secondary" className="w-full sm:w-auto">
                  Explore {post.relatedLandingPage.label}
                </Button>
              </Link>
            </div>
          </Reveal>

          {related.length > 0 && (
            <Reveal delay={0.05} className="mt-12">
              <h2 className="font-display text-lg font-semibold text-snow">Related reading</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="rounded-xl border border-border bg-surface/50 p-5 transition-colors hover:border-mist/30"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest text-flare">{r.category}</span>
                    <h3 className="mt-2 font-display text-sm font-semibold text-snow">{r.title}</h3>
                  </Link>
                ))}
              </div>
            </Reveal>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
