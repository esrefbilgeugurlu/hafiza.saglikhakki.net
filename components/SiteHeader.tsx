"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Download, Menu, Moon, Search, Sun, X } from "lucide-react";
import type { Locale } from "@/types/archive";
import type { SiteConfig, UiStrings } from "@/lib/archive-data";
import { BrandMark } from "./BrandMark";
import { SiteSearchModal } from "./SiteSearchModal";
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
      className="inline-flex h-8 shrink-0 items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono-code text-xs font-medium tracking-wide transition-colors hover:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]"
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
  const [searchOpen, setSearchOpen] = useState(false);

  const projectTitle = siteConfig.proje.kisa_ad[locale];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isRouteActive = (yol: string) => {
    const full = `/${locale}${yol}`;
    if (yol === "") {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  const pdfHref =
    locale === "tr"
      ? "/sunum/tibbin-hafizasi-sunum-tr.pdf"
      : "/sunum/memory-of-medicine-deck-en.pdf";

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      {/* Top 3-stripe editorial archival bar: SH Navy, Oxide Burgundy, Resistance Green */}
      <div className="grid h-1 w-full grid-cols-3">
        <div className="bg-[#13294B]" />
        <div className="bg-[#8C2D2D]" />
        <div className="bg-[#3A5A40]" />
      </div>

      {/* Row 1: Uncrowded Editorial Masthead */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-2.5 py-2 min-[420px]:gap-2.5 min-[420px]:px-3.5 min-[420px]:py-2.5 sm:px-6 sm:py-3">
        <Link
          href={`/${locale}`}
          className="group flex min-w-0 shrink items-center gap-2 min-[420px]:gap-3 sm:shrink-0 sm:gap-3.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--navy)] focus-visible:ring-offset-2"
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform group-hover:scale-[1.03] min-[420px]:h-11 min-[420px]:w-11 sm:h-14 sm:w-14" />
          <div className="min-w-0 leading-none">
            <span className="block truncate whitespace-nowrap font-serif-display text-[13.5px] font-semibold leading-tight tracking-tight text-[var(--ink)] min-[380px]:text-[14.5px] min-[420px]:text-[17px] sm:text-xl">
              {projectTitle}
            </span>
            <span className="hidden font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-muted)] sm:block">
              {locale === "tr"
                ? "Sağlık Hakkı Derneği · Dijital Hafıza Arşivi"
                : "Health Right Association · Digital Archive"}
            </span>
          </div>
        </Link>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1 min-[420px]:gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={locale === "tr" ? "Arşivde ara" : "Search archive"}
            title={locale === "tr" ? "Arşivde ara (⌘K / Ctrl+K)" : "Search archive (⌘K / Ctrl+K)"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-0 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--navy)] hover:text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)] sm:w-auto sm:px-2.5"
          >
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              {locale === "tr" ? "Ara" : "Search"}
            </span>
            <kbd className="hidden rounded border border-[var(--border)] bg-[var(--bg)] px-1 font-mono-code text-[10px] text-[var(--ink-muted)] xl:inline">
              ⌘K
            </kbd>
          </button>

          <Link
            href={`/${locale}/gizlilik`}
            className={`hidden items-center rounded border px-2.5 py-1.5 text-xs font-medium transition-colors md:inline-flex ${
              isRouteActive("/gizlilik")
                ? "border-[var(--navy-solid)] bg-[var(--navy-solid)] text-[#F5F2EB]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
            }`}
          >
            {locale === "tr" ? "Künye & Gizlilik" : "Colophon & Privacy"}
          </Link>

          <Suspense
            fallback={
              <span className="inline-flex h-8 items-center rounded border border-[var(--border)] px-2 font-mono-code text-[11px] min-[420px]:px-2.5 min-[420px]:text-xs">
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
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]"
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
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] min-[420px]:px-2 sm:px-2.5 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden min-[440px]:inline">
              {locale === "tr" ? "Menü" : "Menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Row 2: Dedicated Clean Desktop Navigation Rail */}
      <div className="hidden border-t border-[var(--border)]/80 bg-[var(--surface)]/80 lg:block">
        <nav
          aria-label={locale === "tr" ? "Ana gezinme" : "Main navigation"}
          className="mx-auto flex max-w-6xl items-center justify-between gap-1 px-6 py-1.5"
        >
          {ui.nav.map((item) => {
            const active = isRouteActive(item.yol);
            return (
              <Link
                key={item.yol}
                href={`/${locale}${item.yol}`}
                className={`whitespace-nowrap rounded px-3 py-1.5 text-[13px] font-medium transition-colors ${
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
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label={locale === "tr" ? "Mobil gezinme" : "Mobile navigation"}
          className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-lg lg:hidden"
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

            <div className="my-2 border-t border-[var(--border)]" />

            <Link
              href={`/${locale}/gizlilik`}
              onClick={() => setMobileOpen(false)}
              className={`rounded px-3 py-2 text-sm font-medium transition-colors ${
                isRouteActive("/gizlilik")
                  ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                  : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {locale === "tr"
                ? "Künye, Amaç & Gizlilik"
                : "Purpose, Colophon & Privacy"}
            </Link>

            <a
              href={pdfHref}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded border border-[var(--navy)]/35 bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--navy)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "Proje Sunumunu İndir (PDF · 20 Slayt)"
                  : "Download Presentation (PDF · 20 Slides)"}
              </span>
            </a>
          </div>
        </nav>
      )}

      <SiteSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
