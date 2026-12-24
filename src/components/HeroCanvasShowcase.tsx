"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Radio,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type TabId = "ai" | "engineering" | "growth" | "brand";

const TABS: Array<{
  id: TabId;
  label: string;
  index: string;
  accent: string;
  icon: typeof Cpu;
  title: string;
  subtitle: string;
  metrics: Array<{ label: string; value: string }>;
  stack: string[];
  href: string;
}> = [
  {
    id: "ai",
    label: "AI Systems",
    index: "01",
    accent: "text-brand-blue",
    icon: Cpu,
    title: "Vernacular Voice AI & Enterprise RAG",
    subtitle:
      "Multilingual voice agents, private knowledge copilots, and autonomous ERP workflows running with managed LLMOps.",
    metrics: [
      { label: "Voice Latency", value: "< 450ms" },
      { label: "Languages", value: "HI · MR · EN" },
      { label: "Practice Areas", value: "5 Areas" },
    ],
    stack: ["Voice AI", "Multi-Agent", "Private RAG", "ERP Sync", "LLMOps"],
    href: "/services#ai-automations",
  },
  {
    id: "engineering",
    label: "Engineering",
    index: "02",
    accent: "text-magenta-text",
    icon: Code2,
    title: "Full-Stack SaaS, Vertical Apps & ONDC",
    subtitle:
      "Production mobile apps, multi-tenant web platforms, WhatsApp mini-apps with UPI checkout, QA automation, and DevOps.",
    metrics: [
      { label: "Architecture", value: "Web + Mobile" },
      { label: "Commerce", value: "WA + ONDC" },
      { label: "Practice Areas", value: "7 Areas" },
    ],
    stack: ["Next.js", "Flutter", "WhatsApp API", "ONDC Node", "Playwright QA"],
    href: "/services#web-app-development",
  },
  {
    id: "growth",
    label: "Growth",
    index: "03",
    accent: "text-brand-yellow",
    icon: TrendingUp,
    title: "Paid Media, Q-Commerce & Server-Side CRO",
    subtitle:
      "Disciplined acquisition across Meta, Google, Blinkit, and Zepto backed by CAPI attribution and landing-page experiments.",
    metrics: [
      { label: "Attribution", value: "Server-Side" },
      { label: "Channels", value: "PPC + Q-Com" },
      { label: "Practice Areas", value: "7 Areas" },
    ],
    stack: ["Paid Media", "Q-Commerce", "CRO & A/B", "Meta CAPI", "ASO"],
    href: "/services#performance-growth-marketing",
  },
  {
    id: "brand",
    label: "Brand Studio",
    index: "04",
    accent: "text-brand-blue",
    icon: Sparkles,
    title: "Identity Systems, GEO/SEO & Studio Video",
    subtitle:
      "Distinctive visual and sonic branding, 3D packaging, Generative Engine Optimization, AI avatars, and UGC creator campaigns.",
    metrics: [
      { label: "Search", value: "SEO + GEO" },
      { label: "Production", value: "3D + Video" },
      { label: "Practice Areas", value: "8 Areas" },
    ],
    stack: ["Brand System", "Sonic ID", "GEO / pSEO", "3D Pack", "UGC & ORM"],
    href: "/services#branding-digital-marketing",
  },
];

export function HeroCanvasShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("ai");
  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div className="relative">
      {/* Subtle outer glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2rem] opacity-35 blur-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,163,238,0.28) 0%, rgba(225,20,77,0.22) 55%, rgba(255,194,34,0.2) 100%)",
        }}
      />

      <div className="relative rounded-3xl border border-line bg-surface/82 backdrop-blur-2xl p-5 sm:p-6 shadow-2xl overflow-hidden">
        {/* Corner brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-brand-blue rounded-tl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-brand-magenta rounded-tr"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-brand-yellow rounded-bl"
        />

        {/* Console Header */}
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-line">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-magenta" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-blue" />
            <span className="ml-1.5 font-mono text-[11px] text-muted">
              canvasa.studio / interactive
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tint-blue px-2.5 py-0.5 font-mono text-[10px] font-semibold text-link">
            <Radio className="w-3 h-3 animate-pulse" aria-hidden="true" />
            LIVE SYSTEM
          </span>
        </div>

        {/* Interactive Pillar Switcher */}
        <div
          role="tablist"
          aria-label="Preview CANVASA practice pillars"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 my-4 p-1 rounded-2xl bg-surface-raised border border-line"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={
                  active
                    ? "flex items-center justify-center gap-1.5 rounded-xl bg-ink text-page px-2.5 py-2 text-xs font-semibold shadow-xs transition-all cursor-pointer"
                    : "flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-muted hover:text-ink transition-colors cursor-pointer"
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Visual Stage */}
        <div className="rounded-2xl border border-line bg-page/90 p-5 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <p className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${current.accent}`}>
                {current.index} / {current.label}
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug">
                {current.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {current.subtitle}
              </p>
            </div>
          </div>

          {/* Interactive Pillar-Specific Micro-Visual */}
          {activeTab === "ai" ? (
            <div className="rounded-xl border border-line bg-surface p-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1 h-9">
                {[36, 72, 95, 55, 88, 42, 78, 100, 60, 84, 46, 70].map(
                  (height, idx) => (
                    <span
                      key={idx}
                      className="wave-bar w-1.5 rounded-full bg-brand-blue"
                      style={{
                        height: `${height}%`,
                        animationDelay: `${idx * 90}ms`,
                      }}
                    />
                  )
                )}
              </div>
              <div className="text-right font-mono text-[11px] leading-tight">
                <p className="text-ink font-semibold">Voice Agent Active</p>
                <p className="text-muted">RAG + CRM Synced</p>
              </div>
            </div>
          ) : null}

          {activeTab === "engineering" ? (
            <div className="rounded-xl border border-line bg-surface p-3.5 grid grid-cols-3 gap-2 font-mono text-[11px]">
              <div className="rounded-lg bg-surface-raised p-2.5 border border-line">
                <p className="text-muted text-[10px]">FRONTEND</p>
                <p className="text-ink font-semibold mt-0.5">Next.js + App</p>
              </div>
              <div className="rounded-lg bg-surface-raised p-2.5 border border-line">
                <p className="text-muted text-[10px]">COMMERCE</p>
                <p className="text-ink font-semibold mt-0.5">WA + ONDC</p>
              </div>
              <div className="rounded-lg bg-tint-pink p-2.5 border border-brand-magenta/25">
                <p className="text-magenta-text text-[10px]">QA STATUS</p>
                <p className="text-ink font-semibold mt-0.5">100% Pass</p>
              </div>
            </div>
          ) : null}

          {activeTab === "growth" ? (
            <div className="rounded-xl border border-line bg-surface p-3.5 flex items-end justify-between gap-3">
              <div className="flex items-end gap-1.5 h-10 flex-1">
                {[30, 42, 38, 56, 64, 72, 85, 96].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm transition-all"
                    style={{
                      height: `${h}%`,
                      background:
                        i >= 6
                          ? "var(--color-brand-yellow)"
                          : "var(--color-brand-blue)",
                      opacity: 0.4 + i * 0.08,
                    }}
                  />
                ))}
              </div>
              <div className="text-right font-mono text-[11px] shrink-0">
                <p className="text-ink font-semibold">CAPI + CRO Live</p>
                <p className="text-brand-yellow font-semibold">Full-Funnel ROI</p>
              </div>
            </div>
          ) : null}

          {activeTab === "brand" ? (
            <div className="rounded-xl border border-line bg-surface p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#008FD0] shadow-xs" />
                <span className="w-7 h-7 rounded-lg bg-[#E1144D] shadow-xs" />
                <span className="w-7 h-7 rounded-lg bg-[#FFC222] shadow-xs" />
                <span className="w-7 h-7 rounded-lg bg-ink border border-line shadow-xs" />
              </div>
              <div className="text-right font-mono text-[11px]">
                <p className="text-ink font-semibold">CMYK Brand System</p>
                <p className="text-muted">Identity · GEO · UGC</p>
              </div>
            </div>
          ) : null}

          {/* Metrics Strip */}
          <div className="grid grid-cols-3 gap-2">
            {current.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-line bg-surface px-3 py-2.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {m.label}
                </p>
                <p className="font-display text-sm font-bold text-ink mt-0.5">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          {/* Stack Pills + Link */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {current.stack.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-raised px-2.5 py-0.5 text-[11px] font-medium text-ink/90"
                >
                  <CheckCircle2 className="w-3 h-3 text-brand-blue" />
                  {item}
                </span>
              ))}
            </div>
            <Link
              href={current.href}
              className="inline-flex items-center gap-1 text-xs font-semibold text-link hover:underline ml-auto"
            >
              <span>Inspect</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
