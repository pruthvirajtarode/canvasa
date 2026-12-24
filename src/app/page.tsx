import Link from "next/link";
import {
  ArrowRight,
  Check,
  Code2,
  Cpu,
  GraduationCap,
  Handshake,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { AccentBar } from "@/components/AccentBar";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import {
  MARQUEE_SERVICES,
  PORTFOLIO_BLUEPRINTS,
  SERVICE_PILLARS,
  SITE,
  WHY_CANVASA_CARDS,
} from "@/data/site";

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

export default function HomePage() {
  const featuredBlueprints = PORTFOLIO_BLUEPRINTS.filter((item) => item.featured);

  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        {/* Hero Section */}
        <section
          className="py-[var(--hero-y)] bg-page border-b border-line relative"
          aria-labelledby="hero-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 hero-enter">
                  <span className="inline-flex items-center font-medium rounded-full border tracking-wide select-none transition-colors bg-tint-blue text-link border-brand-blue/25 text-xs px-2.5 py-1">
                    AI, Engineering, Growth &amp; Branding Agency
                  </span>
                  <span
                    className="inline-block w-2 h-2 rounded-full bg-brand-yellow"
                    aria-hidden="true"
                  />
                </div>

                <h1
                  id="hero-heading"
                  className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink leading-[1.1] hero-enter hero-delay-1"
                >
                  AI automations, digital products, and{" "}
                  <span className="text-brand-blue">measurable growth</span>{" "}
                  under one roof.
                </h1>

                <div className="space-y-6 hero-enter hero-delay-2">
                  <p className="text-lg sm:text-xl font-semibold text-link">
                    {SITE.tagline}
                  </p>
                  <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
                    {SITE.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2 hero-enter hero-delay-3">
                  <Link
                    href="/quote"
                    className="btn-motion inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page select-none cursor-pointer bg-brand-blue text-white hover:bg-brand-blue-hover active:bg-brand-blue shadow-xs text-base px-5 py-2.5 gap-2.5 w-full sm:w-auto"
                  >
                    <span>Request a Project Quote</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/services"
                    className="btn-motion inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page select-none cursor-pointer border border-line bg-transparent text-ink hover:bg-surface-raised hover:border-muted/60 active:bg-surface-raised text-base px-5 py-2.5 gap-2.5 w-full sm:w-auto"
                  >
                    <span>Explore Services</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 relative lg:py-7" aria-hidden="true">
                <div className="hidden sm:flex flex-wrap items-center justify-center gap-2 mb-4 lg:mb-0 pointer-events-none select-none">
                  <span className="hero-service-chip hero-chip-1 lg:absolute lg:top-0 lg:left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-xs">
                    <Cpu className="w-3.5 h-3.5 shrink-0 text-brand-blue" />
                    <span>AI Automation</span>
                  </span>
                  <span className="hero-service-chip hero-chip-2 lg:absolute lg:top-2 lg:-right-2 z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-xs">
                    <Sparkles className="w-3.5 h-3.5 shrink-0 text-magenta-text" />
                    <span>Branding</span>
                  </span>
                  <span className="hero-service-chip hero-chip-3 lg:absolute lg:top-[44%] lg:-left-5 z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-xs">
                    <Code2 className="w-3.5 h-3.5 shrink-0 text-brand-blue" />
                    <span>Web &amp; App</span>
                  </span>
                  <span className="hero-service-chip hero-chip-4 lg:absolute lg:bottom-0 lg:left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-xs">
                    <TrendingUp className="w-3.5 h-3.5 shrink-0 text-magenta-text" />
                    <span>Performance Marketing</span>
                  </span>
                  <span className="hero-service-chip hero-chip-5 lg:absolute lg:bottom-3 lg:-right-2 z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-brand-blue" />
                    <span>QA Testing</span>
                  </span>
                </div>

                <div className="relative rounded-2xl border border-line bg-surface-raised p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-brand-magenta/80" />
                      <span className="w-3 h-3 rounded-full bg-brand-yellow" />
                      <span className="w-3 h-3 rounded-full bg-brand-blue" />
                    </div>
                    <span className="text-xs text-muted">
                      canvasa.capabilities
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-xl bg-surface border border-line p-4 shadow-2xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-link">
                          Four Integrated Pillars
                        </span>
                        <Layers className="w-4 h-4 text-brand-blue" />
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div className="rounded-lg bg-tint-blue px-2.5 py-2 text-xs font-semibold text-link text-center">
                          AI Automations
                        </div>
                        <div className="rounded-lg bg-surface-raised px-2.5 py-2 text-xs font-semibold text-ink text-center">
                          Web &amp; Apps
                        </div>
                        <div className="rounded-lg bg-tint-pink px-2.5 py-2 text-xs font-semibold text-pink-text text-center">
                          Growth Marketing
                        </div>
                        <div className="rounded-lg bg-inverse border border-inverse-line px-2.5 py-2 text-xs font-semibold text-inverse-ink text-center">
                          Branding &amp; SEO
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-inverse border border-inverse-line text-inverse-ink p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-inverse-muted">
                          Built for Modern Operations
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-brand-yellow text-on-yellow text-[10px] font-bold uppercase tracking-wide">
                          End-to-End
                        </span>
                      </div>
                      <div className="space-y-2 text-xs text-inverse-ink/90">
                        <div className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                          <span>
                            Vernacular voice AI, multi-agent &amp; enterprise RAG
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                          <span>
                            Vertical apps, SaaS platforms, WhatsApp &amp; ONDC
                            commerce
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                          <span>
                            Paid media, CRO, GEO/pSEO &amp; full-funnel creative
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services Marquee Strip */}
        <section
          aria-label="Core services showcase"
          className="border-b border-line bg-surface-raised/60 dark:bg-surface py-3.5"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="services-strip">
              <div className="services-strip-track">
                <ul className="services-strip-list">
                  {MARQUEE_SERVICES.map((item) => (
                    <li key={item.label} className="shrink-0">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-brand-blue/50 hover:text-link transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue whitespace-nowrap"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0"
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
                  {MARQUEE_SERVICES.map((item) => (
                    <li key={`dup-${item.label}`} className="shrink-0">
                      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" />
                        <span>{item.label}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section
          className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface border-b border-line"
          aria-labelledby="services-overview-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-reveal=""
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-[var(--header-gap)]"
            >
              <div className="flex-1 min-w-0 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-link">
                  Services
                </p>
                <h2
                  id="services-overview-heading"
                  className="text-3xl font-bold tracking-tight text-ink"
                >
                  Four core practice areas
                </h2>
                <p className="max-w-2xl text-sm sm:text-base text-muted">
                  Engage CANVASA for a single focused practice or combine
                  automation, engineering, performance marketing, and branding.
                </p>
              </div>
              <Link
                href="/services"
                className="btn-motion shrink-0 inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page select-none cursor-pointer border border-line bg-transparent text-ink hover:bg-surface-raised hover:border-muted/60 active:bg-surface-raised text-sm px-4 py-2 gap-2"
              >
                <span>View Full Service Catalog</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid items-stretch gap-[var(--grid-gap)] grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
              {SERVICE_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  data-reveal=""
                  className="min-w-0 h-full md:col-span-1 lg:col-span-3"
                >
                  <Link
                    href={`/services#${pillar.id}`}
                    data-card-accent={pillar.accent}
                    className="h-full relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6 text-ink transition-colors card-hoverable card-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                  >
                    <AccentBar accent={pillar.accent} />
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div className="card-icon-tile w-10 h-10 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                        <PillarIcon icon={pillar.icon} />
                      </div>
                      <p className="text-xs font-medium text-muted text-right">
                        {pillar.areaCount}
                      </p>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug tracking-tight">
                      {pillar.title}
                    </h3>
                    <div className="mt-2 text-sm text-muted leading-relaxed">
                      <p>{pillar.summary}</p>
                    </div>
                    <div className="mt-auto pt-4 flex flex-wrap items-center gap-3 justify-start">
                      <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-link">
                        <span>Explore {pillar.title}</span>
                        <ArrowRight
                          className="card-link-arrow w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why CANVASA */}
        <section
          className="py-[var(--section-y)] bg-page border-b border-line"
          aria-labelledby="about-preview-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div data-reveal="" className="lg:col-span-5 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-link">
                  WHY CANVASA
                </p>
                <h2
                  id="about-preview-heading"
                  className="text-3xl font-bold tracking-tight text-ink"
                >
                  One partner. Every canvas.
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  Strategists, designers, developers and marketers, all under
                  one roof. We help ambitious businesses build brands people
                  notice, remember and choose. Rooted in India, built to global
                  standards.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="btn-motion inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page select-none cursor-pointer border border-line bg-transparent text-ink hover:bg-surface-raised hover:border-muted/60 active:bg-surface-raised text-sm px-4 py-2 gap-2"
                  >
                    <span>Meet CANVASA</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid items-stretch grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                  {WHY_CANVASA_CARDS.map((card) => (
                    <div
                      key={card.title}
                      data-reveal=""
                      className="min-w-0 h-full md:col-span-1 lg:col-span-3"
                    >
                      <div
                        data-card-accent={card.accent}
                        className="h-full relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6 text-ink transition-colors card-hoverable"
                      >
                        <AccentBar accent={card.accent} />
                        <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug tracking-tight">
                          {card.title}
                        </h3>
                        <div className="mt-2 text-sm text-muted leading-relaxed">
                          <p>{card.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Portfolio Preview */}
        <section
          className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface border-b border-line"
          aria-labelledby="portfolio-preview-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-reveal=""
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-[var(--header-gap)]"
            >
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-link">
                    Capabilities Portfolio
                  </p>
                  <span className="inline-flex items-center font-medium rounded-full border tracking-wide select-none transition-colors bg-surface-raised text-ink/85 border-line text-xs px-2 py-0.5">
                    Templates &amp; Solution Types
                  </span>
                </div>
                <h2
                  id="portfolio-preview-heading"
                  className="text-3xl font-bold tracking-tight text-ink"
                >
                  Pre-architected vertical templates &amp; solution blueprints
                </h2>
                <p className="max-w-2xl text-sm sm:text-base text-muted">
                  Customizable mobile app templates, vertical web portals, and
                  modern commerce architectures ready to adapt to your business.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="btn-motion shrink-0 inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page select-none cursor-pointer border border-line bg-transparent text-ink hover:bg-surface-raised hover:border-muted/60 active:bg-surface-raised text-sm px-4 py-2 gap-2"
              >
                <span>View All Templates</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid items-stretch gap-[var(--grid-gap)] grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
              {featuredBlueprints.map((item, idx) => (
                <div
                  key={item.id}
                  data-reveal=""
                  className={`min-w-0 h-full lg:col-span-2 ${
                    idx === 2 ? "md:col-span-2" : "md:col-span-1"
                  }`}
                >
                  <div
                    data-card-accent={item.accent}
                    className="h-full relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6 text-ink transition-colors card-hoverable"
                  >
                    <AccentBar accent={item.accent} />
                    <p className="text-xs font-medium text-muted mb-1.5">
                      {item.subtitle}
                    </p>
                    <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug tracking-tight">
                      {item.title}
                    </h3>
                    <div className="mt-2 text-sm text-muted leading-relaxed">
                      {item.badges && item.badges.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5 mb-2.5">
                          {item.badges.map((badge) => (
                            <span
                              key={badge}
                              className="inline-flex items-center font-medium rounded-full border tracking-wide select-none transition-colors bg-tint-blue text-link border-brand-blue/25 text-xs px-2 py-0.5"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <p>{item.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {item.features.map((feat) => (
                          <span
                            key={feat}
                            className="inline-flex items-center font-medium rounded-full border tracking-wide select-none transition-colors bg-surface-raised text-ink/85 border-line text-xs px-2 py-0.5"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section
          className="py-[var(--section-y)] bg-page border-b border-line"
          aria-labelledby="programs-cta-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="mb-[var(--header-gap)] space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-link">
                Grow With CANVASA
              </p>
              <h2
                id="programs-cta-heading"
                className="text-3xl font-bold tracking-tight text-ink"
              >
                Programs for emerging talent and partners
              </h2>
            </div>

            <div className="grid items-stretch gap-[var(--grid-gap)] grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
              <div
                data-reveal=""
                className="min-w-0 h-full md:col-span-1 lg:col-span-3"
              >
                <Link
                  href="/internships"
                  data-card-accent="blue"
                  className="h-full relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6 text-ink transition-colors card-hoverable card-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                >
                  <AccentBar accent="blue" />
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="card-icon-tile w-10 h-10 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug tracking-tight">
                    Internship Cohort Program
                  </h3>
                  <div className="mt-2 text-sm text-muted leading-relaxed">
                    <p>
                      Gain hands-on experience working alongside mentors across
                      Web &amp; App Development, AI &amp; Automation, QA,
                      Program Management, Business Development, and Operations.
                    </p>
                    <ul className="space-y-1.5 mt-3 text-sm text-ink/85">
                      <li className="flex items-center gap-2">
                        <Check
                          className="w-4 h-4 text-brand-blue shrink-0"
                          aria-hidden="true"
                        />
                        <span>Structured department tracks and mentorship</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check
                          className="w-4 h-4 text-brand-blue shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          Real-world engineering and delivery practices
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="mt-auto pt-4 flex flex-wrap items-center gap-3 justify-start">
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-link">
                      <span>Apply for an Internship</span>
                      <ArrowRight
                        className="card-link-arrow w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </div>

              <div
                data-reveal=""
                className="min-w-0 h-full md:col-span-1 lg:col-span-3"
              >
                <Link
                  href="/affiliate"
                  data-card-accent="magenta"
                  className="h-full relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6 text-ink transition-colors card-hoverable card-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                >
                  <AccentBar accent="magenta" />
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="card-icon-tile w-10 h-10 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                      <Handshake className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug tracking-tight">
                    Affiliate Partner Program
                  </h3>
                  <div className="mt-2 text-sm text-muted leading-relaxed">
                    <p>
                      Connect founders, agencies, and businesses looking for AI,
                      engineering, growth marketing, or branding support with
                      CANVASA through a referral partnership.
                    </p>
                    <ul className="space-y-1.5 mt-3 text-sm text-ink/85">
                      <li className="flex items-center gap-2">
                        <Check
                          className="w-4 h-4 text-magenta-text shrink-0"
                          aria-hidden="true"
                        />
                        <span>Dedicated partnership onboarding and support</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check
                          className="w-4 h-4 text-magenta-text shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          Open to consultants, creators, and industry networks
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="mt-auto pt-4 flex flex-wrap items-center gap-3 justify-start">
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-link">
                      <span>Join as an Affiliate</span>
                      <ArrowRight
                        className="card-link-arrow w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <FinalCtaSection />
      </div>
    </PublicShell>
  );
}
