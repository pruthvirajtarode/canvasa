"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/data/site";
import { useTheme } from "@/components/ThemeProvider";

export function BrandLogo({ priority = true }: { priority?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="CANVASA Home"
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page rounded-xl transition-transform duration-200 hover:scale-[1.02]"
    >
      <span className="inline-flex items-center select-none shrink-0 bg-[#FFFFFF] rounded-xl px-2.5 py-1.5 border border-black/85 dark:border-white/15 shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/canvasa-logo.svg"
          alt="CANVASA"
          width={102}
          height={38}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="block h-auto w-auto max-w-full"
          style={{ width: 102, height: 38 }}
        />
        <span className="sr-only">CANVASA</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 h-[var(--header-height)] w-full border-b border-line bg-page/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
        <BrandLogo priority />

        <nav
          className="hidden lg:flex items-center gap-0.5 rounded-full border border-line bg-surface/80 p-1 shadow-2xs"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all bg-ink text-page shadow-xs"
                    : "px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors text-muted hover:text-ink hover:bg-surface-raised"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-surface-raised transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/quote"
            className="btn-motion btn-glow inline-flex items-center justify-center font-semibold rounded-full bg-brand-blue text-white hover:bg-brand-blue-hover text-xs px-4 py-2.5 gap-1.5 select-none"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-surface-raised transition-colors cursor-pointer"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2 rounded-full border border-line bg-surface text-ink hover:bg-surface-raised cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden border-b border-line bg-surface/95 backdrop-blur-xl shadow-2xl"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "px-4 py-2.5 rounded-xl text-sm font-semibold text-page bg-ink"
                      : "px-4 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-ink hover:bg-surface-raised"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-line">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className="btn-motion btn-glow w-full inline-flex items-center justify-center gap-1.5 font-semibold rounded-full bg-brand-blue text-white hover:bg-brand-blue-hover text-sm px-4 py-2.5"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
