"use client";

import { useState } from "react";
import Link from "next/link";
import { guides } from "@/lib/guides-data";
import { GuideCard } from "@/components/GuideCard";
import { BookingModal } from "@/components/BookingModal";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { Guide } from "@/lib/types";

const specializations = [
  "All",
  "Heritage Walk",
  "Food Trail",
  "Spiritual Tour",
  "Photography Walk",
  "Night Exploration",
  "Boat Ride & Ghats",
];

export default function GuidesPage() {
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? guides
    : guides.filter((g) => g.specialization.includes(filter));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-secondary/30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-serif text-2xl font-bold text-accent">
            Kashi
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm text-foreground/60 transition-colors hover:text-accent">
              Home
            </Link>
            <Link href="/guides" className="text-sm font-medium text-accent">
              Guides
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        {/* Title */}
        <ScrollReveal>
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-accent">
              Connect With Locals
            </p>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
              <span className="text-balance">Local Guides of Kashi</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-foreground/70">
              Explore the hidden soul of Varanasi with verified local guides who know every secret lane,
              forgotten temple, and whispered legend of this ancient city.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter */}
        <ScrollReveal delay={100}>
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {specializations.map((spec) => (
              <button
                key={spec}
                onClick={() => setFilter(spec)}
                className={`rounded-full border px-4 py-2 text-sm transition-all ${
                  filter === spec
                    ? "border-accent bg-accent/20 text-accent"
                    : "border-border bg-muted/30 text-foreground/60 hover:border-accent/30 hover:text-foreground"
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Guide grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {filtered.map((guide, i) => (
            <ScrollReveal key={guide.id} delay={i * 100}>
              <GuideCard guide={guide} onBook={setSelectedGuide} />
            </ScrollReveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-foreground/50">No guides available for this specialization yet.</p>
          </div>
        )}
      </main>

      {/* Booking modal */}
      {selectedGuide && (
        <BookingModal
          guide={selectedGuide}
          onClose={() => setSelectedGuide(null)}
        />
      )}
    </div>
  );
}
