"use client";

import React from "react";
import { ZoomIn } from "lucide-react";
import { useImageLightbox } from "./ImageLightboxContext";
import { formatMediaDateLabel, formatMediaLicense } from "@/lib/archive-data";
import type { Locale } from "@/types/archive";
import { responsiveImage } from "@/lib/responsive-image";

export function ZoomableArchiveFigure({
  src,
  alt,
  caption,
  source,
  year,
  license,
  locale,
}: {
  src: string;
  alt: string;
  caption: string;
  source: string;
  year: string;
  license: string;
  locale: Locale;
}) {
  const { openLightbox } = useImageLightbox();

  return (
    <figure className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)]">
      <button
        type="button"
        onClick={() =>
          openLightbox({
            src,
            alt,
            caption,
            source,
            year,
            license,
          })
        }
        aria-label={
          locale === "tr"
            ? `${caption} — Tam boyutta büyüt`
            : `${caption} — Enlarge image`
        }
        className="group relative flex w-full cursor-zoom-in items-center justify-center bg-[#EFEBE2] p-3 sm:p-5 dark:bg-[#1E1D1A] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
      >
        <img
          {...responsiveImage(src, "(min-width: 1024px) 768px, 100vw", { minOriginalWidth: 768 })}
          alt={alt}
          className="max-h-[420px] w-auto max-w-full rounded-sm object-contain transition-transform duration-200 group-hover:scale-[1.01]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded bg-[#141311]/80 px-2.5 py-1 font-mono-code text-[11px] font-medium text-[#F5F2EB] transition-colors group-hover:bg-[#13294B]">
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{locale === "tr" ? "Tam Boyut İncele" : "Enlarge Plate"}</span>
        </span>
      </button>
      <figcaption className="space-y-1 border-t border-[var(--border)] p-3.5 text-xs">
        <p className="leading-relaxed text-[var(--ink)]">{caption}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[10px] text-[var(--ink-muted)]">
          <span>{source}</span>
          <span>
            {formatMediaDateLabel(year, source, locale)} · {formatMediaLicense(license, locale)}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
