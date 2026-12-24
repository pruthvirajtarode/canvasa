import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function FinalCtaSection({
  eyebrow = "06 / START A PROJECT",
  heading = "Ready to paint on a bigger canvas?",
  description = "Bring your product, AI automation, growth, or brand vision under one roof. Share your goals and timeline for a structured agency roadmap.",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
}) {
  return (
    <section
      className="py-[var(--section-y)] relative overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal=""
          className="relative overflow-hidden rounded-3xl border border-inverse-line bg-inverse text-inverse-ink px-6 py-14 sm:px-12 sm:py-20 text-center shadow-2xl"
        >
          {/* CANVASA Signature Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 left-5 w-10 h-10 border-t-[3px] border-l-[3px] border-brand-blue rounded-tl-lg"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-5 w-10 h-10 border-t-[3px] border-r-[3px] border-brand-magenta rounded-tr-lg"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-5 w-10 h-10 border-b-[3px] border-l-[3px] border-brand-yellow rounded-bl-lg"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-5 w-10 h-10 border-b-[3px] border-r-[3px] border-white/25 rounded-br-lg"
          />

          {/* Subtle internal radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[16rem] rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "linear-gradient(90deg, #00a3ee 0%, #e1144d 55%, #ffc222 100%)",
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-yellow">
              {eyebrow}
            </p>
            <h2
              id="final-cta-heading"
              className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.08]"
            >
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-inverse-muted max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <Link
                href="/quote"
                className="btn-motion btn-glow inline-flex items-center justify-center font-semibold rounded-full bg-brand-blue text-white hover:bg-brand-blue-hover text-sm sm:text-base px-7 py-3.5 gap-2 w-full sm:w-auto"
              >
                <span>Request a Project Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn-motion inline-flex items-center justify-center font-semibold rounded-full border border-inverse-line bg-inverse-raised text-inverse-ink hover:border-white/30 text-sm sm:text-base px-7 py-3.5 gap-2 w-full sm:w-auto"
              >
                <span>Book a Discovery Call</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
