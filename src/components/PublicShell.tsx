import React from "react";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { ScrollReveal } from "@/components/ScrollReveal";

export function PublicShell({
  children,
  showAmbient = true,
}: {
  children: React.ReactNode;
  showAmbient?: boolean;
}) {
  return (
    <div
      data-public-ambient={showAmbient ? "true" : undefined}
      className="relative min-h-dvh flex flex-col bg-page text-ink selection:bg-tint-blue selection:text-link"
    >
      {showAmbient ? <AmbientBackdrop /> : null}
      <Navbar />
      {showAmbient ? (
        <div
          aria-hidden="true"
          className="scroll-progress-bar fixed top-[var(--header-height)] inset-x-0 z-[15] h-[3px] bg-brand-blue pointer-events-none"
        />
      ) : null}
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
      <FloatingActions />
      <ScrollReveal />
    </div>
  );
}
