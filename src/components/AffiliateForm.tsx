"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useToast } from "@/components/ToastProvider";

export function AffiliateForm() {
  const { notify } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    profileType: "Consultant / Advisor",
    network: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    notify({
      title: "Affiliate partner request received",
      description: `Thank you, ${form.fullName}. Our partnerships team will contact you for onboarding.`,
    });
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-tint-pink text-magenta-text flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-ink">
          Partner Application Received
        </h3>
        <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
          Our partnerships desk will reach out to{" "}
          <span className="font-semibold text-ink">{form.email}</span> with your
          onboarding kit and referral structure.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm((prev) => ({
              ...prev,
              fullName: "",
              email: "",
              phone: "",
              network: "",
              notes: "",
            }));
          }}
          className="btn-motion inline-flex items-center justify-center rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-raised cursor-pointer"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-5 shadow-xs"
    >
      <div className="space-y-1">
        <h3 className="text-xl font-bold text-ink">
          Join the Affiliate Partner Program
        </h3>
        <p className="text-sm text-muted">
          Tell us about your network or client base and we will onboard you as a
          CANVASA partner.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            Email Address *
          </span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="partner@company.com"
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

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">Partner Type *</span>
          <select
            value={form.profileType}
            onChange={(e) => setForm({ ...form, profileType: e.target.value })}
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
          >
            <option>Consultant / Advisor</option>
            <option>Agency / Studio</option>
            <option>Creator / Community Lead</option>
            <option>Business Network / Freelancer</option>
          </select>
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-ink">
          LinkedIn / Website / Community Link
        </span>
        <input
          type="url"
          value={form.network}
          onChange={(e) => setForm({ ...form, network: e.target.value })}
          placeholder="https://..."
          className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-ink">
          Who do you typically work with? *
        </span>
        <textarea
          required
          rows={4}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Tell us about the founders, SMEs, or enterprise teams in your network."
          className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
        />
      </label>

      <button
        type="submit"
        className="btn-motion inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-medium text-sm px-5 py-2.5 shadow-xs cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>Apply to Partner</span>
      </button>
    </form>
  );
}
