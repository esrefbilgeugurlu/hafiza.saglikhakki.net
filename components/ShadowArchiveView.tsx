"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, Frame, UserCheck, ZoomIn } from "lucide-react";
import type { GolgeArsivVerisi, Locale } from "@/types/archive";
import { formatMediaDateLabel, formatMediaLicense, getShadowMedia, type UiStrings } from "@/lib/archive-data";
import { useImageLightbox } from "./ImageLightboxContext";
import { responsiveImage } from "@/lib/responsive-image";

type ShadowTab = "reclaimed" | "silence";

export function ShadowArchiveView({
  data,
  locale,
  ui,
}: {
  data: GolgeArsivVerisi;
  locale: Locale;
  ui: UiStrings;
}) {
  const { openLightbox } = useImageLightbox();
  const [tab, setTab] = useState<ShadowTab>("reclaimed");
  const [anchorTick, setAnchorTick] = useState(0);
  const pendingAnchor = useRef<string | null>(null);

  // Deep links from dossiers (/golge-arsiv#<id>) open the right tab and scroll to the card.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!id) return;
    const inSilence = data.arsivsel_sessizlik.some((f) => f.id === id);
    const inReclaimed = data.ismi_geri_verilenler.some((p) => p.id === id);
    if (!inSilence && !inReclaimed) return;
    pendingAnchor.current = id;
    setTab(inSilence ? "silence" : "reclaimed");
    setAnchorTick((n) => n + 1);
  }, [data]);

  // Scroll only after the target tab panel has been rendered visible.
  useEffect(() => {
    const id = pendingAnchor.current;
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
      pendingAnchor.current = null;
    }, 60);
    return () => window.clearTimeout(timer);
  }, [tab, anchorTick]);

  return (
    <div className="space-y-8">
      {/* 2-Tab Selector */}
      <div
        role="tablist"
        aria-label={locale === "tr" ? "Gölge Arşiv Sekmeleri" : "Shadow Archive Tabs"}
        className="inline-flex flex-wrap gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-1.5"
      >
        <button
          id="tab-reclaimed"
          type="button"
          role="tab"
          aria-controls="panel-reclaimed"
          aria-selected={tab === "reclaimed"}
          onClick={() => setTab("reclaimed")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
            tab === "reclaimed"
              ? "bg-[var(--surface)] text-[var(--navy)] shadow-sm ring-1 ring-[var(--border)]"
              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          <UserCheck className="h-4 w-4" aria-hidden="true" />
          <span>
            {ui.labels.reclaimed_tab} ({data.ismi_geri_verilenler.length})
          </span>
        </button>

        <button
          id="tab-silence"
          type="button"
          role="tab"
          aria-controls="panel-silence"
          aria-selected={tab === "silence"}
          onClick={() => setTab("silence")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
            tab === "silence"
              ? "bg-[var(--surface)] text-[var(--navy)] shadow-sm ring-1 ring-[var(--border)]"
              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
          }`}
        >
          <Frame className="h-4 w-4" aria-hidden="true" />
          <span>
            {ui.labels.silence_tab} ({data.arsivsel_sessizlik.length})
          </span>
        </button>
      </div>

      {/* Tab 1: Reclaimed Names (17) */}
      <div
        id="panel-reclaimed"
        role="tabpanel"
        aria-labelledby="tab-reclaimed"
        hidden={tab !== "reclaimed"}
        className={tab === "reclaimed" ? "grid gap-6 md:grid-cols-2" : "hidden"}
      >
        {data.ismi_geri_verilenler.map((person) => {
            const media = getShadowMedia(person.id);
            return (
              <article
                key={person.id}
                id={person.id}
                className="scroll-mt-28 flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                    <span className="rounded border border-[var(--green)]/40 bg-[var(--green)]/10 px-2.5 py-0.5 font-mono-code text-[11px] font-medium text-[var(--green)]">
                      {person.rol_etiketi}
                    </span>
                    <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                      {person.donem} · {person.cografya}
                    </span>
                  </div>

                  {media && (
                    <figure className="mt-4 overflow-hidden rounded border border-[var(--border)] bg-[var(--bg)]">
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
                        className="group relative flex w-full cursor-zoom-in items-center justify-center bg-[#EFEBE2] p-2.5 dark:bg-[#1E1D1A] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
                      >
                        <img
                          {...responsiveImage(media.src, "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw", { minOriginalWidth: 640 })}
                          alt={media.caption[locale]}
                          loading="lazy"
                          decoding="async"
                          className="mx-auto max-h-56 w-auto max-w-full rounded-sm object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#141311]/75 px-2 py-0.5 font-mono-code text-[10px] text-[#F5F2EB] transition-colors group-hover:bg-[#13294B]">
                          <ZoomIn className="h-3 w-3" aria-hidden="true" />
                          <span>{locale === "tr" ? "Büyüt" : "Zoom"}</span>
                        </span>
                      </button>
                      <figcaption className="border-t border-[var(--border)] px-3 py-1.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
                        {media.caption[locale]} ·{" "}
                        {formatMediaDateLabel(
                          media.year[locale],
                          media.source[locale],
                          locale
                        )}{" "}
                        · {media.source[locale]} · {formatMediaLicense(media.license, locale)}
                      </figcaption>
                    </figure>
                  )}

                  <h2 className="mt-4 font-serif-display text-2xl font-semibold text-[var(--ink)]">
                    {person.isim}
                  </h2>

                  <div className="mt-4 space-y-4">
                    <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3.5">
                      <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        {ui.labels.shadow_of_history}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]/85">
                        {person.resmi_tarihin_golgesi}
                      </p>
                    </div>

                    <div className="rounded border border-[var(--green)]/30 bg-[var(--green)]/5 p-3.5">
                      <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                        {ui.labels.reclaimed_memory}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
                        {person.geri_kazanilan_hafiza}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex justify-end border-t border-[var(--border)] pt-4">
                  <Link
                    href={`/${locale}/atlas/${person.bagli_vaka_id}`}
                    aria-label={`${person.isim} — ${ui.labels.inspect_archive}`}
                    className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
                  >
                    <span>{ui.labels.inspect_archive}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
      </div>

      {/* Tab 2: Archival Silence — Rendered in SSR HTML (hidden when inactive) */}
      <div
        id="panel-silence"
        role="tabpanel"
        aria-labelledby="tab-silence"
        hidden={tab !== "silence"}
        className={tab === "silence" ? "grid gap-6 md:grid-cols-2" : "hidden"}
      >
        {data.arsivsel_sessizlik.map((frame) => (
          <article
            key={frame.id}
            id={frame.id}
            className="scroll-mt-28 flex flex-col justify-between rounded-md border-2 border-dashed border-[var(--border)] bg-[var(--bg)] p-6"
          >
            <div>
              {/* Empty Portrait Placeholder Box */}
              <div className="flex min-h-[112px] flex-col items-center justify-center rounded border border-dashed border-[var(--ink-muted)]/40 bg-[var(--surface)] px-4 py-5 text-center">
                <span className="font-mono-code text-xs font-semibold tracking-wider text-[var(--burgundy)]">
                  {frame.cerceve_etiketi}
                </span>
                <span className="mt-2 font-mono-code text-[11px] text-[var(--ink-muted)]">
                  {frame.donem_ve_yer}
                </span>
              </div>

              <h2 className="mt-4 font-serif-display text-xl font-semibold text-[var(--ink)]">
                {frame.baslik}
              </h2>

              <div className="mt-3">
                <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  {ui.labels.why_unknown}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]/90">
                  {frame.adini_neden_bilmiyoruz}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--border)] pt-4">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[var(--archive-blue)]">
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{frame.kayit_turu}</span>
              </span>

              <Link
                href={`/${locale}/atlas/${frame.bagli_vaka_id}`}
                aria-label={`${frame.baslik} — ${ui.labels.inspect_archive}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[var(--navy)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
              >
                <span>{ui.labels.inspect_archive}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
