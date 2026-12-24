import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PublicShell } from "@/components/PublicShell";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Project Quote",
  description:
    "Share your service category, timeline, and budget range to receive a structured project quote from CANVASA.",
};

export default function QuotePage() {
  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        <section className="py-[var(--hero-y)] bg-page border-b border-line">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 hero-enter">
              <span className="inline-flex items-center font-mono font-medium rounded-full border tracking-wider uppercase bg-tint-blue text-link border-brand-blue/25 text-[11px] px-3 py-1">
                01 / Project Scoping
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-ink leading-[1.06] hero-enter hero-delay-1">
              Request a{" "}
              <span className="text-brand-gradient">Project Quote</span>
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed hero-enter hero-delay-2">
              Share your service category, timeline, and budget range. Our team
              will review your brief and follow up with a structured proposal.
            </p>
          </div>
        </section>

        <section className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-line bg-surface p-8 text-sm text-muted">
                  Loading quote form...
                </div>
              }
            >
              <QuoteForm />
            </Suspense>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
