"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  FolderOpen,
  LayoutGrid,
  Presentation,
  ZoomIn,
} from "lucide-react";
import type { Locale, SunumVerisi } from "@/types/archive";
import { useCaseDrawer } from "./CaseDrawerContext";
import { useImageLightbox } from "./ImageLightboxContext";
import { responsiveImage } from "@/lib/responsive-image";

type ViewMode = "stage" | "grid" | "pdf";

export interface PresentationCaseRef {
  id: string;
  baslik: string;
  donem: string;
}

interface PresentationDeckViewProps {
  sunum: SunumVerisi;
  altPdfUrl: string;
  locale: Locale;
  vakalar: PresentationCaseRef[];
}

export function PresentationDeckView({
  sunum,
  altPdfUrl,
  locale,
  vakalar,
}: PresentationDeckViewProps) {
  const { openCase } = useCaseDrawer();
  const { openLightbox } = useImageLightbox();
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>("stage");

  const slaytlar = sunum.slaytlar;
  const total = slaytlar.length;
  const current = slaytlar[activeIndex] ?? slaytlar[0];

  const vakaMap = useMemo(() => {
    const map = new Map<string, PresentationCaseRef>();
    for (const vaka of vakalar) {
      map.set(vaka.id, vaka);
    }
    return map;
  }, [vakalar]);

  useEffect(() => {
    if (viewMode !== "stage") return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [total, viewMode]);

  if (!current) return null;

  const isDarkSlide = current.tema === "koyu";
  const slideNumStr = String(current.sira).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");

  return (
    <div className="space-y-6">
      {/* Top Action & Mode Switcher Bar */}
      <div className="flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("stage")}
            className={`inline-flex items-center gap-2 rounded px-3.5 py-2 text-xs font-medium transition-colors ${
              viewMode === "stage"
                ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? `İnteraktif Sunum (${total})`
                : `Interactive Deck (${total})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-2 rounded px-3.5 py-2 text-xs font-medium transition-colors ${
              viewMode === "grid"
                ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "tr" ? `Tüm Slaytlar (${total})` : `All ${total} Slides`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("pdf")}
            className={`inline-flex items-center gap-2 rounded px-3.5 py-2 text-xs font-medium transition-colors ${
              viewMode === "pdf"
                ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "tr" ? "PDF Önizleme" : "Embedded PDF"}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={sunum.pdf_url}
            download
            className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? `PDF İndir (TR · ${total} Slayt)`
                : `Download PDF (EN · ${total} Slides)`}
            </span>
          </a>

          <a
            href={altPdfUrl}
            download
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "tr" ? "İngilizce PDF İndir" : "Turkish PDF"}
            </span>
          </a>
        </div>
      </div>

      {/* Mode 1: Interactive Single-Slide Stage */}
      {viewMode === "stage" && (
        <section aria-label={locale === "tr" ? "Aktif slayt" : "Active slide"} className="space-y-4">
          <article
            className={`relative overflow-hidden rounded-lg border shadow-sm transition-colors ${
              isDarkSlide
                ? "border-[#2F2D29] bg-[#141414] text-[#F5F2EB]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
            }`}
          >
            {/* Museum 4-segment top tricolor rule */}
            <div className="grid h-1 w-full grid-cols-4" aria-hidden="true">
              <div className="bg-[#13294B]" />
              <div className="bg-[#2B4C6F]" />
              <div className="bg-[#8C2D2D]" />
              <div className="bg-[#3A5A40]" />
            </div>

            <div className="space-y-6 p-5 sm:p-8 lg:p-10">
              {/* Slide Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-current/15 pb-3.5">
                <span
                  className={`font-mono-code text-[11px] uppercase tracking-wider ${
                    isDarkSlide ? "text-[#D99191]" : "text-[var(--burgundy)]"
                  }`}
                >
                  {current.bolum_etiketi}
                </span>
                <span
                  className={`rounded px-2.5 py-0.5 font-mono-code text-xs font-semibold ${
                    isDarkSlide
                      ? "border border-[#383631] bg-[#1F1F1D] text-[#E8E4DB]"
                      : "bg-[var(--navy-solid)] text-[#F5F2EB]"
                  }`}
                >
                  {slideNumStr} / {totalStr}
                </span>
              </div>

              {/* Title + Subtitle + Metrics */}
              <div className="space-y-3">
                <h2 className="font-serif-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  {current.baslik}
                </h2>
                <p
                  className={`max-w-3xl text-sm leading-relaxed sm:text-base ${
                    isDarkSlide ? "text-[#C9C4BA]" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {current.alt_baslik}
                </p>

                {current.vurgulu_metrikler && current.vurgulu_metrikler.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {current.vurgulu_metrikler.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-full border px-3 py-1 font-mono-code text-[11px] ${
                          isDarkSlide
                            ? "border-[#3A3832] bg-[#1C1C1A] text-[#E6E1D6]"
                            : "border-[var(--border)] bg-[var(--bg)] text-[var(--navy)]"
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Body Split: Points + Optional Visual */}
              <div
                className={`grid gap-6 ${
                  current.gorsel ? "lg:grid-cols-12 lg:items-start" : "grid-cols-1"
                }`}
              >
                <div className={`space-y-3 ${current.gorsel ? "lg:col-span-7" : ""}`}>
                  {current.maddeler.map((item) => (
                    <div
                      key={item.baslik}
                      className={`rounded border-l-[3px] p-4 ${
                        isDarkSlide
                          ? "border border-[#2B2A26] border-l-[#4F7D58] bg-[#1A1A18]"
                          : "border border-[var(--border)] border-l-[var(--navy)] bg-[var(--bg)]"
                      }`}
                    >
                      <h3 className="font-serif-display text-base font-semibold">
                        {item.baslik}
                      </h3>
                      <p
                        className={`mt-1 text-sm leading-relaxed ${
                          isDarkSlide ? "text-[#C8C3B9]" : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {item.aciklama}
                      </p>
                    </div>
                  ))}
                </div>

                {current.gorsel && (
                  <figure
                    className={`overflow-hidden rounded border p-3 lg:col-span-5 ${
                      isDarkSlide
                        ? "border-[#2D2C28] bg-[#1B1B19]"
                        : "border-[var(--border)] bg-[var(--bg)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox({
                          src: current.gorsel!.src,
                          alt: current.gorsel!.alt,
                          caption: current.gorsel!.alt,
                          source: current.alt_not,
                        })
                      }
                      aria-label={
                        locale === "tr"
                          ? `${current.gorsel.alt} — Tam boyutta büyüt`
                          : `${current.gorsel.alt} — Enlarge image`
                      }
                      className="group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded bg-[#EFEBE2] p-2 dark:bg-[#1E1D1A] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
                    >
                      <img
                        {...responsiveImage(current.gorsel.src, "(min-width: 1024px) 50vw, 100vw")}
                        alt={current.gorsel.alt}
                        className="mx-auto max-h-72 w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                      />
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#141311]/75 px-2 py-0.5 font-mono-code text-[10px] text-[#F5F2EB]">
                        <ZoomIn className="h-3 w-3" aria-hidden="true" />
                        <span>{locale === "tr" ? "Büyüt" : "Zoom"}</span>
                      </span>
                    </button>
                    <figcaption
                      className={`mt-2.5 font-mono-code text-[11px] leading-relaxed ${
                        isDarkSlide ? "text-[#ABA59B]" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {current.gorsel.alt}
                    </figcaption>
                  </figure>
                )}
              </div>

              {/* Linked Archive Cases */}
              {current.bagli_vaka_idler.length > 0 && (
                <div className="space-y-2 border-t border-current/15 pt-4">
                  <span
                    className={`block font-mono-code text-[10px] uppercase tracking-wider ${
                      isDarkSlide ? "text-[#ABA59B]" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {locale === "tr"
                      ? "Bu Slaytta Atıf Yapılan Arşiv Dosyaları"
                      : "Archival Dossiers Cited in This Slide"}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {current.bagli_vaka_idler.map((id) => {
                      const vaka = vakaMap.get(id);
                      if (!vaka) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => openCase(id)}
                          className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-left text-xs transition-colors ${
                            isDarkSlide
                              ? "border-[#383631] bg-[#1F1F1D] text-[#E6E1D6] hover:border-[#6A8E73]"
                              : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--navy)] hover:text-[var(--navy)]"
                          }`}
                        >
                          <FolderOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>{vaka.baslik}</span>
                          <span className="font-mono-code text-[10px] opacity-70">
                            ({vaka.donem})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Slide Footer Note */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-t border-current/15 pt-3 font-mono-code text-[11px] ${
                  isDarkSlide ? "text-[#A7A196]" : "text-[var(--ink-muted)]"
                }`}
              >
                <span>{current.alt_not}</span>
                {!current.alt_not.includes("hafiza.saglikhakki.net") && (
                  <span>hafiza.saglikhakki.net</span>
                )}
              </div>
            </div>
          </article>

          {/* Navigation Controls & 01..16 Pill Bar */}
          <div className="flex flex-col gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>{locale === "tr" ? "Önceki" : "Previous"}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
              >
                <span>{locale === "tr" ? "Sonraki" : "Next"}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {slaytlar.map((slayt, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slayt.sira}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={
                      locale === "tr"
                        ? `Slayt ${slayt.sira}: ${slayt.baslik}`
                        : `Slide ${slayt.sira}: ${slayt.baslik}`
                    }
                    className={`h-7 min-w-[2rem] rounded px-1.5 font-mono-code text-xs font-medium transition-colors ${
                      active
                        ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                        : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {String(slayt.sira).padStart(2, "0")}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Mode 2: All 16 Slides Overview */}
      {viewMode === "grid" && (
        <section
          aria-label={locale === "tr" ? "Tüm slaytların özeti" : "All slides overview"}
          className="grid gap-4 md:grid-cols-2"
        >
          {slaytlar.map((slayt, idx) => (
            <article
              key={slayt.sira}
              className="flex flex-col justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--burgundy)]">
                    {slayt.bolum_etiketi}
                  </span>
                  <span className="rounded bg-[var(--navy-solid)] px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[#F5F2EB]">
                    {String(slayt.sira).padStart(2, "0")} / {totalStr}
                  </span>
                </div>

                <h3 className="font-serif-display text-lg font-semibold leading-snug text-[var(--ink)]">
                  {slayt.baslik}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  {slayt.alt_baslik}
                </p>

                <ul className="space-y-1.5 border-l-2 border-[var(--border)] pl-3 text-xs text-[var(--ink-muted)]">
                  {slayt.maddeler.map((m) => (
                    <li key={m.baslik}>
                      <span className="font-semibold text-[var(--ink)]">{m.baslik}: </span>
                      <span>{m.aciklama}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setViewMode("stage");
                  }}
                  className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
                >
                  <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locale === "tr" ? "Bu Slayta Git" : "Open Slide"}</span>
                </button>

                <div className="flex flex-wrap gap-1.5">
                  {slayt.bagli_vaka_idler.slice(0, 2).map((id) => {
                    const vaka = vakaMap.get(id);
                    if (!vaka) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => openCase(id)}
                        className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 font-mono-code text-[10px] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
                      >
                        {vaka.donem} · {locale === "tr" ? "Dosya" : "Case"}
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Mode 3: Embedded Desktop PDF Viewer + Mobile Fallback */}
      {viewMode === "pdf" && (
        <section
          aria-label={locale === "tr" ? "Gömülü PDF sunum" : "Embedded PDF presentation"}
          className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6"
        >
          <div className="hidden md:block">
            <object
              data={`${sunum.pdf_url}#view=FitH`}
              type="application/pdf"
              className="h-[740px] w-full rounded border border-[var(--border)] bg-[var(--bg)]"
            >
              <div className="flex flex-col items-center justify-center gap-4 p-10 text-center">
                <p className="text-sm text-[var(--ink-muted)]">
                  {locale === "tr"
                    ? "Tarayıcınız gömülü PDF görüntülemeyi desteklemiyor."
                    : "Your browser does not support inline PDF rendering."}
                </p>
                <a
                  href={sunum.pdf_url}
                  download
                  className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2 text-xs font-medium text-[#F5F2EB]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{locale === "tr" ? "PDF Dosyasını İndir" : "Download PDF File"}</span>
                </a>
              </div>
            </object>
          </div>

          <div className="space-y-4 md:hidden">
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Mobil tarayıcılarda gömülü PDF önizlemesi yerine tam ekran PDF indirme veya İnteraktif Sunum sekmesi önerilir."
                : "On mobile browsers, download the full-resolution PDF below or use the Interactive Deck tab for responsive slide viewing."}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={sunum.pdf_url}
                download
                className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2.5 text-xs font-medium text-[#F5F2EB]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "tr" ? "PDF Dosyasını İndir" : "Download PDF"}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setViewMode("stage")}
                className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-medium text-[var(--ink)]"
              >
                <Presentation className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "tr" ? "İnteraktif Slaytlara Dön" : "Back to Interactive Slides"}
                </span>
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
