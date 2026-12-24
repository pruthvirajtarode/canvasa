import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";

export default function NotFound() {
  return (
    <PublicShell showAmbient={false}>
      <section
        className="py-[var(--section-y)]"
        aria-labelledby="not-found-heading"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-tint-blue text-brand-blue flex items-center justify-center mx-auto">
            <Compass className="w-7 h-7" aria-hidden="true" />
          </div>

          <div className="space-y-3">
            <span className="inline-flex items-center font-medium rounded-full border tracking-wide select-none transition-colors bg-tint-pink text-pink-text border-brand-magenta/25 text-xs px-2.5 py-1">
              Error 404
            </span>
            <h1
              id="not-found-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink"
            >
              Page not found
            </h1>
            <p className="text-base text-muted max-w-md mx-auto leading-relaxed">
              The page you requested could not be found or may have moved. Use
              the navigation above or return to the CANVASA home page.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="btn-motion inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page select-none cursor-pointer bg-brand-blue text-white hover:bg-brand-blue-hover active:bg-brand-blue shadow-xs text-base px-5 py-2.5 gap-2.5 w-full sm:w-auto"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/contact"
              className="btn-motion inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page select-none cursor-pointer border border-line bg-transparent text-ink hover:bg-surface-raised hover:border-muted/60 active:bg-surface-raised text-base px-5 py-2.5 gap-2.5 w-full sm:w-auto"
            >
              <span>Contact Support</span>
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
