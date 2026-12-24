import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { AccentBar } from "@/components/AccentBar";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with CANVASA via email, phone, or our contact form. Office in Nanded, Maharashtra, India.",
};

export default function ContactPage() {
  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        <section className="py-[var(--hero-y)] bg-page border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 hero-enter">
                <span className="inline-flex items-center font-medium rounded-full border tracking-wide bg-tint-blue text-link border-brand-blue/25 text-xs px-2.5 py-1">
                  Contact CANVASA
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-brand-yellow" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.12] hero-enter hero-delay-1">
                Let&apos;s talk about your{" "}
                <span className="text-brand-blue">next canvas</span>.
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed hero-enter hero-delay-2">
                Reach out with general questions, partnership ideas, or support
                requests — or jump straight to our structured quote form for
                project scoping.
              </p>
            </div>
          </div>
        </section>

        <section className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div
                  data-card-accent="blue"
                  className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 space-y-5 shadow-xs"
                >
                  <AccentBar accent="blue" />
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold text-ink">
                      Direct Contact Details
                    </h2>
                    <p className="text-xs font-semibold uppercase tracking-wider text-link">
                      {SITE.tagline}
                    </p>
                  </div>

                  <ul className="space-y-4 text-sm text-muted">
                    <li className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">Email</p>
                        <a
                          href={`mailto:${SITE.email}`}
                          className="hover:text-link transition-colors"
                        >
                          {SITE.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">Phone</p>
                        <a
                          href={SITE.phoneHref}
                          className="hover:text-link transition-colors"
                        >
                          {SITE.phoneDisplay}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                        <Globe className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">Website</p>
                        <a
                          href={SITE.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-link transition-colors"
                        >
                          {SITE.website}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">Office</p>
                        <p className="leading-relaxed">{SITE.address}</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-xl bg-tint-blue text-brand-blue flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-ink">
                          Business Hours
                        </p>
                        <p>Monday – Saturday, 10:00 AM – 7:00 PM IST</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-inverse-line bg-inverse text-inverse-ink p-6 space-y-3">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-brand-yellow text-on-yellow text-[10px] font-bold uppercase tracking-wider">
                    Structured Scoping
                  </span>
                  <h3 className="text-base font-bold">
                    Looking for a formal project quote?
                  </h3>
                  <p className="text-xs text-inverse-muted leading-relaxed">
                    Share your service category, timeline, and budget range to
                    receive a structured proposal from our team.
                  </p>
                  <Link
                    href="/quote"
                    className="btn-motion inline-flex items-center gap-2 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-semibold px-4 py-2"
                  >
                    <span>Go to Request a Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
