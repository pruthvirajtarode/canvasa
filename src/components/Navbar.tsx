"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/data/site";
import { useTheme } from "@/components/ThemeProvider";

export function BrandLogo({ priority = true }: { priority?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="CANVASA Home"
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page rounded-xl transition-opacity hover:opacity-90"
    >
      <span className="inline-flex items-center select-none shrink-0 bg-[#FFFFFF] rounded-xl px-[9.5px] py-[5.5px] border-[1.5px] border-black dark:border-transparent shadow-sm dark:shadow-xs">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/canvasa-logo.svg"
          alt="CANVASA"
          width={105}
          height={40}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="block h-auto w-auto max-w-full"
          style={{ width: 105, height: 40 }}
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
    <header className="sticky top-0 z-40 h-[var(--header-height)] w-full border-b border-line bg-surface/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-3">
        <BrandLogo priority />

        <nav
          className="hidden lg:flex items-center gap-1.5 xl:gap-2"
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
                    ? "px-3 py-1.5 rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue text-link font-semibold bg-tint-blue"
                    : "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue text-muted hover:text-ink hover:bg-surface-raised"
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:bg-surface-raised transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/quote"
            className="btn-motion inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-page select-none cursor-pointer bg-brand-blue text-white hover:bg-brand-blue-hover active:bg-brand-blue shadow-xs text-xs px-3.5 py-2 gap-1.5"
          >
            <span>Request a Quote</span>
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:bg-surface-raised transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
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
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2 rounded-lg text-ink hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden border-b border-line bg-surface/95 backdrop-blur-md shadow-lg"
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
                      ? "px-3.5 py-2.5 rounded-lg text-sm font-semibold text-link bg-tint-blue"
                      : "px-3.5 py-2.5 rounded-lg text-sm font-medium text-muted hover:text-ink hover:bg-surface-raised"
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
                className="btn-motion w-full inline-flex items-center justify-center font-medium rounded-lg bg-brand-blue text-white hover:bg-brand-blue-hover text-sm px-4 py-2.5 shadow-xs"
              >
                Request a Quote
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
