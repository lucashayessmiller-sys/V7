import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { blogPosts } from "@/lib/blog-content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides on running a rental shop: reducing lineups, managing inventory, choosing rental software, and what it actually costs.",
  alternates: { canonical: "https://www.getbasecrew.com/blog" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogIndexPage() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <div>
      <Nav />
      <main id="main-content">
        <div className="container-px mx-auto max-w-5xl py-16">
          <Reveal className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-widest text-flare">Blog</span>
            <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-snow sm:text-4xl">
              Running a rental shop, in practice
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-mist">
              Practical, shop-tested guides on inventory, staffing, software, and the operational
              details that actually decide whether a busy weekend runs smoothly.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {sorted.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex h-full flex-col rounded-2xl border border-border bg-surface/50 p-6 transition-colors hover:border-mist/30"
                >
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-flare">
                    <span>{post.category}</span>
                    <span className="text-mist">·</span>
                    <span className="flex items-center gap-1 text-mist">
                      <Clock size={11} aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-lg font-semibold text-snow">{post.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{post.description}</p>
                  <p className="mt-4 font-mono text-[11px] text-mist">{formatDate(post.publishedAt)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
