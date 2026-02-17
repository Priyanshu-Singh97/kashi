"use client";

import Image from "next/image";
import type { Guide } from "@/lib/types";

interface GuideCardProps {
  guide: Guide;
  onBook: (guide: Guide) => void;
}

export function GuideCard({ guide, onBook }: GuideCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/50 transition-all duration-500 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5">
      {/* Image + badge */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={guide.image}
          alt={`${guide.name}, local guide in Kashi`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        {guide.verified && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-green-600/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            Verified
          </span>
        )}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-serif text-xl font-bold text-foreground">{guide.name}</h3>
          <p className="text-xs text-foreground/60">{guide.experience}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Rating */}
        <div className="mb-3 flex items-center gap-2">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill={i < Math.floor(guide.rating) ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                className={i < Math.floor(guide.rating) ? "text-accent" : "text-muted-foreground/30"}
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            ))}
          </div>
          <span className="text-sm font-semibold text-accent">{guide.rating}</span>
          <span className="text-xs text-muted-foreground">({guide.reviewCount} reviews)</span>
        </div>

        {/* Specializations */}
        <div className="mb-3 flex flex-wrap gap-1.5">
          {guide.specialization.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-xs text-foreground/70"
            >
              {spec}
            </span>
          ))}
        </div>

        {/* Languages */}
        <p className="mb-3 text-xs text-muted-foreground">
          <span className="font-medium text-foreground/70">Languages:</span>{" "}
          {guide.languages.join(", ")}
        </p>

        {/* Bio */}
        <p className="mb-4 flex-1 text-sm leading-relaxed text-foreground/60 line-clamp-3">
          {guide.bio}
        </p>

        {/* Price + Book */}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <div>
            <span className="text-lg font-bold text-accent">
              {"₹"}{guide.pricePerHour}
            </span>
            <span className="text-xs text-muted-foreground">/hour</span>
          </div>
          <button
            onClick={() => onBook(guide)}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/80"
          >
            Book Guide
          </button>
        </div>
      </div>
    </div>
  );
}
