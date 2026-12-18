"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import type { Locale, Vaka } from "@/types/archive";
import {
  getAllCaseMedia,
  isRegionalOttomanOrTurkey,
  type UiStrings,
} from "@/lib/archive-data";
import { getMediaFraming } from "@/lib/media-framing";
import { responsiveImage } from "@/lib/responsive-image";

type EraKey = "ALL" | "ERA_1" | "ERA_2" | "ERA_3" | "ERA_4";

export type TimelineCaseSummary = Pick<
  Vaka,
  | "id"
  | "baslik"
  | "donem"
  | "yil_siralama"
  | "cografya"
  | "kapsam"
  | "ozet"
  | "kanit_seviyesi"
>;

export function ChronologicalTimeline({
  vakalar,
  locale,
  ui,
}: {
  vakalar: TimelineCaseSummary[];
  locale: Locale;
  ui: UiStrings;
}) {
  const [era, setEra] = useState<EraKey>("ALL");
  const [scope, setScope] = useState<string>("ALL");
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const MOBILE_LIMIT = 6;

  const mediaMap = useMemo(() => getAllCaseMedia(), []);

  const sortedCases = useMemo(
    () => [...vakalar].sort((a, b) => a.yil_siralama - b.yil_siralama),
    [vakalar]
  );

  const scopes = useMemo(
    () => [
      {
        value: "REGION_ALL",
        label: locale === "tr" ? "Osmanlı & Türkiye" : "Ottoman & Türkiye",
      },
      {
        value: locale === "tr" ? "Küresel" : "Global",
        label: locale === "tr" ? "Küresel" : "Global",
      },
    ],
    [locale]
  );

  const eras: { key: EraKey; label: string; range: [number, number] }[] = [
    {
      key: "ALL",
      label: locale === "tr" ? `Tümü (${vakalar.length})` : `All (${vakalar.length})`,
      range: [-10000, 10000],
    },
    {
      key: "ERA_1",
      label:
        locale === "tr"
          ? "Antik Çağ – 19. yy (MÖ 1750–1899)"
          : "Antiquity to 19th C. (1750 BCE–1899)",
      range: [-10000, 1899],
    },
    {
      key: "ERA_2",
      label:
        locale === "tr"
          ? "Savaşlar, Öjeni & Karşı-Hafıza (1900–1948)"
          : "Wars, Eugenics & Counter-Memory (1900–1948)",
      range: [1900, 1948],
    },
    {
      key: "ERA_3",
      label:
        locale === "tr"
          ? "Modern Tıp & İçeriden İfşa (1949–1979)"
          : "Modern Medicine & Whistleblowing (1949–1979)",
      range: [1949, 1979],
    },
    {
      key: "ERA_4",
      label:
        locale === "tr"
          ? "Geç 20. ve 21. Yüzyıl (1980–Günümüz)"
          : "Late 20th & 21st C. (1980–Present)",
      range: [1980, 10000],
    },
  ];

  const activeRange =
    eras.find((e) => e.key === era)?.range ?? [-10000, 10000];

  const visibleCases = useMemo(
    () =>
      sortedCases.filter((v) => {
        if (v.yil_siralama < activeRange[0] || v.yil_siralama > activeRange[1]) {
          return false;
        }
        if (scope === "REGION_ALL") {
          if (!isRegionalOttomanOrTurkey(v.kapsam)) return false;
        } else if (scope !== "ALL" && v.kapsam !== scope) {
          return false;
        }
        return true;
      }),
    [sortedCases, activeRange, scope]
  );

  return (
    <section
      ref={sectionRef}
      id="zaman-tuneli"
      aria-label={locale === "tr" ? "Kronolojik Zaman Tüneli" : "Chronological Timeline"}
      className="border-t border-[var(--border)] pt-12"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-wider text-[var(--burgundy)]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? "BİR BAKIŞTA KRONOLOJİK AKIŞ · MÖ 1750 → GÜNÜMÜZ"
                : "AT-A-GLANCE CHRONOLOGY · 1750 BCE → PRESENT"}
            </span>
          </span>
          <h2 className="mt-1.5 font-serif-display text-3xl font-semibold text-[var(--ink)]">
            {locale === "tr"
              ? "Tıbbın Hafızası Zaman Tüneli"
              : "Chronological Timeline of Memory"}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-muted)]">
            {locale === "tr"
              ? `${vakalar.length} belgeli vaka dosyasını dönemlere göre bir bakışta tarayın; herhangi bir kartı tıklayarak tam arşiv dosyasını, silinen isimleri ve kaynakları açın.`
              : `Scan all ${vakalar.length} documented case dossiers across eras at a glance; click any entry to open its full archival dossier, erased names, and citations.`}
          </p>
        </div>

        {/* Scope quick filter */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setScope("ALL");
              setExpanded(false);
            }}
            className={`rounded border px-2.5 py-1 font-mono-code text-xs transition-colors ${
              scope === "ALL"
                ? "border-[var(--navy)] bg-[var(--navy-solid)] text-[#F5F2EB]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {ui.labels.filter_all}
          </button>
          {scopes.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => {
                setScope(s.value === scope ? "ALL" : s.value);
                setExpanded(false);
              }}
              className={`rounded border px-2.5 py-1 font-mono-code text-xs transition-colors ${
                scope === s.value
                  ? "border-[var(--navy)] bg-[var(--navy-solid)] text-[#F5F2EB]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Era Filter Strip */}
      <div className="mt-5 flex flex-wrap gap-2">
        {eras.map((item) => {
          const active = era === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setEra(item.key);
                setExpanded(false);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[var(--burgundy)] text-[#F5F2EB]"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Timeline Rail */}
      <ol className="relative mt-7 space-y-4 border-l-2 border-[var(--navy)]/30 pl-5 sm:pl-7">
        {visibleCases.map((vaka, idx) => {
          const media = mediaMap[vaka.id];
          return (
            <li
              key={vaka.id}
              className={`relative ${
                !expanded && idx >= MOBILE_LIMIT ? "hidden" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[27px] top-5 h-3 w-3 rounded-full border-2 border-[var(--navy)] bg-[var(--bg)] sm:-left-[35px]"
              />

              <Link
                href={`/${locale}/atlas/${vaka.id}`}
                className="group block w-full rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-all hover:border-[var(--navy)] hover:shadow-sm sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
                      <span className="rounded bg-[var(--navy-solid)] px-2 py-0.5 font-semibold text-[#F5F2EB]">
                        {String(idx + 1).padStart(2, "0")} · {vaka.donem}
                      </span>
                      <span className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[var(--ink-muted)]">
                        {vaka.kapsam}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
                        <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span className="truncate max-w-[220px] sm:max-w-none">
                          {vaka.cografya}
                        </span>
                      </span>
                    </div>

                    <h3 className="font-serif-display text-lg font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--navy)] sm:text-xl">
                      {vaka.baslik}
                    </h3>

                    <p className="line-clamp-2 text-sm leading-relaxed text-[var(--ink)]/80">
                      {vaka.ozet}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="font-mono-code text-[11px] text-[var(--archive-blue)]">
                        {vaka.kanit_seviyesi}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-code text-xs font-medium text-[var(--navy)]">
                        <span>{ui.labels.inspect_archive}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  {media && (() => {
                    const framing = getMediaFraming(media.src);
                    return (
                      <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded border border-[var(--border)] bg-[#EFEBE2] dark:bg-[#1E1D1A] sm:aspect-auto sm:h-28 sm:w-44">
                        <img
                          {...responsiveImage(media.src, "(min-width: 640px) 176px, 100vw")}
                          alt={media.caption[locale]}
                          loading="lazy"
                          decoding="async"
                          style={{ objectPosition: framing.focalPoint }}
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                            framing.cardFit === "contain"
                              ? "object-contain p-1.5"
                              : "object-cover"
                          }`}
                        />
                      </div>
                    );
                  })()}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>

      {visibleCases.length > MOBILE_LIMIT && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => {
            if (expanded) {
              setExpanded(false);
              sectionRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            } else {
              setExpanded(true);
            }
          }}
          className="mt-5 w-full rounded border border-[var(--navy)]/40 bg-[var(--bg)] px-3 py-2 text-sm font-medium text-[var(--navy)] hover:border-[var(--navy)] hover:bg-[var(--surface)]"
        >
          {expanded
            ? locale === "tr"
              ? "Daha az göster"
              : "Show less"
            : locale === "tr"
              ? `Devamını gör (${visibleCases.length - MOBILE_LIMIT} vaka daha)`
              : `See more (${visibleCases.length - MOBILE_LIMIT} more cases)`}
        </button>
      )}
    </section>
  );
}
