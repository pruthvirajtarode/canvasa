import type { Metadata } from "next";
import { Check, GraduationCap } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { AccentBar } from "@/components/AccentBar";
import { InternshipForm } from "@/components/InternshipForm";
import { INTERNSHIP_TRACKS } from "@/data/site";

export const metadata: Metadata = {
  title: "Internship Cohort Program",
  description:
    "Gain hands-on experience working alongside mentors at CANVASA across Web & App Development, AI & Automation, QA, Program Management, Business Development, and Operations.",
};

export default function InternshipsPage() {
  return (
    <PublicShell>
      <div className="overflow-x-hidden">
        <section className="py-[var(--hero-y)] bg-page border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 hero-enter">
                <span className="inline-flex items-center gap-1.5 font-medium rounded-full border tracking-wide bg-tint-blue text-link border-brand-blue/25 text-xs px-2.5 py-1">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  Grow With CANVASA
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-brand-yellow" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.12] hero-enter hero-delay-1">
                Internship Cohort{" "}
                <span className="text-brand-blue">Program</span>
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed hero-enter hero-delay-2">
                Gain hands-on experience working alongside mentors across Web
                &amp; App Development, AI &amp; Automation, QA, Program
                Management, Business Development, and Operations.
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-ink/90 hero-enter hero-delay-3">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Structured department tracks &amp; mentorship</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Real-world engineering &amp; delivery practices</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Certificate &amp; portfolio-grade projects</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-[var(--section-y)] bg-surface-raised/60 dark:bg-surface border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl space-y-2 mb-[var(--header-gap)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-link">
                Department Tracks
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-ink">
                Six hands-on tracks across the agency
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--grid-gap)]">
              {INTERNSHIP_TRACKS.map((track) => (
                <div
                  key={track.title}
                  data-reveal=""
                  data-card-accent={track.accent}
                  className="relative overflow-hidden flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6 card-hoverable"
                >
                  <AccentBar accent={track.accent} />
                  <h3 className="text-base sm:text-lg font-semibold text-ink">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {track.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-2">
                    {track.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-full border border-line bg-surface-raised px-2.5 py-0.5 text-xs font-medium text-ink/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-[var(--section-y)] bg-page">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <InternshipForm />
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
