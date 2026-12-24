import type { Metadata } from "next";
import { Check, Handshake } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { AccentBar } from "@/components/AccentBar";
import { AffiliateForm } from "@/components/AffiliateForm";

export const metadata: Metadata = {
  title: "Affiliate Partner Program",
  description:
    "Connect founders, agencies, and businesses looking for AI, engineering, growth marketing, or branding support with CANVASA through a referral partnership.",
};

const PARTNER_HIGHLIGHTS = [
  {
    title: "1. Introduce Qualified Leads",
    description:
      "Connect founders, SMEs, or brands seeking AI automations, software engineering, performance marketing, or branding.",
    accent: "blue" as const,
  },
  {
    title: "2. Dedicated Scoping & Delivery",
    description:
      "CANVASA handles discovery, technical scoping, proposals, and end-to-end delivery with complete transparency.",
    accent: "magenta" as const,
  },
  {
    title: "3. Recurring Partner Rewards",
    description:
      "Earn structured referral payouts on every closed engagement with dedicated partner onboarding and status updates.",
    accent: "yellow" as const,
  },
];

export default function AffiliatePage() {
  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        <section className="py-[var(--hero-y)] bg-page border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 hero-enter">
                <span className="inline-flex items-center gap-1.5 font-medium rounded-full border tracking-wide bg-tint-pink text-pink-text border-brand-magenta/25 text-xs px-2.5 py-1">
                  <Handshake className="w-3.5 h-3.5" aria-hidden="true" />
                  Referral Partnerships
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-brand-yellow" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.12] hero-enter hero-delay-1">
                Affiliate Partner{" "}
                <span className="text-brand-blue">Program</span>
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed hero-enter hero-delay-2">
                Connect founders, agencies, and businesses looking for AI,
                engineering, growth marketing, or branding support with CANVASA
                through a structured referral partnership.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-ink/90 hero-enter hero-delay-3">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-magenta-text shrink-0" />
                  <span>Dedicated partnership onboarding and support</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-magenta-text shrink-0" />
                  <span>Open to consultants, creators, and industry networks</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl space-y-2 mb-[var(--header-gap)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-link">
                How It Works
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-ink">
                Simple, transparent referral collaboration
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--grid-gap)]">
              {PARTNER_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  data-reveal=""
                  data-card-accent={item.accent}
                  className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 card-hoverable"
                >
                  <AccentBar accent={item.accent} />
                  <h3 className="text-base sm:text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-[var(--section-y)] bg-page">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <AffiliateForm />
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
