"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { INTERNSHIP_TRACKS } from "@/data/site";
import { useToast } from "@/components/ToastProvider";

export function InternshipForm() {
  const { notify } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    track: INTERNSHIP_TRACKS[0].title,
    college: "",
    portfolioUrl: "",
    availability: "Full-time (3 months)",
    note: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    notify({
      title: "Internship application received",
      description: `Thank you, ${form.fullName}. Our cohort coordinators will review your ${form.track} application shortly.`,
    });
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-tint-blue text-brand-blue flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-ink">Application Submitted</h3>
        <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
          We received your application for the{" "}
          <span className="font-semibold text-ink">{form.track}</span> track.
          Our team will reach out to{" "}
          <span className="font-semibold text-ink">{form.email}</span> with next
          steps.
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
              college: "",
              portfolioUrl: "",
              note: "",
            }));
          }}
          className="btn-motion inline-flex items-center justify-center rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-raised cursor-pointer"
        >
          Submit another application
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
          Apply for the Internship Cohort
        </h3>
        <p className="text-sm text-muted">
          Tell us about your preferred track, background, and links to work you
          are proud of.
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
            placeholder="you@example.com"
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
          <span className="text-xs font-semibold text-ink">
            Department Track *
          </span>
          <select
            value={form.track}
            onChange={(e) => setForm({ ...form, track: e.target.value })}
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
          >
            {INTERNSHIP_TRACKS.map((track) => (
              <option key={track.title} value={track.title}>
                {track.title}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">
            College / Organization
          </span>
          <input
            type="text"
            value={form.college}
            onChange={(e) => setForm({ ...form, college: e.target.value })}
            placeholder="University or current role"
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">
            GitHub / Portfolio / LinkedIn URL
          </span>
          <input
            type="url"
            value={form.portfolioUrl}
            onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
            placeholder="https://..."
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-ink">
          Why do you want to join CANVASA? *
        </span>
        <textarea
          required
          rows={4}
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
          placeholder="Share a brief note about your skills, projects, and what you hope to learn."
          className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
        />
      </label>

      <button
        type="submit"
        className="btn-motion inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-medium text-sm px-5 py-2.5 shadow-xs cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>Submit Application</span>
      </button>
    </form>
  );
}
