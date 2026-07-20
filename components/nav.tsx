"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/logo-mark";
import { landingPages } from "@/lib/landing-content";

const solutions = landingPages.map((p) => ({
  href: `/${p.slug}`,
  label: p.eyebrow,
  blurb: p.h1,
}));

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#industries", label: "Industries" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const solutionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!solutionsOpen) return;
    function onClickOutside(e: MouseEvent) {
      if (solutionsRef.current && !solutionsRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setSolutionsOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [solutionsOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-night/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <LogoMark className="h-5 w-5" />
          Basecrew
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex lg:gap-8">
          <div ref={solutionsRef} className="relative">
            <button
              onClick={() => setSolutionsOpen((v) => !v)}
              aria-expanded={solutionsOpen}
              aria-haspopup="true"
              className="flex items-center gap-1 text-sm text-mist transition-colors hover:text-snow"
            >
              Solutions
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`transition-transform duration-200 ${solutionsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {solutionsOpen && (
              <div className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-2xl border border-border bg-night/95 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                {solutions.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setSolutionsOpen(false)}
                    className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-raised"
                  >
                    <div className="text-sm font-medium text-snow">{s.label}</div>
                    <div className="mt-0.5 text-xs text-mist">{s.blurb}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-mist transition-colors hover:text-snow"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/#contact">
            <Button size="default">Book a Demo</Button>
          </Link>
        </div>

        <button
          className="-m-2 p-2 text-snow md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-night px-6 pb-6 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-4 pt-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-mist/70">Solutions</span>
            {solutions.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                onClick={() => setOpen(false)}
                className="-mt-1 text-sm text-mist hover:text-snow"
              >
                {s.label}
              </Link>
            ))}

            <div className="mt-1 border-t border-border pt-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-sm text-mist hover:text-snow"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <Link href="/#contact" onClick={() => setOpen(false)}>
              <Button className="mt-2 w-full">Book a Demo</Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
