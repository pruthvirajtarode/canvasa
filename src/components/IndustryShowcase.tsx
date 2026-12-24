"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Check,
  Cpu,
  HeartPulse,
  ShoppingBag,
  Utensils,
} from "lucide-react";

const INDUSTRIES = [
  {
    id: "d2c",
    label: "D2C & Retail",
    icon: ShoppingBag,
    headline: "Full-funnel brand, commerce & Q-Commerce growth",
    summary:
      "Launch fast storefronts, WhatsApp UPI checkout, and profitable Blinkit, Zepto, Meta, and Google acquisition engines.",
    outcomes: [
      "WhatsApp catalog & instant UPI checkout",
      "Q-Commerce & marketplace ad scaling",
      "3D packaging, UGC ads & server-side CAPI",
    ],
    recommendedPillar: "performance-growth-marketing",
  },
  {
    id: "realestate",
    label: "Real Estate",
    icon: Building2,
    headline: "Verified property portals & 24/7 voice lead qualification",
    summary:
      "Combine our Findora discovery blueprint with multilingual Voice AI that qualifies site-visit leads in Hindi, Marathi, and English.",
    outcomes: [
      "Buy / Rent / Commercial / Plots portal",
      "360° virtual tours & verified listings",
      "Vernacular Voice AI lead & site-visit desk",
    ],
    recommendedPillar: "web-app-development",
  },
  {
    id: "food",
    label: "Food & Hospitality",
    icon: Utensils,
    headline: "Direct ordering apps & repeat-order retention loops",
    summary:
      "Own your customer relationship with Foodi / CafeNest mobile apps, live GPS rider tracking, and automated WhatsApp loyalty flows.",
    outcomes: [
      "Branded iOS & Android delivery apps",
      "Live rider GPS & real-time menu control",
      "Zero-commission direct repeat orders",
    ],
    recommendedPillar: "web-app-development",
  },
  {
    id: "saas",
    label: "SaaS & Enterprise",
    icon: Cpu,
    headline: "Private RAG copilots, ERP automation & global web presence",
    summary:
      "Automate finance and operations with private enterprise RAG, multi-agent workflows, custom SaaS platforms, and GEO/editorial SEO.",
    outcomes: [
      "Citation-grounded private RAG copilots",
      "Tally / Zoho / SAP workflow automation",
      "High-converting SaaS web & GEO/pSEO",
    ],
    recommendedPillar: "ai-automations",
  },
  {
    id: "health-ed",
    label: "Healthcare & EdTech",
    icon: HeartPulse,
    headline: "Patient & cohort booking platforms built for trust",
    summary:
      "Streamline clinic scheduling, cohort LMS delivery, automated WhatsApp reminders, and proactive online reputation management.",
    outcomes: [
      "Doctor slot & cohort LMS portals",
      "Automated WhatsApp booking reminders",
      "Local SEO, GBP & ORM trust workflows",
    ],
    recommendedPillar: "branding-digital-marketing",
  },
];

export function IndustryShowcase() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((i) => i.id === activeId) ?? INDUSTRIES[0];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Explore CANVASA solutions by industry"
        className="flex flex-wrap gap-2"
      >
        {INDUSTRIES.map((ind) => {
          const Icon = ind.icon;
          const active = ind.id === activeId;
          return (
            <button
              key={ind.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(ind.id)}
              className={
                active
                  ? "inline-flex items-center gap-2 rounded-full bg-ink text-page px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
                  : "inline-flex items-center gap-2 rounded-full border border-line bg-surface text-muted hover:text-ink hover:bg-surface-raised px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              }
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{ind.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-link">
              TAILORED FOR {current.label}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
              {current.headline}
            </h3>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {current.summary}
            </p>
            <div className="pt-2">
              <Link
                href={`/quote?service=${current.recommendedPillar}`}
                className="btn-motion inline-flex items-center gap-2 rounded-full bg-ink text-page hover:opacity-90 px-5 py-2.5 text-xs sm:text-sm font-semibold"
              >
                <span>Build a {current.label} Roadmap</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Typical Deliverables
            </p>
            <ul className="space-y-2.5">
              {current.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-surface-raised/65 px-4 py-3.5 text-sm font-medium text-ink"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
