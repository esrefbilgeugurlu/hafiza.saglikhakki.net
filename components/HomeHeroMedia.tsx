"use client";

import React from "react";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import type { Locale } from "@/types/archive";
import { getMediaFraming } from "@/lib/media-framing";
import { useCaseDrawer } from "./CaseDrawerContext";
import { useImageLightbox } from "./ImageLightboxContext";
import { responsiveImage } from "@/lib/responsive-image";

interface FeaturedClip {
  caseId: string;
  src: string;
  yearTr: string;
  yearEn: string;
  titleTr: string;
  titleEn: string;
}

const FEATURED_CLIPS: FeaturedClip[] = [
  {
    caseId: "dr-safiye-ali-direnis-1923",
    src: "/archive-media/safiye-ali-sut-damlasi.webp",
    yearTr: "1920'ler",
    yearEn: "1920s",
    titleTr: "Dr. Safiye Ali — Süt Damlası",
    titleEn: "Dr. Safiye Ali — Süt Damlası (Milk Drop Clinic)",
  },
  {
    caseId: "cuzzam-damgalamasi-ve-turkan-saylan-1976",
    src: "/archive-media/turkan-saylan-portrait.jpg",
    yearTr: "2018 (Anıt Heykel)",
    yearEn: "2018 (Memorial)",
    titleTr: "Prof. Dr. Türkan Saylan",
    titleEn: "Prof. Dr. Türkan Saylan",
  },
  {
    caseId: "talidomid-ve-frances-kelsey-1957",
    src: "/archive-media/frances-kelsey-fda-1962.jpg",
    yearTr: "1962",
    yearEn: "1962",
    titleTr: "Dr. Frances Kelsey (FDA)",
    titleEn: "Dr. Frances Kelsey (FDA)",
  },
  {
    caseId: "antik-cag-beden-hiyerarsisi",
    src: "/archive-media/hammurabi-louvre.jpg",
    yearTr: "MÖ ~1750",
    yearEn: "c. 1750 BCE",
    titleTr: "Hammurabi Kanunları",
    titleEn: "Code of Hammurabi",
  },
];

export function HomeHeroMedia({ locale }: { locale: Locale }) {
  const { openCase } = useCaseDrawer();
  const { openLightbox } = useImageLightbox();

  const heroAlt =
    locale === "tr"
      ? "Terazi, arşiv defteri, boş müze çerçevesi ve mikroskobu gösteren müze gravürü"
      : "Museum engraving depicting balance scale, archival ledger, empty museum frame, and microscope";

  return (
    <div className="space-y-3">
      {/* Bespoke Editorial Museum Plate */}
      <figure className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg)] shadow-sm">
        <button
          type="button"
          onClick={() =>
            openLightbox({
              src: "/archive-media/hero-editorial-plate.webp",
              alt: heroAlt,
              caption: heroAlt,
              source:
                locale === "tr"
                  ? "Editoryal İllüstrasyon (Temsilî · Tıbbın Hafızası)"
                  : "Editorial Illustration (Conceptual · Memory of Medicine)",
              year: "CC BY-NC-SA 4.0",
            })
          }
          aria-label={
            locale === "tr"
              ? `${heroAlt} — Tam boyutta büyüt`
              : `${heroAlt} — Enlarge image`
          }
          className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-[#F5F2EB] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
        >
          <img
            {...responsiveImage("/archive-media/hero-editorial-plate.webp", "(min-width: 1024px) 50vw, 100vw")}
            alt={heroAlt}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#141311]/75 px-2 py-0.5 font-mono-code text-[10px] text-[#F5F2EB] opacity-90 transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-3 w-3" aria-hidden="true" />
            <span>{locale === "tr" ? "Büyüt" : "Zoom"}</span>
          </span>
        </button>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface-muted)]/60 px-3.5 py-2 font-mono-code text-[11px] text-[var(--ink-muted)]">
          <span>
            {locale === "tr"
              ? "Hukuk · Arşiv · Adsızlık · Bilim"
              : "Law · Archive · Erasure · Science"}
          </span>
          <span>{locale === "tr" ? "MÖ 1750 — Günümüz" : "1750 BCE — Present"}</span>
        </figcaption>
      </figure>

      {/* 4 Clickable Archival Document Thumbnails */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {FEATURED_CLIPS.map((clip) => {
          const framing = getMediaFraming(clip.src);
          return (
            <button
              key={clip.caseId}
              type="button"
              onClick={() => openCase(clip.caseId)}
              className="group flex items-center gap-2.5 rounded border border-[var(--border)] bg-[var(--bg)] p-2 text-left transition-colors hover:border-[var(--navy)]"
            >
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-sm border border-[var(--border)] bg-[#EFEBE2] dark:bg-[#1E1D1A]">
                <img
                  {...responsiveImage(clip.src, "80px")}
                  alt={locale === "tr" ? clip.titleTr : clip.titleEn}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: framing.focalPoint }}
                  className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                    framing.cardFit === "contain"
                      ? "object-contain p-1"
                      : "object-cover"
                  }`}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1 font-mono-code text-[10px] text-[var(--ink-muted)]">
                  <span>{locale === "tr" ? clip.yearTr : clip.yearEn}</span>
                  <ArrowUpRight
                    className="h-3 w-3 shrink-0 text-[var(--navy)] opacity-75 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-0.5 line-clamp-2 text-xs font-medium leading-snug text-[var(--ink)] group-hover:text-[var(--navy)]">
                  {locale === "tr" ? clip.titleTr : clip.titleEn}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
