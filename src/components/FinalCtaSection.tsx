import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection({
  eyebrow = "Start a Conversation",
  heading = "Ready to build your canvas?",
  description = "Share your service category, timeline, and budget range for a structured quote, or reach out with general questions.",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
}) {
  return (
    <section
      className="py-[var(--section-y-tight)] bg-inverse text-inverse-ink border-t border-inverse-line"
      aria-labelledby="final-cta-heading"
    >
      <div
        data-reveal=""
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5"
      >
        <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-brand-yellow text-on-yellow text-xs font-bold uppercase tracking-wider">
          {eyebrow}
        </div>
        <h2
          id="final-cta-heading"
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
        >
          {heading}
        </h2>
        <p className="text-base text-inverse-muted max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/quote"
            className="btn-motion inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-inverse select-none cursor-pointer bg-brand-blue text-white hover:bg-brand-blue-hover active:bg-brand-blue shadow-xs text-base px-5 py-2.5 gap-2.5 w-full sm:w-auto"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="btn-motion inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-inverse select-none cursor-pointer border bg-transparent hover:border-muted/60 text-base px-5 py-2.5 gap-2.5 w-full sm:w-auto border-inverse-line text-inverse-ink hover:bg-inverse-raised"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
