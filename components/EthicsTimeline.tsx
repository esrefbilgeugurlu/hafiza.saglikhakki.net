"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookMarked, ExternalLink, ZoomIn } from "lucide-react";
import type { EtikBelge, Locale } from "@/types/archive";
import {
  formatMediaDateLabel,
  formatMediaLicense,
  getMilestoneMedia,
  resolveCitationLink,
  type UiStrings,
  primaryDocAnchor,
} from "@/lib/archive-data";
import { getMediaFraming } from "@/lib/media-framing";
import { useImageLightbox } from "./ImageLightboxContext";
import { responsiveImage } from "@/lib/responsive-image";

export function EthicsTimeline({
  milestones,
  caseTitles,
  locale,
  ui,
}: {
  milestones: EtikBelge[];
  caseTitles: Record<string, string>;
  locale: Locale;
  ui: UiStrings;
}) {
  const { openLightbox } = useImageLightbox();
  const [category, setCategory] = useState<string>("ALL");

  const categories = useMemo(
    () => Array.from(new Set(milestones.map((m) => m.kategori))),
    [milestones]
  );

  const visible = useMemo(
    () =>
      category === "ALL"
        ? milestones
        : milestones.filter((m) => m.kategori === category),
    [milestones, category]
  );

  const titleById = caseTitles;

  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-4">
        <button
          type="button"
          onClick={() => setCategory("ALL")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
            category === "ALL"
              ? "bg-[var(--green)] text-[#F5F2EB]"
              : "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          {ui.labels.filter_all} ({milestones.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              category === cat
                ? "bg-[var(--green)] text-[#F5F2EB]"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Vertical Timeline */}
      <ol className="relative space-y-6 border-l-2 border-[var(--green)]/40 pl-5 sm:pl-8">
        {visible.map((item) => {
          const media = getMilestoneMedia(item.id);
          return (
            <li key={item.id} id={item.id} className="relative scroll-mt-28">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-6 h-4 w-4 rounded-full border-2 border-[var(--green)] bg-[var(--bg)] sm:-left-[41px]"
              />

              <article className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-[var(--green)]/15 px-2.5 py-0.5 font-mono-code text-xs font-semibold text-[var(--green)]">
                    {item.donem_etiketi}
                  </span>
                  <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                    {item.kategori}
                  </span>
                </div>

                <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                      {item.belge_adi}
                    </h2>
                    <p className="mt-1 font-mono-code text-xs text-[var(--archive-blue)]">
                      {item.kurum_veya_kaynak}
                    </p>
                  </div>

                  {media && (() => {
                    const framing = getMediaFraming(media.src);
                    return (
                      <figure className="w-full shrink-0 overflow-hidden rounded border border-[var(--border)] bg-[var(--bg)] sm:w-60">
                        <button
                          type="button"
                          onClick={() =>
                            openLightbox({
                              src: media.src,
                              alt: media.caption[locale],
                              caption: media.caption[locale],
                              source: media.source[locale],
                              year: media.year[locale],
                              license: media.license,
                            })
                          }
                          aria-label={
                            locale === "tr"
                              ? `${media.caption[locale]} — Tam boyutta büyüt`
                              : `${media.caption[locale]} — Enlarge image`
                          }
                          className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-[#EFEBE2] dark:bg-[#1E1D1A] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
                        >
                          <img
                            {...responsiveImage(media.src, "(min-width: 640px) 240px, 100vw")}
                            alt={media.caption[locale]}
                            loading="lazy"
                            decoding="async"
                            style={{ objectPosition: framing.focalPoint }}
                            className={`h-full w-full transition-transform duration-200 group-hover:scale-[1.02] ${
                              framing.cardFit === "contain"
                                ? "object-contain p-1.5"
                                : "object-cover"
                            }`}
                          />
                          <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded bg-[#141311]/75 px-1.5 py-0.5 font-mono-code text-[10px] text-[#F5F2EB]">
                            <ZoomIn className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>{locale === "tr" ? "Büyüt" : "Zoom"}</span>
                          </span>
                        </button>
                        <figcaption className="border-t border-[var(--border)] px-2.5 py-1 font-mono-code text-[10px] text-[var(--ink-muted)]">
                          <span className="mb-0.5 block font-sans text-[11px] leading-snug text-[var(--ink)]">
                            {media.caption[locale]}
                          </span>
                          {formatMediaDateLabel(
                            media.year[locale],
                            media.source[locale],
                            locale
                          )}{" "}
                          · {media.source[locale]} · {formatMediaLicense(media.license, locale)}
                        </figcaption>
                      </figure>
                    );
                  })()}
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
                    <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
                      {locale === "tr" ? "Tetikleyen Bağlam" : "Historical Trigger"}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]/90">
                      {item.tetikleyen_tarihsel_baglam}
                    </p>
                  </div>

                  <div className="rounded border border-[var(--green)]/30 bg-[var(--green)]/5 p-4">
                    <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                      {locale === "tr" ? "Temel Kazanım" : "Core Gain"}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                      {item.temel_kazanim}
                    </p>
                  </div>

                  <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
                    <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--archive-blue)]">
                      {locale === "tr"
                        ? "Sınırlılık & Güncel Gerilim"
                        : "Limits & Current Tension"}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]/90">
                      {item.sinirlilik_ve_guncel_gerilim}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {ui.labels.related_cases}:
                    </span>
                    {item.bagli_vaka_idler.map((vid) => (
                      <Link
                        key={vid}
                        href={`/${locale}/atlas/${vid}`}
                        className="inline-flex items-center gap-1 rounded border border-[var(--navy)]/35 bg-[var(--bg)] px-2.5 py-1 text-left text-xs font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
                      >
                        <span>{titleById[vid] ?? vid}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                    {item.birincil_belge_id && (
                      <Link
                        href={`/${locale}/metodoloji#${primaryDocAnchor(item.birincil_belge_id)}`}
                        className="inline-flex items-center gap-1 rounded border border-[var(--green)]/45 bg-[var(--green)]/5 px-2.5 py-1 text-left text-xs font-medium text-[var(--green)] transition-colors hover:bg-[var(--green)]/15"
                      >
                        <span>{locale === "tr" ? "Birincil belgeyi incele" : "View the primary document"}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </Link>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px] text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <BookMarked className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.referans}</span>
                    </span>
                    {(() => {
                      const link = resolveCitationLink(item, locale);
                      if (!link) return null;
                      return (
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-medium text-[var(--navy)] hover:border-[var(--navy)] hover:underline"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      );
                    })()}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
