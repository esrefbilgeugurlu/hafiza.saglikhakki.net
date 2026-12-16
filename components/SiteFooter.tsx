"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Mail, ShieldCheck } from "lucide-react";
import type { Locale } from "@/types/archive";
import type { SiteConfig, UiStrings } from "@/lib/archive-data";
import { BrandMark } from "./BrandMark";
import { CopyEmailButton } from "./CopyEmailButton";
import { useTheme } from "./ThemeProvider";

export function SiteFooter({
  locale,
  ui,
  siteConfig,
}: {
  locale: Locale;
  ui: UiStrings;
  siteConfig: SiteConfig;
}) {
  const { theme, mounted } = useTheme();
  const org = siteConfig.kurumsal_kimlik.yurutucu_kurum;
  const program = siteConfig.kurumsal_kimlik.program_ve_destek;
  const license = siteConfig.kurumsal_kimlik.lisans;

  const shLogoSrc =
    mounted && theme === "dark" ? org.logo_koyu_zemin : org.logo_acik_zemin;

  return (
    <footer className="no-print mt-12 border-t border-[var(--border)] bg-[var(--surface)] sm:mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Partner & Lead Organization Logos */}
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-6 sm:gap-6 sm:pb-8 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-4 sm:gap-7">
            <a
              href={org.web}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center py-1 transition-opacity hover:opacity-85"
              title={org.ad[locale]}
            >
              <img
                src={shLogoSrc}
                alt={org.alt_metin[locale]}
                className="h-7 w-auto object-contain sm:h-9"
              />
            </a>

            <span
              className="hidden h-8 w-px bg-[var(--border)] sm:inline-block"
              aria-hidden="true"
            />

            <a
              href={program.kurum_web}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center py-1 transition-opacity hover:opacity-85"
              title={program.kurum_adi[locale]}
            >
              <img
                src={program.logo_hafiza_ve_genclik_yerel}
                alt={`${program.kurum_adi[locale]} — ${program.program_adi[locale]}`}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto object-contain sm:h-14 dark:invert dark:opacity-90"
              />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs sm:flex sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${org.eposta}?subject=${encodeURIComponent(
                locale === "tr"
                  ? "Tıbbın Hafızası — Kaynak Önerisi / Düzeltme"
                  : "Memory of Medicine — Source Suggestion / Correction"
              )}`}
              className="inline-flex items-center justify-center gap-1.5 rounded border border-[var(--navy)]/40 bg-[var(--bg)] px-3 py-1.5 font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.labels.suggest_correction}</span>
            </a>

            <Link
              href={`/${locale}/gizlilik`}
              className="inline-flex items-center justify-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.labels.privacy_link}</span>
            </Link>

            <CopyEmailButton
              locale={locale}
              email={org.eposta}
              className="col-span-2 sm:col-auto"
            />
          </div>
        </div>

        {/* Quick Gallery Links */}
        <nav
          aria-label={locale === "tr" ? "Alt gezinme" : "Footer navigation"}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--border)] py-4 text-xs text-[var(--ink-muted)]"
        >
          <Link
            href={`/${locale}`}
            className="mr-1 inline-flex items-center gap-2.5 font-serif-display text-sm font-semibold text-[var(--ink)] hover:text-[var(--navy)]"
          >
            <BrandMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
            <span>{siteConfig.proje.kisa_ad[locale]}</span>
          </Link>
          <span className="hidden h-4 w-px bg-[var(--border)] md:inline-block" aria-hidden="true" />
          <div className="hidden md:contents">
            {ui.nav.map((item) => (
              <Link
                key={item.yol}
                href={`/${locale}${item.yol}`}
                className="py-1 hover:text-[var(--navy)] hover:underline"
              >
                {item.etiket}
              </Link>
            ))}
            <Link
              href={`/${locale}/gizlilik`}
              className="py-1 hover:text-[var(--navy)] hover:underline"
            >
              {ui.labels.colophon_link}
            </Link>
          </div>
        </nav>

        {/* Disclaimer & Metadata Row */}
        <div className="mt-6 grid gap-6 md:grid-cols-3 md:items-start">
          <p className="text-xs leading-relaxed text-[var(--ink-muted)] md:col-span-2">
            {program.footer_destek_notu[locale]}{" "}
            {locale === "tr"
              ? "Arşiv fotoğrafları ve belge tıpkıbasımları kendi özgün telif veya açık lisans koşullarına tabidir."
              : "Archival photographs and document facsimiles remain subject to their individual licensing terms."}
          </p>

          <div className="flex flex-col gap-2 text-xs text-[var(--ink-muted)] md:items-end">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={org.web}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--navy)]"
              >
                <span>saglikhakki.net</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={program.kurum_web}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--navy)]"
              >
                <span>hakikatadalethafiza.org</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={program.program_web}
                target="_blank"
                rel="noopener noreferrer"
                title="hafizavegenclik.org"
                className="inline-flex items-center gap-1 hover:text-[var(--navy)]"
              >
                <span>
                  {locale === "tr"
                    ? "Hafıza ve Gençlik Programı"
                    : "Memory and Youth Program"}
                </span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
              <a
                href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[var(--border)] px-2 py-0.5 hover:border-[var(--navy)] hover:text-[var(--navy)]"
              >
                {license}
              </a>
              <Link
                href={`/${locale}/gizlilik`}
                className="hidden hover:text-[var(--navy)] sm:inline"
              >
                {ui.labels.colophon_link}
              </Link>
            </div>
            <div className="font-mono-code text-[10px] text-[var(--ink-muted)]/85">
              {locale === "tr"
                ? `Sürüm ${siteConfig.proje.surum} · Son güncelleme: ${siteConfig.proje.son_guncelleme.tr}`
                : `Version ${siteConfig.proje.surum} · Last updated: ${siteConfig.proje.son_guncelleme.en}`}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
