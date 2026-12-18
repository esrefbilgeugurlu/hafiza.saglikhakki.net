"use client";

import React from "react";
import { ZoomIn } from "lucide-react";
import type { BirincilBelgeKaydi, Locale } from "@/types/archive";
import { formatMediaLicense } from "@/lib/archive-data";
import { useImageLightbox } from "./ImageLightboxContext";
import { responsiveImage } from "@/lib/responsive-image";

/**
 * Clickable parchment-framed primary document facsimile thumbnail that opens the zoomable lightbox.
 */
export function PrimaryDocFacsimileButton({
  doc,
  locale,
  compact = false,
}: {
  doc: BirincilBelgeKaydi;
  locale: Locale;
  compact?: boolean;
}) {
  const { openLightbox } = useImageLightbox();
  if (!doc.faksimile) return null;

  const { src, alt, sayfa_etiketi, kaynak, lisans, buton_etiketi } = doc.faksimile;
  const localizedLicense = formatMediaLicense(lisans, locale);
  const buttonText =
    buton_etiketi ?? (locale === "tr" ? "Tıpkıbasımı Büyüt" : "Zoom Facsimile");

  return (
    <figure className="overflow-hidden rounded border border-[var(--border)] bg-[var(--bg)] p-2">
      <button
        type="button"
        onClick={() =>
          openLightbox({
            src,
            alt,
            caption: `${doc.baslik} — ${sayfa_etiketi}`,
            source: kaynak,
            license: localizedLicense,
          })
        }
        aria-label={`${doc.baslik} (${sayfa_etiketi}) — ${buttonText}`}
        className="group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded bg-[#EFEBE2] p-1.5 dark:bg-[#1E1D1A] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
      >
        <img
          {...responsiveImage(src, "(min-width: 768px) 50vw, 100vw")}
          alt={alt}
          loading="lazy"
          className={`mx-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.01] ${
            compact ? "max-h-44" : "max-h-56"
          }`}
        />
        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#141311]/80 px-2 py-0.5 font-mono-code text-[10px] text-[#F5F2EB]">
          <ZoomIn className="h-3 w-3" aria-hidden="true" />
          <span>{buttonText}</span>
        </span>
      </button>
      <figcaption className="mt-1.5 flex flex-wrap items-center justify-between gap-1 px-0.5 font-mono-code text-[10px] leading-snug text-[var(--ink-muted)]">
        <span>{sayfa_etiketi}</span>
        <span>
          {kaynak} · {localizedLicense}
        </span>
      </figcaption>
    </figure>
  );
}
