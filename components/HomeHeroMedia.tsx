"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/types/archive";
import { useCaseDrawer } from "./CaseDrawerContext";

interface FeaturedClip {
  caseId: string;
  src: string;
  year: string;
  titleTr: string;
  titleEn: string;
}

const FEATURED_CLIPS: FeaturedClip[] = [
  {
    caseId: "dr-safiye-ali-direnis-1923",
    src: "/archive-media/safiye-ali-sut-damlasi.png",
    year: "1923",
    titleTr: "Dr. Safiye Ali — Süt Damlası",
    titleEn: "Dr. Safiye Ali — Süt Damlası",
  },
  {
    caseId: "cuzzam-damgalamasi-ve-turkan-saylan-1976",
    src: "/archive-media/turkan-saylan-portrait.jpg",
    year: "1976",
    titleTr: "Prof. Dr. Türkan Saylan",
    titleEn: "Prof. Dr. Türkan Saylan",
  },
  {
    caseId: "talidomid-ve-frances-kelsey-1957",
    src: "/archive-media/frances-kelsey-fda-1962.jpg",
    year: "1962",
    titleTr: "Dr. Frances Kelsey (FDA)",
    titleEn: "Dr. Frances Kelsey (FDA)",
  },
  {
    caseId: "antik-cag-beden-hiyerarsisi",
    src: "/archive-media/hammurabi-louvre.jpg",
    year: "~MÖ 1750",
    titleTr: "Hammurabi Kanunları",
    titleEn: "Code of Hammurabi",
  },
];

export function HomeHeroMedia({ locale }: { locale: Locale }) {
  const { openCase } = useCaseDrawer();

  return (
    <div className="space-y-3">
      {/* Bespoke Editorial Museum Plate */}
      <figure className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg)] shadow-sm">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5F2EB]">
          <img
            src="/archive-media/hero-editorial-plate.png"
            alt={
              locale === "tr"
                ? "Terazi, arşiv defteri, boş müze çerçevesi ve mikroskobu gösteren müze gravürü"
                : "Museum engraving depicting balance scale, archival ledger, empty museum frame, and microscope"
            }
            className="h-full w-full object-cover"
          />
        </div>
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
        {FEATURED_CLIPS.map((clip) => (
          <button
            key={clip.caseId}
            type="button"
            onClick={() => openCase(clip.caseId)}
            className="group flex items-center gap-2.5 rounded border border-[var(--border)] bg-[var(--bg)] p-2 text-left transition-colors hover:border-[var(--navy)]"
          >
            <div className="h-14 w-16 shrink-0 overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-muted)]">
              <img
                src={clip.src}
                alt={locale === "tr" ? clip.titleTr : clip.titleEn}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1 font-mono-code text-[10px] text-[var(--ink-muted)]">
                <span>{clip.year}</span>
                <ArrowUpRight
                  className="h-3 w-3 shrink-0 text-[var(--navy)] opacity-75 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-0.5 truncate text-xs font-medium text-[var(--ink)] group-hover:text-[var(--navy)]">
                {locale === "tr" ? clip.titleTr : clip.titleEn}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
