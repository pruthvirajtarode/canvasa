"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AccentBar } from "@/components/AccentBar";
import { PORTFOLIO_BLUEPRINTS, type PortfolioBlueprint } from "@/data/site";

const CATEGORIES: Array<"All" | PortfolioBlueprint["category"]> = [
  "All",
  "Mobile App Template",
  "Vertical Web Portal",
  "Commerce & AI Solution",
];

export function PortfolioGallery() {
  const [selected, setSelected] = useState<
    "All" | PortfolioBlueprint["category"]
  >("All");

  const items =
    selected === "All"
      ? PORTFOLIO_BLUEPRINTS
      : PORTFOLIO_BLUEPRINTS.filter((item) => item.category === selected);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter templates by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={
                active
                  ? "px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-brand-blue text-white shadow-xs transition-colors cursor-pointer"
                  : "px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-line bg-surface text-muted hover:text-ink hover:bg-surface-raised transition-colors cursor-pointer"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid items-stretch gap-[var(--grid-gap)] grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            data-card-accent={item.accent}
            className="studio-card group h-full relative overflow-hidden flex flex-col rounded-3xl text-ink"
          >
            <AccentBar accent={item.accent} />
            {item.image ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-[#080B14]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            ) : null}

            <div className="p-6 flex flex-col flex-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5">
                {item.subtitle}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug tracking-tight">
                {item.title}
              </h2>
              <div className="mt-2.5 text-sm text-muted leading-relaxed">
                {item.badges && item.badges.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {item.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center font-mono font-semibold rounded-full border bg-tint-blue text-link border-brand-blue/25 text-[11px] px-2.5 py-0.5"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                ) : null}
                <p>{item.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3.5">
                  {item.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center font-medium rounded-full border bg-surface-raised text-ink/90 border-line text-[11px] px-2.5 py-0.5"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-auto pt-5">
                <Link
                  href={`/quote?template=${encodeURIComponent(item.title)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-link hover:underline"
                >
                  <span>Adapt this blueprint</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
