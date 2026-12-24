import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Capabilities Portfolio",
  description:
    "Pre-architected vertical mobile app templates, web portals, WhatsApp mini-apps, ONDC commerce, and AI solution blueprints by CANVASA.",
};

export default function PortfolioPage() {
  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        <section className="py-[var(--hero-y)] bg-page border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 hero-enter">
              <span className="inline-flex items-center font-mono font-medium rounded-full border tracking-wider uppercase bg-tint-blue text-link border-brand-blue/25 text-[11px] px-3 py-1">
                01 / Capabilities Portfolio
              </span>
              <span className="inline-flex items-center font-mono font-medium rounded-full border tracking-wide bg-surface-raised text-ink/85 border-line text-[11px] px-3 py-1">
                8 Launch-Ready Blueprints
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-ink leading-[1.06] max-w-3xl hero-enter hero-delay-1">
              Pre-architected vertical templates &amp;{" "}
              <span className="text-brand-gradient">solution blueprints</span>
            </h1>
            <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed hero-enter hero-delay-2">
              Launch faster with proven mobile app templates, vertical web
              portals, conversational commerce, and private AI blueprints
              tailored to your brand and operations.
            </p>
          </div>
        </section>

        <section className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PortfolioGallery />
          </div>
        </section>

        <FinalCtaSection
          heading="Want to customize a blueprint for your business?"
          description="Pick any template or describe your custom product — our engineering team will map out timeline, integrations, and pricing."
        />
      </div>
    </PublicShell>
  );
}
