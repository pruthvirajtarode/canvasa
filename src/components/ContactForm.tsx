"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useToast } from "@/components/ToastProvider";

export function ContactForm() {
  const { notify } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    notify({
      title: "Message sent to CANVASA",
      description: `Thanks ${form.name}, we will respond to ${form.email} within one business day.`,
    });
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-tint-blue text-brand-blue flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-ink">Message Received</h3>
        <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
          Thank you for reaching out,{" "}
          <span className="font-semibold text-ink">{form.name}</span>. Our team
          will reply to{" "}
          <span className="font-semibold text-ink">{form.email}</span> shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              email: "",
              phone: "",
              subject: "General Inquiry",
              message: "",
            });
          }}
          className="btn-motion inline-flex items-center justify-center rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-raised cursor-pointer"
        >
          Send another message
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
        <h2 className="text-xl font-bold text-ink">Send us a message</h2>
        <p className="text-sm text-muted">
          Have a question about our services, partnerships, or support? Drop us
          a note below.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">Full Name *</span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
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
            placeholder="you@company.com"
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">Phone Number</span>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-ink">Topic *</span>
          <select
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
          >
            <option>General Inquiry</option>
            <option>AI Automations</option>
            <option>Web &amp; App Development</option>
            <option>Performance &amp; Growth Marketing</option>
            <option>Branding &amp; Digital Marketing</option>
            <option>Partnerships &amp; Internships</option>
          </select>
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-ink">Message *</span>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us how we can help..."
          className="w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-brand-blue"
        />
      </label>

      <button
        type="submit"
        className="btn-motion inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-medium text-sm px-5 py-2.5 shadow-xs cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>Send Message</span>
      </button>
    </form>
  );
}
