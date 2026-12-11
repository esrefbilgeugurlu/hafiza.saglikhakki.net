"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { Locale } from "@/types/archive";
import type { SiteConfig, UiStrings } from "@/lib/archive-data";
import { useTheme } from "./ThemeProvider";

function LanguageSwitcher({
  locale,
  ui,
}: {
  locale: Locale;
  ui: UiStrings;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const targetLocale: Locale = locale === "tr" ? "en" : "tr";
  const stripped = pathname.replace(/^\/(tr|en)(?=\/|$)/, "");
  const nextPath = `/${targetLocale}${stripped}`;
  const query = searchParams.toString();
  const href = query ? `${nextPath}?${query}` : nextPath;

  return (
    <Link
      href={href}
      aria-label={ui.switch_lang_aria}
      className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-code text-xs font-medium tracking-wide transition-colors hover:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]"
    >
      <span
        className={
          locale === "tr"
            ? "font-bold text-[var(--navy)]"
            : "text-[var(--ink-muted)]"
        }
      >
        TR
      </span>
      <span className="text-[var(--border)]">|</span>
      <span
        className={
          locale === "en"
            ? "font-bold text-[var(--navy)]"
            : "text-[var(--ink-muted)]"
        }
      >
        EN
      </span>
    </Link>
  );
}

export function SiteHeader({
  locale,
  ui,
  siteConfig,
}: {
  locale: Locale;
  ui: UiStrings;
  siteConfig: SiteConfig;
}) {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const projectTitle = siteConfig.proje.kisa_ad[locale];

  const isRouteActive = (yol: string) => {
    const full = `/${locale}${yol}`;
    if (yol === "") {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      {/* Top 3-stripe editorial archival bar: SH Navy, Oxide Burgundy, Resistance Green */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#13294B]" />
        <div className="bg-[#8C2D2D]" />
        <div className="bg-[#3A5A40]" />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand Wordmark */}
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#13294B]/30 bg-[#13294B] font-serif-display text-sm font-semibold tracking-tight text-[#F5F2EB] transition-transform group-hover:scale-[1.03]"
          >
            {locale === "tr" ? "TH" : "MM"}
          </span>
          <span className="flex flex-col">
            <span className="font-serif-display text-lg font-semibold leading-none tracking-tight text-[var(--ink)]">
              {projectTitle}
            </span>
            <span className="mt-0.5 hidden font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-muted)] sm:block">
              hafiza.saglikhakki.net
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label={locale === "tr" ? "Ana gezinme" : "Main navigation"}
          className="hidden items-center gap-1 lg:flex"
        >
          {ui.nav.map((item) => {
            const active = isRouteActive(item.yol);
            return (
              <Link
                key={item.yol}
                href={`/${locale}${item.yol}`}
                className={`rounded px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.etiket}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <Suspense
            fallback={
              <span className="rounded border border-[var(--border)] px-2.5 py-1.5 font-mono-code text-xs">
                {locale === "tr" ? "TR | EN" : "EN | TR"}
              </span>
            }
          >
            <LanguageSwitcher locale={locale} ui={ui} />
          </Suspense>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={ui.theme_toggle_aria}
            title={ui.theme_toggle_aria}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={locale === "tr" ? "Menüyü aç/kapat" : "Toggle menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label={locale === "tr" ? "Mobil gezinme" : "Mobile navigation"}
          className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {ui.nav.map((item) => {
              const active = isRouteActive(item.yol);
              return (
                <Link
                  key={item.yol}
                  href={`/${locale}${item.yol}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                      : "text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                  }`}
                >
                  {item.etiket}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
