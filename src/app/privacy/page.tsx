import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.legalName}.`,
};

export default function PrivacyPage() {
  return (
    <PublicShell showAmbient={false}>
      <section className="py-[var(--section-y)] bg-page">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 border-b border-line pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-link">
              Legal
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
              Privacy Policy
            </h1>
            <p className="text-sm text-muted">
              {SITE.legalName} · Effective 2026
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-muted leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-ink">
                1. Information We Collect
              </h2>
              <p>
                When you submit a project quote request, contact form,
                internship application, or affiliate inquiry on {SITE.website},
                we collect the contact and project details you voluntarily
                provide, such as your name, email address, phone number,
                organization, and project brief.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-ink">
                2. How We Use Your Information
              </h2>
              <p>
                We use the information strictly to respond to your inquiries,
                prepare structured proposals, evaluate internship or partner
                applications, deliver contracted services, and improve our
                website experience. We do not sell your personal information to
                third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-ink">
                3. Data Security &amp; Retention
              </h2>
              <p>
                We apply industry-standard administrative and technical
                safeguards to protect submitted information and retain it only
                as long as necessary for communication, delivery, or legal
                compliance.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-ink">4. Contact Us</h2>
              <p>
                For privacy questions or data deletion requests, contact us at{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-link hover:underline"
                >
                  {SITE.email}
                </a>{" "}
                or write to {SITE.address}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
