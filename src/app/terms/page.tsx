import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE.legalName}.`,
};

export default function TermsPage() {
  return (
    <PublicShell showAmbient={false}>
      <section className="py-[var(--section-y)] bg-page">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 border-b border-line pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-link">
              Legal
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Terms of Use
            </h1>
            <p className="text-sm text-muted">
              {SITE.legalName} · Effective 2026
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-muted leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-ink">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using {SITE.website}, you agree to these Terms
                of Use. All digital services, custom engineering, AI
                automations, and marketing retainers delivered by {SITE.name} are
                governed by separate written statements of work (SOW) or master
                service agreements.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-ink">
                2. Intellectual Property
              </h2>
              <p>
                All brand marks, logos, copy, design systems, and pre-architected
                blueprint descriptions displayed on this website are the
                property of {SITE.legalName} unless otherwise noted. You may not
                reproduce or redistribute site materials without prior written
                permission.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-ink">
                3. Quotes &amp; Proposals
              </h2>
              <p>
                Submitting a quote request or inquiry through this website does
                not create a binding contract. Project timelines, deliverables,
                and pricing become effective only upon mutual execution of a
                written agreement.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-ink">
                4. Governing Law &amp; Contact
              </h2>
              <p>
                These terms are governed by the laws of India. Questions may be
                directed to{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-link hover:underline"
                >
                  {SITE.email}
                </a>{" "}
                or {SITE.address}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
