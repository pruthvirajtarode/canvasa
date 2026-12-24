import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { AccentBar } from "@/components/AccentBar";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SITE, WHY_CANVASA_CARDS } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet CANVASA — One partner. Every canvas. Rooted in India, built to global standards across AI, engineering, growth marketing, and branding.",
};

const PRINCIPLES = [
  {
    title: "Strategy before execution",
    description:
      "Every automation, product build, and campaign begins with business clarity, measurable KPIs, and clean architecture.",
    icon: Target,
    accent: "blue" as const,
  },
  {
    title: "Integrated multidisciplinary teams",
    description:
      "Strategists, designers, full-stack engineers, QA leads, and performance marketers collaborate inside one unified workflow.",
    icon: Users,
    accent: "magenta" as const,
  },
  {
    title: "Built for reliability & scale",
    description:
      "From server-side tracking to enterprise RAG and CI/CD pipelines, we engineer systems designed to perform under real load.",
    icon: ShieldCheck,
    accent: "yellow" as const,
  },
  {
    title: "Rooted in India, global standards",
    description:
      "Headquartered in Maharashtra and partnering with ambitious founders and enterprises worldwide across vernacular and global markets.",
    icon: Globe2,
    accent: "ink" as const,
  },
];

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Discover & Scope",
    detail:
      "Audit existing workflows, brand positioning, or product goals and define clear milestones and deliverables.",
  },
  {
    step: "02",
    title: "Architect & Design",
    detail:
      "Map system architecture, interactive UI/UX prototypes, AI pipelines, or full-funnel creative matrices.",
  },
  {
    step: "03",
    title: "Build & Validate",
    detail:
      "Ship in transparent sprints backed by automated QA, performance benchmarks, and security checks.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    detail:
      "Deploy to production with live analytics, LLMOps/CRO monitoring, and continuous optimization.",
  },
];

export default function AboutPage() {
  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        {/* Hero */}
        <section className="py-[var(--hero-y)] bg-page border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 hero-enter">
                <span className="inline-flex items-center font-medium rounded-full border tracking-wide bg-tint-blue text-link border-brand-blue/25 text-xs px-2.5 py-1">
                  About CANVASA
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-brand-yellow" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.12] hero-enter hero-delay-1">
                One partner.{" "}
                <span className="text-brand-blue">Every canvas.</span>
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed hero-enter hero-delay-2">
                {SITE.name} (a division of KNOWLASIUM Innovations Pvt. Ltd.) is
                a full-service brand and digital agency uniting AI Automations,
                Web &amp; App Development, Performance &amp; Growth Marketing,
                and Branding &amp; Digital Marketing under one roof.
              </p>
              <div className="flex flex-wrap gap-3 pt-2 hero-enter hero-delay-3">
                <Link
                  href="/services"
                  className="btn-motion inline-flex items-center justify-center font-medium rounded-lg bg-brand-blue text-white hover:bg-brand-blue-hover text-sm px-4 py-2.5 gap-2 shadow-xs"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/quote"
                  className="btn-motion inline-flex items-center justify-center font-medium rounded-lg border border-line bg-surface text-ink hover:bg-surface-raised text-sm px-4 py-2.5"
                >
                  Start a Project
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars Recap */}
        <section className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl space-y-2 mb-[var(--header-gap)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-link">
                Why Teams Choose Us
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-ink">
                Four capabilities working as one system
              </h2>
              <p className="text-sm sm:text-base text-muted">
                Instead of stitching together four disconnected vendors, our
                teams align brand, software, AI, and acquisition from day one.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--grid-gap)]">
              {WHY_CANVASA_CARDS.map((item) => (
                <div
                  key={item.title}
                  data-reveal=""
                  data-card-accent={item.accent}
                  className="relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6 card-hoverable"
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

        {/* Principles */}
        <section className="py-[var(--section-y)] bg-page border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl space-y-2 mb-[var(--header-gap)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-link">
                Operating Principles
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-ink">
                How we think and deliver
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--grid-gap)]">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-reveal=""
                    data-card-accent={item.accent}
                    className="relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-6 card-hoverable"
                  >
                    <AccentBar accent={item.accent} />
                    <div className="w-10 h-10 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Delivery Process */}
        <section className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl space-y-2 mb-[var(--header-gap)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-link">
                Our Process
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-ink">
                Structured from discovery to scale
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--grid-gap)]">
              {DELIVERY_STEPS.map((item) => (
                <div
                  key={item.step}
                  data-reveal=""
                  className="rounded-2xl border border-line bg-surface p-6 space-y-3 card-hoverable"
                >
                  <span className="inline-flex items-center justify-center rounded-lg bg-tint-blue text-link text-xs font-bold px-2.5 py-1">
                    {item.step}
                  </span>
                  <h3 className="text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-reveal=""
              className="mt-10 rounded-2xl border border-line bg-surface p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-tint-pink text-magenta-text flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-ink">
                    Looking to grow with CANVASA?
                  </h3>
                  <p className="text-sm text-muted">
                    Explore our Internship Cohort Program for emerging talent or
                    partner with us through the Affiliate Program.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/internships"
                  className="btn-motion inline-flex items-center gap-1.5 rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-raised"
                >
                  <Compass className="w-4 h-4 text-brand-blue" />
                  <span>Internships</span>
                </Link>
                <Link
                  href="/affiliate"
                  className="btn-motion inline-flex items-center gap-1.5 rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-raised"
                >
                  <Layers className="w-4 h-4 text-magenta-text" />
                  <span>Affiliate Program</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </div>
    </PublicShell>
  );
}
