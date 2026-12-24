import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  GraduationCap,
  Handshake,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { HeroCanvasShowcase } from "@/components/HeroCanvasShowcase";
import { ProcessShowcase } from "@/components/ProcessShowcase";
import { IndustryShowcase } from "@/components/IndustryShowcase";
import { SpotlightCard } from "@/components/SpotlightCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import {
  INTERNSHIP_TRACKS,
  MARQUEE_SERVICES,
  PORTFOLIO_BLUEPRINTS,
  SERVICE_PILLARS,
  SITE,
  TECH_ECOSYSTEM,
} from "@/data/site";

const STUDIO_STATS = [
  { value: "04", label: "Integrated Practice Pillars" },
  { value: "27+", label: "Specialized Service Areas" },
  { value: "8+", label: "Launch-Ready Blueprints" },
  { value: "100%", label: "Client IP & Code Ownership" },
];

const AGENCY_STANDARDS = [
  {
    icon: Layers,
    eyebrow: "UNIFIED PODS",
    title: "No fragmented agency handoffs",
    description:
      "AI engineers, product designers, QA specialists, and performance buyers operate in one synchronized pod around your KPIs.",
    accent: "blue" as const,
  },
  {
    icon: ShieldCheck,
    eyebrow: "ENTERPRISE GRADE",
    title: "Security, QA & full IP ownership",
    description:
      "Automated Playwright testing, server-side attribution, cloud DevOps, and 100% ownership of your repositories, brand books, and ad accounts.",
    accent: "magenta" as const,
  },
  {
    icon: TrendingUp,
    eyebrow: "MEASURABLE IMPACT",
    title: "Built for revenue, not vanity",
    description:
      "Every sprint ties directly to business outcomes — lower support latency, faster checkout conversion, and transparent blended ROAS.",
    accent: "yellow" as const,
  },
];

export default function HomePage() {
  const featuredBlueprints = PORTFOLIO_BLUEPRINTS.filter((item) => item.featured);

  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        {/* 1. EDITORIAL LUXURY HERO WITH LIGHT-GALLERY & OBSIDIAN 3D SCULPTURES */}
        <section
          className="relative py-[var(--hero-y)] border-b border-line overflow-hidden"
          aria-labelledby="hero-heading"
        >
          {/* Adaptive 3D Studio Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-white dark:bg-page"
          >
            {/* Light mode crystal-clear 3D glass ribbon & prism artwork */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-gallery-light.jpg"
              alt=""
              className="block dark:hidden h-full w-full object-cover object-right opacity-100"
            />
            {/* Dark mode obsidian glass sculpture */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-canvas-art.jpg"
              alt=""
              className="hidden dark:block h-full w-full object-cover object-center opacity-75"
            />
            <div className="hidden dark:block absolute inset-0 bg-gradient-to-r from-page/85 via-page/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-page to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-7">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/90 backdrop-blur-md px-4 py-1.5 shadow-2xs hero-enter">
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-magenta" />
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                  </span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
                    {SITE.tagline}
                  </span>
                </div>

                <h1
                  id="hero-heading"
                  className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold tracking-[-0.035em] text-ink leading-[1.03] hero-enter hero-delay-1"
                >
                  We craft{" "}
                  <span className="font-editorial text-[1.12em] font-normal text-brand-blue">
                    unforgettable
                  </span>{" "}
                  brands, AI systems &amp; digital products.
                </h1>

                <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed hero-enter hero-delay-2">
                  CANVASA is a full-service brand and digital agency uniting
                  Vernacular Voice AI, full-stack engineering, performance
                  marketing, and timeless design under one roof.
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5 pt-1 hero-enter hero-delay-3">
                  <Link
                    href="/quote"
                    className="btn-motion inline-flex items-center justify-center font-semibold rounded-full bg-ink text-page hover:opacity-90 text-sm sm:text-base px-7 py-3.5 gap-2 shadow-md w-full sm:w-auto"
                  >
                    <span>Start Your Project</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="btn-motion inline-flex items-center justify-center font-semibold rounded-full border border-line bg-surface/90 backdrop-blur-md text-ink hover:bg-surface-raised text-sm sm:text-base px-7 py-3.5 gap-2 w-full sm:w-auto"
                  >
                    <span>Explore Blueprints</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 hero-enter hero-delay-2">
                <HeroCanvasShowcase />
              </div>
            </div>

            {/* Editorial Metrics Strip */}
            <div
              data-reveal=""
              className="mt-14 pt-8 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {STUDIO_STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ECOSYSTEM & TECHNOLOGY AUTHORITY BAR */}
        <section
          aria-label="Technology and growth ecosystem"
          className="border-b border-line bg-surface py-5"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted shrink-0">
              ENGINEERED WITH MODERN STACKS
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2">
              {TECH_ECOSYSTEM.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-page px-3.5 py-1 font-mono text-[11px] font-medium text-ink/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ASYMMETRIC SPOTLIGHT BENTO GRID (FOUR PRACTICE PILLARS) */}
        <section
          className="py-[var(--section-y)] border-b border-line"
          aria-labelledby="services-overview-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-reveal=""
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[var(--header-gap)]"
            >
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-link">
                  01 / PRACTICE PILLARS
                </p>
                <h2
                  id="services-overview-heading"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.06]"
                >
                  Four specialized studios.{" "}
                  <span className="font-editorial text-[1.1em] font-normal text-brand-blue">
                    One unified partner.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  Engage CANVASA for a single focused practice or combine AI
                  automation, software engineering, performance media, and brand
                  craft under one roadmap.
                </p>
              </div>
              <Link
                href="/services"
                className="btn-motion shrink-0 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-raised shadow-2xs"
              >
                <span>Full Service Catalog</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--grid-gap)]">
              {/* Pillar 1 */}
              <div data-reveal="" className="lg:col-span-7">
                <Link
                  href={`/services#${SERVICE_PILLARS[0].id}`}
                  className="block h-full card-interactive"
                >
                  <SpotlightCard
                    accent="blue"
                    className="h-full rounded-3xl p-6 sm:p-8 shadow-2xs"
                  >
                    <div className="flex flex-col justify-between gap-6 h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-tint-blue px-3 py-1 font-mono text-xs font-semibold text-link">
                            <Cpu className="w-3.5 h-3.5" />
                            01 · {SERVICE_PILLARS[0].areaCount}
                          </span>
                          <ArrowUpRight className="card-link-arrow w-5 h-5 text-muted" />
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                          {SERVICE_PILLARS[0].title}
                        </h3>
                        <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
                          {SERVICE_PILLARS[0].summary}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-line bg-page p-4 flex flex-wrap items-center justify-between gap-2.5">
                        {[
                          "Vernacular Voice AI",
                          "Enterprise RAG",
                          "Multi-Agent Ops",
                          "ERP Sync",
                        ].map((node) => (
                          <span
                            key={node}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink"
                          >
                            <Zap className="w-3 h-3 text-brand-blue" />
                            {node}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </div>

              {/* Pillar 2 */}
              <div data-reveal="" className="lg:col-span-5">
                <Link
                  href={`/services#${SERVICE_PILLARS[1].id}`}
                  className="block h-full card-interactive"
                >
                  <SpotlightCard
                    accent="magenta"
                    className="h-full rounded-3xl p-6 sm:p-8 shadow-2xs"
                  >
                    <div className="flex flex-col justify-between gap-6 h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-tint-pink px-3 py-1 font-mono text-xs font-semibold text-pink-text">
                            <Code2 className="w-3.5 h-3.5" />
                            02 · {SERVICE_PILLARS[1].areaCount}
                          </span>
                          <ArrowUpRight className="card-link-arrow w-5 h-5 text-muted" />
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                          {SERVICE_PILLARS[1].title}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">
                          {SERVICE_PILLARS[1].summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {[
                          "Custom SaaS",
                          "Mobile Apps",
                          "WhatsApp UPI",
                          "ONDC",
                          "QA & DevOps",
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line bg-surface-raised px-3 py-1 font-mono text-[11px] font-medium text-ink"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </div>

              {/* Pillar 3 */}
              <div data-reveal="" className="lg:col-span-5">
                <Link
                  href={`/services#${SERVICE_PILLARS[2].id}`}
                  className="block h-full card-interactive"
                >
                  <SpotlightCard
                    accent="yellow"
                    className="h-full rounded-3xl p-6 sm:p-8 shadow-2xs"
                  >
                    <div className="flex flex-col justify-between gap-6 h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-brand-yellow/15 px-3 py-1 font-mono text-xs font-semibold text-ink dark:text-brand-yellow">
                            <TrendingUp className="w-3.5 h-3.5 text-brand-yellow" />
                            03 · {SERVICE_PILLARS[2].areaCount}
                          </span>
                          <ArrowUpRight className="card-link-arrow w-5 h-5 text-muted" />
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                          {SERVICE_PILLARS[2].title}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">
                          {SERVICE_PILLARS[2].summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {[
                          "Paid Media",
                          "Q-Commerce Ads",
                          "Server-Side CAPI",
                          "CRO",
                          "ASO",
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line bg-surface-raised px-3 py-1 font-mono text-[11px] font-medium text-ink"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </div>

              {/* Pillar 4 */}
              <div data-reveal="" className="lg:col-span-7">
                <Link
                  href={`/services#${SERVICE_PILLARS[3].id}`}
                  className="block h-full card-interactive"
                >
                  <SpotlightCard
                    accent="ink"
                    className="h-full rounded-3xl p-6 sm:p-8 shadow-2xs"
                  >
                    <div className="flex flex-col justify-between gap-6 h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-raised px-3 py-1 font-mono text-xs font-semibold text-ink">
                            <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
                            04 · {SERVICE_PILLARS[3].areaCount}
                          </span>
                          <ArrowUpRight className="card-link-arrow w-5 h-5 text-muted" />
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                          {SERVICE_PILLARS[3].title}
                        </h3>
                        <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
                          {SERVICE_PILLARS[3].summary}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-line bg-page p-4 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-md bg-[#008FD0]" />
                          <span className="w-6 h-6 rounded-md bg-[#E1144D]" />
                          <span className="w-6 h-6 rounded-md bg-[#FFC222]" />
                          <span className="ml-1 font-mono text-xs text-muted">
                            Visual + Sonic Identity
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            "GEO / pSEO",
                            "3D Packaging",
                            "AI Avatars",
                            "UGC & ORM",
                          ].map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. MUSEUM-GRADE DARK GALLERY SHOWCASE FOR 3D BLUEPRINTS */}
        <section
          className="py-[var(--section-y)] bg-inverse text-inverse-ink border-b border-inverse-line relative overflow-hidden"
          aria-labelledby="portfolio-preview-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div
              data-reveal=""
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[var(--header-gap)]"
            >
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
                  02 / FEATURED BLUEPRINTS
                </p>
                <h2
                  id="portfolio-preview-heading"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-inverse-ink leading-[1.06]"
                >
                  Launch-ready{" "}
                  <span className="font-editorial text-[1.12em] font-normal text-brand-yellow">
                    vertical
                  </span>{" "}
                  systems.
                </h2>
                <p className="text-sm sm:text-base text-inverse-muted leading-relaxed">
                  Accelerate time-to-market with our pre-architected mobile
                  apps, real estate discovery portals, and WhatsApp commerce
                  engines — customized end-to-end for your brand.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="btn-motion shrink-0 inline-flex items-center gap-2 rounded-full border border-inverse-line bg-inverse-raised px-5 py-2.5 text-sm font-semibold text-inverse-ink hover:border-white/30"
              >
                <span>View All 8 Blueprints</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-[var(--grid-gap)]">
              {featuredBlueprints.map((item) => (
                <div
                  key={item.id}
                  data-reveal=""
                  className="group h-full flex flex-col rounded-3xl border border-inverse-line bg-inverse-raised/90 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/50 shadow-2xl"
                >
                  {item.image ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-inverse-line bg-[#080B14]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                        {item.subtitle}
                      </span>
                    </div>
                  ) : null}

                  <div className="p-6 flex flex-col justify-between gap-5 flex-1">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-xl font-bold text-inverse-ink">
                        {item.title}
                      </h3>
                      {item.badges && item.badges.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {item.badges.map((badge) => (
                            <span
                              key={badge}
                              className="rounded-full bg-brand-blue/15 border border-brand-blue/30 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-300"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <p className="text-sm text-inverse-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-inverse-line">
                      <div className="flex flex-wrap gap-1.5">
                        {item.features.map((feat) => (
                          <span
                            key={feat}
                            className="rounded-full border border-inverse-line bg-inverse px-2.5 py-0.5 text-[11px] font-medium text-inverse-ink/90"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/quote?template=${encodeURIComponent(item.title)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:underline"
                      >
                        <span>Launch with this blueprint</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SOLUTIONS BY INDUSTRY (INTERACTIVE) */}
        <section
          className="py-[var(--section-y)] border-b border-line"
          aria-labelledby="industries-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl space-y-3 mb-[var(--header-gap)]">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-link">
                03 / INDUSTRIES WE SERVE
              </p>
              <h2
                id="industries-heading"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.06]"
              >
                Built for your{" "}
                <span className="font-editorial text-[1.12em] font-normal text-brand-blue">
                  category
                </span>{" "}
                from day one.
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Select your sector to see how CANVASA combines AI, software,
                growth, and brand craft for measurable commercial impact.
              </p>
            </div>

            <div data-reveal="">
              <IndustryShowcase />
            </div>
          </div>
        </section>

        {/* 6. DELIVERY OPERATING SYSTEM + AGENCY STANDARDS */}
        <section
          className="py-[var(--section-y)] bg-surface-raised/55 border-b border-line"
          aria-labelledby="process-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div
              data-reveal=""
              className="flex flex-col md:flex-row md:items-end justify-between gap-6"
            >
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-link">
                  04 / DELIVERY OPERATING SYSTEM
                </p>
                <h2
                  id="process-heading"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.06]"
                >
                  Rooted in India. Engineered to{" "}
                  <span className="font-editorial text-[1.1em] font-normal text-brand-blue">
                    global
                  </span>{" "}
                  standards.
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  A transparent, sprint-driven execution model that connects
                  strategy, engineering, QA, and performance growth into one
                  accountable team.
                </p>
              </div>
              <Link
                href="/about"
                className="btn-motion shrink-0 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-raised"
              >
                <span>Meet CANVASA</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div data-reveal="">
              <ProcessShowcase />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--grid-gap)]">
              {AGENCY_STANDARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} data-reveal="">
                    <SpotlightCard
                      accent={item.accent}
                      className="h-full rounded-3xl p-6 space-y-3 shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                          {item.eyebrow}
                        </span>
                        <Icon className="w-4 h-4 text-brand-blue" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. KINETIC CAPABILITIES MARQUEE */}
        <section
          aria-label="Core capabilities ticker"
          className="border-b border-line bg-surface py-4"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="services-strip">
              <div className="services-strip-track">
                <ul className="services-strip-list">
                  {MARQUEE_SERVICES.map((item, idx) => (
                    <li key={item.label} className="shrink-0">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2.5 rounded-full border border-line bg-page px-4 py-1.5 text-xs font-semibold text-ink hover:border-brand-blue/60 hover:text-link transition-colors whitespace-nowrap"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            idx % 3 === 0
                              ? "bg-brand-blue"
                              : idx % 3 === 1
                              ? "bg-brand-magenta"
                              : "bg-brand-yellow"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul
                  aria-hidden="true"
                  className="services-strip-list services-strip-dup"
                >
                  {MARQUEE_SERVICES.map((item, idx) => (
                    <li key={`dup-${item.label}`} className="shrink-0">
                      <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-page px-4 py-1.5 text-xs font-semibold text-ink whitespace-nowrap">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            idx % 3 === 0
                              ? "bg-brand-blue"
                              : idx % 3 === 1
                              ? "bg-brand-magenta"
                              : "bg-brand-yellow"
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 8. GROW WITH CANVASA (TALENT & PARTNERS SPLIT) */}
        <section
          className="py-[var(--section-y)] border-b border-line"
          aria-labelledby="programs-cta-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl space-y-3 mb-[var(--header-gap)]">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-link">
                05 / GROW WITH CANVASA
              </p>
              <h2
                id="programs-cta-heading"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.06]"
              >
                Programs for emerging builders &amp; referral partners.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--grid-gap)]">
              <div data-reveal="">
                <Link
                  href="/internships"
                  className="block h-full card-interactive"
                >
                  <SpotlightCard
                    accent="blue"
                    className="h-full rounded-3xl p-7 sm:p-8 shadow-2xs"
                  >
                    <div className="flex flex-col justify-between gap-6 h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl bg-tint-blue text-brand-blue flex items-center justify-center">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-xs text-muted">
                            6 DEPARTMENT TRACKS
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-ink">
                          Internship Cohort Program
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">
                          Work directly alongside mentors shipping real AI,
                          engineering, QA, program management, and growth
                          projects.
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {INTERNSHIP_TRACKS.map((t) => (
                            <span
                              key={t.title}
                              className="rounded-full border border-line bg-surface-raised px-2.5 py-1 text-[11px] font-medium text-ink"
                            >
                              {t.title}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-link pt-2">
                        <span>Apply for the Cohort</span>
                        <ArrowRight className="card-link-arrow w-4 h-4" />
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </div>

              <div data-reveal="">
                <Link
                  href="/affiliate"
                  className="block h-full card-interactive"
                >
                  <SpotlightCard
                    accent="magenta"
                    className="h-full rounded-3xl p-7 sm:p-8 shadow-2xs"
                  >
                    <div className="flex flex-col justify-between gap-6 h-full">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl bg-tint-pink text-magenta-text flex items-center justify-center">
                            <Handshake className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-xs text-muted">
                            PARTNER NETWORK
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-ink">
                          Affiliate Partner Program
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">
                          Connect founders, agencies, and businesses needing AI,
                          engineering, growth, or branding support with CANVASA
                          and grow together.
                        </p>
                        <ul className="space-y-2 pt-1 text-sm text-ink/90">
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-magenta-text shrink-0" />
                            <span>
                              Dedicated partner onboarding &amp; deal support
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-magenta-text shrink-0" />
                            <span>
                              Open to consultants, creators &amp; networks
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-magenta-text pt-2">
                        <span>Join as an Affiliate Partner</span>
                        <ArrowRight className="card-link-arrow w-4 h-4" />
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 9. EXECUTIVE FAQ */}
        <section
          className="py-[var(--section-y)] bg-surface-raised/45 border-b border-line"
          aria-labelledby="faq-heading"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div data-reveal="" className="text-center space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-link">
                06 / COMMON QUESTIONS
              </p>
              <h2
                id="faq-heading"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink"
              >
                Everything you need to know{" "}
                <span className="font-editorial text-[1.1em] font-normal text-brand-blue">
                  before we start.
                </span>
              </h2>
            </div>
            <div data-reveal="">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* 10. STATEMENT CORNER-BRACKET CTA */}
        <FinalCtaSection eyebrow="07 / START A PROJECT" />
      </div>
    </PublicShell>
  );
}
