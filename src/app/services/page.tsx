import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Code2,
  Cpu,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { AccentBar } from "@/components/AccentBar";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SERVICE_PILLARS } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore CANVASA's four core practice areas: AI Automations, Web & App Development, Performance & Growth Marketing, and Branding & Digital Marketing.",
};

function PillarIcon({ icon }: { icon: "cpu" | "code" | "trending" | "sparkles" }) {
  switch (icon) {
    case "cpu":
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
    case "code":
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    case "trending":
      return <TrendingUp className="w-5 h-5" aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
  }
}

export default function ServicesPage() {
  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        {/* Header */}
        <section className="py-[var(--hero-y)] bg-page border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 hero-enter">
                <span className="inline-flex items-center font-medium rounded-full border tracking-wide bg-tint-blue text-link border-brand-blue/25 text-xs px-2.5 py-1">
                  Full Service Catalog · 27 Practice Areas
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-brand-yellow" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.12] hero-enter hero-delay-1">
                Four integrated pillars for{" "}
                <span className="text-brand-blue">modern growth</span>.
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed hero-enter hero-delay-2">
                Engage CANVASA for a single specialized practice or combine AI
                Automations, Web &amp; App Engineering, Performance Marketing,
                and Branding into a unified roadmap.
              </p>
            </div>

            {/* Jump Pills */}
            <nav
              aria-label="Jump to service pillar"
              className="flex flex-wrap gap-2.5 pt-2 hero-enter hero-delay-3"
            >
              {SERVICE_PILLARS.map((pillar) => (
                <a
                  key={pillar.id}
                  href={`#${pillar.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs sm:text-sm font-semibold text-ink hover:border-brand-blue/50 hover:text-link transition-colors shadow-2xs"
                >
                  <span className="w-2 h-2 rounded-full bg-brand-blue" />
                  <span>{pillar.title}</span>
                  <span className="text-xs text-muted font-medium">
                    ({pillar.areaCount})
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Pillar Sections */}
        {SERVICE_PILLARS.map((pillar, index) => (
          <section
            key={pillar.id}
            id={pillar.id}
            className={`scroll-mt-20 py-[var(--section-y)] border-b border-line ${
              index % 2 === 0
                ? "bg-surface-raised/60 dark:bg-surface"
                : "bg-page"
            }`}
            aria-labelledby={`${pillar.id}-heading`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                data-reveal=""
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-[var(--header-gap)]"
              >
                <div className="space-y-3 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                      <PillarIcon icon={pillar.icon} />
                    </div>
                    <span className="inline-flex items-center font-medium rounded-full border bg-surface text-muted border-line text-xs px-2.5 py-0.5">
                      {pillar.areaCount}
                    </span>
                  </div>
                  <h2
                    id={`${pillar.id}-heading`}
                    className="text-3xl font-bold tracking-tight text-ink"
                  >
                    {pillar.title}
                  </h2>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <Link
                  href={`/quote?service=${pillar.id}`}
                  className="btn-motion shrink-0 inline-flex items-center justify-center font-medium rounded-lg bg-brand-blue text-white hover:bg-brand-blue-hover text-sm px-4 py-2.5 gap-2 shadow-xs"
                >
                  <span>Quote for {pillar.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--grid-gap)]">
                {pillar.subAreas.map((area) => (
                  <div
                    key={area.title}
                    data-reveal=""
                    data-card-accent={pillar.accent}
                    className="relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6 card-hoverable"
                  >
                    <AccentBar accent={pillar.accent} />
                    <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {area.description}
                    </p>
                    <ul className="mt-auto pt-4 space-y-1.5 text-xs text-ink/85">
                      {area.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-brand-blue shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

        <FinalCtaSection
          heading="Need a custom scope across multiple pillars?"
          description="Tell us your goals, timeline, and budget range — we will prepare a structured, transparent proposal."
        />
      </div>
    </PublicShell>
  );
}
