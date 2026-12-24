"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, MessageSquareQuote } from "lucide-react";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="floating-actions-dock fixed z-[19] pointer-events-none">
      <div
        data-visible={visible ? "true" : "false"}
        aria-hidden={!visible}
        className="floating-actions-inner flex items-center gap-2"
      >
        <Link
          href="/quote"
          tabIndex={visible ? 0 : -1}
          aria-label="Get a Quote"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        >
          <MessageSquareQuote className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Get a Quote</span>
        </Link>

        <button
          type="button"
          onClick={scrollToTop}
          tabIndex={visible ? 0 : -1}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-line bg-surface/95 text-ink hover:bg-surface-raised shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page"
        >
          <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
