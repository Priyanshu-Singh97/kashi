"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { guides } from "@/lib/guides-data";

export function GuidesPreview() {
  return (
    <section id="guides" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-accent">
              Walk With Locals
            </p>
            <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
              <span className="text-balance">Connect With Local Guides</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-foreground/70">
              Experience the hidden soul of Kashi through the eyes of those who have called it home
              for generations. Verified local guides who know every secret lane and whispered legend.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((guide, i) => (
            <ScrollReveal key={guide.id} delay={i * 100}>
              <div className="group overflow-hidden rounded-2xl border border-border bg-card/50 transition-all duration-500 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={guide.image}
                    alt={`${guide.name}, local Kashi guide`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  {guide.verified && (
                    <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-green-600/90 px-2 py-0.5 text-[10px] font-medium text-foreground backdrop-blur-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      Verified
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg font-bold text-foreground">{guide.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{guide.experience}</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-accent"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <span className="text-sm font-semibold text-accent">{guide.rating}</span>
                    <span className="text-xs text-muted-foreground">({guide.reviewCount})</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {guide.specialization.slice(0, 2).map((spec) => (
                      <span key={spec} className="rounded-full border border-border bg-muted/50 px-2 py-0.5 text-[10px] text-foreground/60">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400}>
          <div className="mt-12 text-center">
            <Link
              href="/guides"
              className="inline-block rounded-full border-2 border-accent bg-accent/10 px-8 py-3 text-sm font-semibold text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground"
            >
              View All Guides & Book
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
