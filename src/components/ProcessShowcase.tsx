"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

const STEPS = [
  {
    index: "01",
    phase: "Discover & Audit",
    duration: "Week 1",
    accent: "border-brand-blue text-brand-blue",
    dot: "bg-brand-blue",
    summary:
      "We dissect your business model, brand positioning, customer journey, and technical bottlenecks before writing a line of code or launching an ad.",
    deliverables: [
      "Technical & growth diagnostic audit",
      "Unified KPI & milestone blueprint",
      "Fixed scope, timeline & resource map",
    ],
  },
  {
    index: "02",
    phase: "Architect & Design",
    duration: "Weeks 2–3",
    accent: "border-brand-magenta text-magenta-text",
    dot: "bg-brand-magenta",
    summary:
      "Our designers and solution architects craft clickable Figma prototypes, brand systems, AI agent flows, and data schemas built for scale.",
    deliverables: [
      "Interactive UI/UX & design system",
      "AI pipeline & cloud architecture",
      "Full-funnel creative & messaging kit",
    ],
  },
  {
    index: "03",
    phase: "Engineer & Validate",
    duration: "Weeks 3–6",
    accent: "border-brand-yellow text-brand-yellow",
    dot: "bg-brand-yellow",
    summary:
      "Weekly transparent sprints shipping full-stack products, vernacular voice agents, server-side tracking, and automated Playwright QA checks.",
    deliverables: [
      "Production web, mobile & AI builds",
      "Automated QA, security & CWV pass",
      "Server-side analytics & CRM sync",
    ],
  },
  {
    index: "04",
    phase: "Launch & Compound",
    duration: "Ongoing",
    accent: "border-brand-blue text-brand-blue",
    dot: "bg-brand-blue",
    summary:
      "Post-launch isn't the finish line. We run CRO experiments, paid media & Q-Commerce scaling, GEO/SEO content engines, and managed LLMOps.",
    deliverables: [
      "Live MER, ROAS & latency dashboards",
      "Continuous A/B testing & iteration",
      "Dedicated growth & engineering pod",
    ],
  },
];

export function ProcessShowcase() {
  const [selected, setSelected] = useState(0);
  const current = STEPS[selected];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-5 flex flex-col gap-2.5">
        {STEPS.map((step, idx) => {
          const active = idx === selected;
          return (
            <button
              key={step.index}
              type="button"
              onClick={() => setSelected(idx)}
              className={
                active
                  ? "w-full text-left rounded-2xl border border-brand-blue/60 bg-surface p-4 sm:p-5 shadow-md transition-all cursor-pointer"
                  : "w-full text-left rounded-2xl border border-line bg-surface/60 hover:bg-surface p-4 sm:p-5 transition-all cursor-pointer"
              }
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-mono text-xs font-bold border ${
                      active
                        ? "bg-ink text-page border-ink"
                        : "bg-surface-raised text-muted border-line"
                    }`}
                  >
                    {step.index}
                  </span>
                  <span className="font-display text-base font-bold text-ink">
                    {step.phase}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted">
                  {step.duration}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <div className="h-full rounded-3xl border border-line bg-surface p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-link">
                <span className={`w-2 h-2 rounded-full ${current.dot}`} />
                Stage {current.index} · {current.duration}
              </span>
              <span className="font-mono text-[11px] text-muted">
                CANVASA DELIVERY OS
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {current.phase}
            </h3>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              {current.summary}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-line">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Key Deliverables
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {current.deliverables.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-line bg-surface-raised/70 p-3.5 text-xs font-medium text-ink flex items-start gap-2"
                >
                  <Check className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
