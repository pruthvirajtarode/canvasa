"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

const FAQS = [
  {
    q: "Can we engage CANVASA for a single pillar, or do we need a full retainer?",
    a: "You can start with a single focused engagement — such as a Vernacular Voice AI pilot, a vertical mobile app launch, a CRO sprint, or a complete rebrand — and expand into other pillars only when it makes business sense.",
  },
  {
    q: "How fast can we launch using your pre-architected vertical blueprints?",
    a: "Because core modules like live rider GPS tracking, verified property search, and WhatsApp UPI checkout are already architected and QA-tested, most blueprint launches go live in 3 to 6 weeks instead of 4+ months from scratch.",
  },
  {
    q: "Which languages do your Vernacular Voice AI and RAG systems support?",
    a: "Our voice and chat agents support English, Hindi, Marathi, and additional Indian regional languages with code-switching, low-latency streaming, CRM/ERP integration, and human handoff guardrails.",
  },
  {
    q: "How do you measure performance marketing and growth ROI?",
    a: "Every campaign is backed by first-party server-side tracking (Meta CAPI, Google Enhanced Conversions, GA4 server-side GTM) connected to live dashboards tracking blended MER, CAC, ROAS, and conversion lift.",
  },
  {
    q: "Do we own 100% of the code, brand assets, and ad accounts?",
    a: "Yes. Upon completion and settlement under your statement of work, you retain full ownership of your custom repositories, design files, brand books, and advertising accounts.",
  },
  {
    q: "How do we get started with a structured quote?",
    a: "Use our Request a Quote page to select your service pillars, target timeline, and budget range. Our solutions team responds within 24 business hours with a clear scope and discovery call link.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-surface/90 backdrop-blur-md overflow-hidden">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="transition-colors">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 sm:px-8 sm:py-6 text-left hover:bg-surface-raised/50 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3.5">
                <span className="font-mono text-xs text-brand-blue pt-1 shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-display text-base sm:text-lg font-semibold text-ink">
                  {item.q}
                </span>
              </div>
              <span
                className={`w-8 h-8 rounded-full border border-line flex items-center justify-center shrink-0 transition-colors ${
                  isOpen
                    ? "bg-ink text-page border-ink"
                    : "bg-surface-raised text-muted"
                }`}
              >
                {isOpen ? (
                  <Minus className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Plus className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen ? (
              <div className="px-6 pb-6 sm:px-8 sm:pb-6 pl-14 sm:pl-16">
                <p className="text-sm sm:text-base text-muted leading-relaxed max-w-3xl">
                  {item.a}
                </p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
