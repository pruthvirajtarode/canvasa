"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, CheckCircle2, Send } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/site";
import { useToast } from "@/components/ToastProvider";

const TIMELINES = [
  "Immediate (Within 2 weeks)",
  "Short-term (1 – 2 months)",
  "Quarterly (3 – 4 months)",
  "Flexible / Exploring",
];

const BUDGETS = [
  "Under ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹7,50,000",
  "₹7,50,000+",
  "Need guidance on budget",
];

export function QuoteForm() {
  const searchParams = useSearchParams();
  const { notify } = useToast();

  const [selectedPillars, setSelectedPillars] = useState<string[]>([
    "ai-automations",
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    timeline: TIMELINES[1],
    budget: BUDGETS[1],
    brief: "",
  });

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const templateParam = searchParams.get("template");
    if (
      serviceParam &&
      SERVICE_PILLARS.some((pillar) => pillar.id === serviceParam)
    ) {
      setSelectedPillars([serviceParam]);
    }
    if (templateParam) {
      setSelectedPillars(["web-app-development"]);
      setForm((prev) => ({
        ...prev,
        brief: prev.brief
          ? prev.brief
          : `Interested in adapting the "${templateParam}" blueprint for our business.`,
      }));
    }
  }, [searchParams]);

  const togglePillar = (id: string) => {
    setSelectedPillars((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    notify({
      title: "Project quote request submitted",
      description: `Thank you, ${form.fullName}. Our team will prepare a structured scope and reply to ${form.email}.`,
    });
  };

  if (submitted) {
    const pillarNames = SERVICE_PILLARS.filter((p) =>
      selectedPillars.includes(p.id)
    ).map((p) => p.title);

    return (
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10 text-center space-y-5 shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-tint-blue text-brand-blue flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-ink">
            Quote Request Received
          </h2>
          <p className="text-sm text-muted max-w-lg mx-auto leading-relaxed">
            Thank you,{" "}
            <span className="font-semibold text-ink">{form.fullName}</span>. We
            have logged your request for{" "}
            <span className="font-semibold text-ink">
              {pillarNames.join(", ")}
            </span>{" "}
            ({form.timeline} · {form.budget}) and will respond to{" "}
            <span className="font-semibold text-ink">{form.email}</span> within
            24 business hours.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm((prev) => ({ ...prev, brief: "" }));
          }}
          className="btn-motion inline-flex items-center justify-center rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-raised cursor-pointer"
        >
          Submit another quote request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-6 shadow-xs"
    >
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-link">
          Step 1 · Service Pillars
        </span>
        <p className="text-sm text-muted">
          Select one or more practice areas you need help with:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {SERVICE_PILLARS.map((pillar) => {
            const active = selectedPillars.includes(pillar.id);
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => togglePillar(pillar.id)}
                aria-pressed={active}
                className={
                  active
                    ? "flex items-center justify-between gap-3 rounded-xl border border-brand-blue bg-tint-blue px-4 py-3 text-left transition-colors cursor-pointer"
                    : "flex items-center justify-between gap-3 rounded-xl border border-line bg-page px-4 py-3 text-left hover:bg-surface-raised transition-colors cursor-pointer"
                }
              >
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {pillar.title}
                  </p>
                  <p className="text-xs text-muted">{pillar.areaCount}</p>
                </div>
                <span
                  className={
                    active
                      ? "w-5 h-5 rounded-full bg-brand-blue text-white flex items-center justify-center shrink-0"
                      : "w-5 h-5 rounded-full border border-line bg-surface shrink-0"
                  }
                >
                  {active ? <Check className="w-3 h-3" /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-line">
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">
            Target Timeline *
          </span>
          <select
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
          >
            {TIMELINES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">
            Estimated Budget Range *
          </span>
          <select
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
          >
            {BUDGETS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-line">
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">Full Name *</span>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">
            Company / Brand Name
          </span>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Organization name"
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">Work Email *</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">Phone Number *</span>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-ink">
          Project Goals &amp; Brief *
        </span>
        <textarea
          required
          rows={5}
          value={form.brief}
          onChange={(e) => setForm({ ...form, brief: e.target.value })}
          placeholder="Describe what you want to build, automate, or scale — include any links, references, or key milestones."
          className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
        />
      </label>

      <button
        type="submit"
        className="btn-motion inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm px-6 py-3 shadow-xs cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>Request Structured Quote</span>
      </button>
    </form>
  );
}
