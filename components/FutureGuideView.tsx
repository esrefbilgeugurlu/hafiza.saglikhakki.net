"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Download, Presentation, Printer, ShieldCheck, ZoomIn } from "lucide-react";
import Link from "next/link";
import type { GelecekRehberVerisi, Locale } from "@/types/archive";
import type { UiStrings } from "@/lib/archive-data";
import { useImageLightbox } from "./ImageLightboxContext";
import { responsiveImage } from "@/lib/responsive-image";

function RelatedCaseChips({
  ids,
  caseTitles,
  locale,
  className = "",
}: {
  ids?: string[];
  caseTitles: Record<string, string>;
  locale: Locale;
  className?: string;
}) {
  if (!ids || ids.length === 0) return null;
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
        {locale === "tr" ? "İlgili dosyalar:" : "Related dossiers:"}
      </span>
      {ids.map((id) => (
        <Link
          key={id}
          href={`/${locale}/atlas/${id}`}
          className="inline-flex items-center gap-1 rounded border border-[var(--navy)]/30 bg-[var(--bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
        >
          <span>{caseTitles[id] ?? id}</span>
          <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

export function FutureGuideView({
  data,
  locale,
  ui,
  slideCount = 20,
  caseTitles = {},
}: {
  data: GelecekRehberVerisi;
  locale: Locale;
  ui: UiStrings;
  slideCount?: number;
  caseTitles?: Record<string, string>;
}) {
  const { openLightbox } = useImageLightbox();
  return (
    <div className="space-y-12">
      {/* Manifesto Summary with Bespoke Engraving */}
      <section className="print-hide-when-card grid gap-6 rounded-md border-l-4 border-l-[var(--navy)] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
            {locale === "tr"
              ? "BİLİM YANLISI ELEŞTİREL ÇERÇEVE · ANA MESAJ"
              : "PRO-SCIENCE CRITICAL FRAMEWORK · CORE MESSAGE"}
          </div>
          <p className="mt-3 font-serif-display text-xl leading-relaxed text-[var(--ink)] sm:text-2xl">
            {data.manifesto_ozet}
          </p>
          <div className="mt-4">
            <Link
              href={`/${locale}/atlas`}
              className="inline-flex items-center gap-1.5 font-mono-code text-xs font-medium text-[var(--navy)] hover:underline"
            >
              <span>
                {locale === "tr"
                  ? "Tüm vakaları Zaman & Mekân Atlası'nda incele"
                  : "Explore all documented cases in the Atlas"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <figure className="overflow-hidden rounded border border-[var(--border)] bg-[#F5F2EB] lg:col-span-5">
          <button
            type="button"
            onClick={() =>
              openLightbox({
                src: "/archive-media/plate-main-message-bridge.webp",
                alt:
                  locale === "tr"
                    ? "Sömürü ve dışlanma hafızasından adil ve kapsayıcı tıbba köprü kuran müze gravürü"
                    : "Museum engraving bridging historical exploitation and exclusion toward inclusive healthcare",
                caption:
                  locale === "tr"
                    ? "Sömürü ve Dışlanma Hafızasından Çok Paydaşlı Adil Tıbba"
                    : "From Memory of Exploitation & Exclusion to Equitable Medicine",
                source:
                  locale === "tr"
                    ? "Editoryal İllüstrasyon (Temsilî · Tıbbın Hafızası)"
                    : "Editorial Illustration (Conceptual · Memory of Medicine)",
                year: "CC BY-NC-SA 4.0",
              })
            }
            aria-label={
              locale === "tr"
                ? "Müze gravürünü tam boyutta büyüt"
                : "Enlarge museum plate"
            }
            className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
          >
            <img
              {...responsiveImage("/archive-media/plate-main-message-bridge.webp", "(min-width: 1024px) 50vw, 100vw")}
              loading="lazy"
              decoding="async"
              alt={
                locale === "tr"
                  ? "Sömürü ve dışlanma hafızasından adil ve kapsayıcı tıbba köprü kuran müze gravürü"
                  : "Museum engraving bridging historical exploitation and exclusion toward inclusive healthcare"
              }
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#141311]/75 px-2 py-0.5 font-mono-code text-[10px] text-[#F5F2EB]">
              <ZoomIn className="h-3 w-3" aria-hidden="true" />
              <span>{locale === "tr" ? "Büyüt" : "Zoom"}</span>
            </span>
          </button>
        </figure>
      </section>

      {/* Exploitation vs Exclusion Bridge */}
      <section className="print-hide-when-card space-y-4">
        <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
          {locale === "tr"
            ? "Sömürü mü, Dışlanma mı? İkili Tarihsel Asimetri"
            : "Exploitation or Exclusion? A Dual Historical Asymmetry"}
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {data.dislanma_vs_somuru_koprusu.map((item, idx) => (
            <article
              key={idx}
              className="flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div>
                <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--burgundy)]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif-display text-xl font-semibold text-[var(--ink)]">
                  {item.baslik}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]/90">
                  {item.aciklama}
                </p>

                <div className="mt-4 rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs leading-relaxed">
                  <span className="font-mono-code font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {locale === "tr" ? "Tarihsel Örnek: " : "Historical Pattern: "}
                  </span>
                  <span>{item.tarihsel_ornek}</span>
                </div>
                <RelatedCaseChips ids={item.bagli_vaka_idler} caseTitles={caseTitles} locale={locale} className="mt-3" />
              </div>

              <div className="mt-4 rounded border border-[var(--green)]/35 bg-[var(--green)]/5 p-3.5 text-xs leading-relaxed">
                <span className="font-mono-code font-semibold uppercase tracking-wider text-[var(--green)]">
                  {locale === "tr"
                    ? "Güncel Çözüm İlkesi: "
                    : "Contemporary Principle: "}
                </span>
                <span>{item.guncel_cozum_ilkesi}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4-Stakeholder Agenda */}
      <section className="print-hide-when-card space-y-4">
        <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
          {locale === "tr"
            ? "Çok Paydaşlı Adil Tıp Gündemi"
            : "Multi-Stakeholder Equitable Healthcare Agenda"}
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {data.cok_paydasli_gundem.map((row, idx) => (
            <article
              key={idx}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                {row.paydas}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink)]">
                {row.temel_sorumluluk}
              </p>
              <div className="mt-4 border-t border-[var(--border)] pt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
                <span className="font-mono-code font-semibold text-[var(--green)]">
                  {locale === "tr" ? "Somut İyi Örnek: " : "Concrete Benchmark: "}
                </span>
                <span>{row.somut_iyi_ornek}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Printable 5 Informed Consent Questions Card */}
      <section className="print-only-card rounded-md border-2 border-[var(--navy)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "GENÇLER VE HASTALAR İÇİN CEP KARTI"
                  : "POCKET GUIDE FOR YOUTH & PATIENTS"}
              </span>
            </div>
            <h2 className="mt-2 font-serif-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
              {locale === "tr"
                ? "Aydınlatılmış Onam İçin 5 Temel Soru"
                : "5 Essential Questions for Informed Consent"}
            </h2>
            <p className="mt-1 font-mono-code text-xs text-[var(--ink-muted)]">
              hafiza.saglikhakki.net ·{" "}
              {locale === "tr"
                ? "Sağlık Hakkı Derneği"
                : "Health Right Association"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{ui.labels.print_consent_card}</span>
          </button>
        </div>

        <ol className="mt-6 space-y-4">
          {data.gencler_icin_onam_rehberi.map((q) => (
            <li
              key={q.sira}
              className="rounded border border-[var(--border)] bg-[var(--bg)] p-4"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--navy-solid)] font-mono-code text-xs font-bold text-[#F5F2EB]"
                >
                  {q.sira}
                </span>
                <div>
                  <h3 className="font-serif-display text-lg font-semibold leading-snug text-[var(--ink)]">
                    {q.soru}
                  </h3>
                  <p className="mt-1.5 flex items-start gap-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--green)]"
                      aria-hidden="true"
                    />
                    <span>{q.neden_onemli}</span>
                  </p>
                  <RelatedCaseChips ids={q.bagli_vaka_idler} caseTitles={caseTitles} locale={locale} className="no-print mt-2" />
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 border-t border-[var(--border)] pt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Not: Bu kart eğitim, bilgilendirme ve hak farkındalığı amaçlıdır; tıbbi tanı, tedavi veya bireysel hukuki danışmanlık yerine geçmez."
            : "Note: This pocket guide is provided for educational and rights-awareness purposes only and does not substitute for medical diagnosis or individual legal advice."}
        </p>
      </section>

      {/* Downloadable Workshop & Briefing Presentation Card */}
      <section className="print-hide-when-card rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl space-y-1.5">
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--navy)]">
              {locale === "tr"
                ? `EĞİTİM & SUNUM MATERYALİ · ${slideCount} SLAYT`
                : `EDUCATIONAL & BRIEFING DECK · ${slideCount} SLIDES`}
            </span>
            <h2 className="font-serif-display text-xl font-semibold text-[var(--ink)]">
              {locale === "tr"
                ? "Tıbbın Hafızası — PDF Sunum Dosyaları (TR & EN)"
                : "Memory of Medicine — PDF Presentation Decks (TR & EN)"}
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              {locale === "tr"
                ? `Gençlik atölyelerinde, derslerde ve sivil toplum sunumlarında doğrudan kullanabileceğiniz ${slideCount} slaytlık Türkçe ve İngilizce sunumu görüntüleyin veya PDF olarak indirin.`
                : `Browse online or download the ${slideCount}-slide Turkish and English presentation decks designed for youth workshops, classrooms, and civil-society briefings.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/${locale}/sunum`}
              className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
            >
              <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === "tr" ? "Sunumu Aç" : "Open Deck"}</span>
            </Link>
            <a
              href="/sunum/tibbin-hafizasi-sunum-tr.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>TR PDF</span>
            </a>
            <a
              href="/sunum/memory-of-medicine-deck-en.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>EN PDF</span>
            </a>
            <a
              href="/sunum/tibbin-hafizasi-egitmen-kilavuzu-tr.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded border border-[var(--burgundy)]/40 bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--burgundy)] transition-colors hover:bg-[var(--burgundy)] hover:text-[#F5F2EB]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "tr" ? "Eğitmen Kılavuzu (TR PDF)" : "Facilitator Guide (TR PDF)"}
              </span>
            </a>
            <a
              href="/sunum/memory-of-medicine-facilitator-guide-en.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded border border-[var(--navy)]/40 bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "tr" ? "Eğitmen Kılavuzu (EN PDF)" : "Facilitator Guide (EN PDF)"}
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
