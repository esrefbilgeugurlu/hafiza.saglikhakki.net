"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  ArrowUpDown,
  ArrowUpRight,
  Check,
  LayoutGrid,
  Link2,
  List,
  Map as MapIcon,
  MapPin,
  RotateCcw,
  Search,
  ZoomIn,
} from "lucide-react";
import type { Locale, Vaka } from "@/types/archive";
import {
  formatMediaCardBadge,
  getAllCaseMedia,
  isRegionalOttomanOrTurkey,
  isSpecialTransparencyCase,
  type UiStrings,
} from "@/lib/archive-data";
import { getMediaFraming } from "@/lib/media-framing";
import { AtlasGeoMap } from "./AtlasGeoMap";
import { useImageLightbox } from "./ImageLightboxContext";
import { responsiveImage } from "@/lib/responsive-image";

export type AtlasCaseSummary = Pick<
  Vaka,
  | "id"
  | "baslik"
  | "donem"
  | "yil_siralama"
  | "cografya"
  | "kapsam"
  | "eksenler"
  | "ozet"
  | "kanit_seviyesi"
> & {
  extraSearchText?: string;
};

export function AtlasArchive({
  vakalar,
  locale,
  ui,
}: {
  vakalar: AtlasCaseSummary[];
  locale: Locale;
  ui: UiStrings;
}) {
  const { openLightbox } = useImageLightbox();
  const pathname = usePathname();

  const mediaMap = useMemo(() => getAllCaseMedia(), []);

  const scopes = useMemo(
    () => Array.from(new Set(vakalar.map((v) => v.kapsam))),
    [vakalar]
  );

  const axes = useMemo(
    () => Array.from(new Set(vakalar.flatMap((v) => v.eksenler))).sort(),
    [vakalar]
  );

  const evidenceLevels = useMemo(
    () => Array.from(new Set(vakalar.map((v) => v.kanit_seviyesi))).sort(),
    [vakalar]
  );

  const parseViewParam = (v: string | null): "grid" | "timeline" | "map" =>
    v === "timeline" || v === "map" ? v : "grid";

  const parseMapParam = (m: string | null): "world" | "region" =>
    m === "region" ? "region" : "world";

  const parseSortParam = (s: string | null): "asc" | "desc" =>
    s === "desc" ? "desc" : "asc";

  const parseScopeParam = (s: string | null): string => {
    if (s === "REGION_ALL") return "REGION_ALL";
    if (s && scopes.includes(s)) return s;
    return "ALL";
  };

  const parseAxisParam = (a: string | null): string =>
    a && axes.includes(a) ? a : "ALL";

  const parseEvidenceParam = (e: string | null): string =>
    e && evidenceLevels.includes(e) ? e : "ALL";

  const [query, setQuery] = useState<string>("");
  const [scope, setScope] = useState<string>("ALL");
  const [axis, setAxis] = useState<string>("ALL");
  const [evidence, setEvidence] = useState<string>("ALL");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [viewMode, setViewMode] = useState<"grid" | "timeline" | "map">("grid");
  const [mapMode, setMapMode] = useState<"world" | "region">("world");
  const [copiedLink, setCopiedLink] = useState(false);

  const hydratedRef = useRef(false);
  const lastWrittenSearchRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const applyFromLocation = () => {
      const sp = new URLSearchParams(window.location.search);
      lastWrittenSearchRef.current = sp.toString();
      setQuery(sp.get("q") ?? "");
      setScope(parseScopeParam(sp.get("scope")));
      setAxis(parseAxisParam(sp.get("axis")));
      setEvidence(parseEvidenceParam(sp.get("evidence")));
      setSortOrder(parseSortParam(sp.get("sort")));
      setViewMode(parseViewParam(sp.get("view")));
      setMapMode(parseMapParam(sp.get("map")));
    };
    applyFromLocation();
    hydratedRef.current = true;
    window.addEventListener("popstate", applyFromLocation);
    return () => window.removeEventListener("popstate", applyFromLocation);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !hydratedRef.current) return;
    const params = new URLSearchParams();
    if (viewMode !== "grid") params.set("view", viewMode);
    if (viewMode === "map" && mapMode !== "world") params.set("map", mapMode);
    if (scope !== "ALL") params.set("scope", scope);
    if (axis !== "ALL") params.set("axis", axis);
    if (evidence !== "ALL") params.set("evidence", evidence);
    if (sortOrder !== "asc") params.set("sort", sortOrder);
    const trimmedQ = query.trim();
    if (trimmedQ) params.set("q", trimmedQ);

    const qs = params.toString();
    if (lastWrittenSearchRef.current !== qs) {
      lastWrittenSearchRef.current = qs;
      const nextUrl = qs ? `${pathname}?${qs}` : pathname;
      window.history.replaceState(null, "", nextUrl);
    }
  }, [viewMode, mapMode, scope, axis, evidence, sortOrder, query, pathname]);

  const copyShareUrl = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US");

    const list = vakalar.filter((v) => {
      if (scope === "REGION_ALL") {
        if (!isRegionalOttomanOrTurkey(v.kapsam)) return false;
      } else if (scope !== "ALL" && v.kapsam !== scope) {
        return false;
      }
      if (axis !== "ALL" && !v.eksenler.includes(axis)) return false;
      if (evidence !== "ALL" && v.kanit_seviyesi !== evidence) return false;
      if (!q) return true;

      const haystack = [
        v.baslik,
        v.donem,
        v.cografya,
        v.ozet,
        ...v.eksenler,
        v.extraSearchText ?? "",
      ]
        .join(" ")
        .toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US");

      return haystack.includes(q);
    });

    return [...list].sort((a, b) =>
      sortOrder === "asc"
        ? a.yil_siralama - b.yil_siralama
        : b.yil_siralama - a.yil_siralama
    );
  }, [vakalar, query, scope, axis, evidence, sortOrder, locale]);

  const hasFilters =
    query.trim() !== "" ||
    scope !== "ALL" ||
    axis !== "ALL" ||
    evidence !== "ALL";

  const resetFilters = () => {
    setQuery("");
    setScope("ALL");
    setAxis("ALL");
    setEvidence("ALL");
  };

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.labels.search_placeholder}
              aria-label={ui.labels.search_placeholder}
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] py-2 pl-9 pr-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--navy)] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              aria-label={ui.labels.filter_scope}
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--navy)] focus:outline-none"
            >
              <option value="ALL">
                {ui.labels.filter_scope}: {ui.labels.filter_all}
              </option>
              <option value="REGION_ALL">
                {locale === "tr"
                  ? "Osmanlı & Türkiye (Tümü)"
                  : "Ottoman & Türkiye (All Eras)"}
              </option>
              {scopes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={evidence}
              onChange={(e) => setEvidence(e.target.value)}
              aria-label={ui.labels.evidence_level}
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--navy)] focus:outline-none"
            >
              <option value="ALL">
                {ui.labels.evidence_level}: {ui.labels.filter_all}
              </option>
              {evidenceLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Axis Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {ui.labels.filter_axis}:
          </span>
          <button
            type="button"
            onClick={() => setAxis("ALL")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              axis === "ALL"
                ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {ui.labels.filter_all}
          </button>
          {axes.map((ax) => (
            <button
              key={ax}
              type="button"
              onClick={() => setAxis(ax === axis ? "ALL" : ax)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                axis === ax
                  ? "bg-[var(--burgundy)] text-[#F5F2EB]"
                  : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {ax}
            </button>
          ))}
        </div>

        {/* Result Count, View Mode & Chronology Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3 text-xs">
          <div className="flex items-center gap-3 font-mono-code text-[var(--ink-muted)]">
            <span>
              {locale === "tr"
                ? `${filtered.length} / ${vakalar.length} vaka gösteriliyor`
                : `Showing ${filtered.length} of ${vakalar.length} cases`}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[var(--burgundy)] hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{locale === "tr" ? "Sıfırla" : "Reset"}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded border border-[var(--border)] bg-[var(--bg)] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono-code text-[11px] transition-colors ${
                  viewMode === "grid"
                    ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <LayoutGrid className="h-3 w-3" aria-hidden="true" />
                <span>{locale === "tr" ? "Kart" : "Grid"}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("timeline")}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono-code text-[11px] transition-colors ${
                  viewMode === "timeline"
                    ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <List className="h-3 w-3" aria-hidden="true" />
                <span>{locale === "tr" ? "Zaman Tüneli" : "Timeline"}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("map")}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono-code text-[11px] transition-colors ${
                  viewMode === "map"
                    ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                <MapIcon className="h-3 w-3" aria-hidden="true" />
                <span>{locale === "tr" ? "Harita" : "Map"}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
              }
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-code text-[11px] font-medium text-[var(--ink)] hover:border-[var(--navy)]"
            >
              <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {sortOrder === "asc"
                  ? locale === "tr"
                    ? "Eskiden Yeniye"
                    : "Oldest First"
                  : locale === "tr"
                    ? "Yeniden Eskiye"
                    : "Newest First"}
              </span>
            </button>

            <button
              type="button"
              onClick={copyShareUrl}
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-code text-[11px] font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--navy)] hover:text-[var(--ink)]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--green)]" aria-hidden="true" />
                  <span className="text-[var(--green)]">
                    {locale === "tr" ? "Kopyalandı" : "Copied"}
                  </span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {locale === "tr" ? "Görünümü Paylaş" : "Copy View Link"}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Cases Output */}
      {filtered.length === 0 ? (
        <div className="rounded-md border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Seçili filtrelerle eşleşen arşiv dosyası bulunamadı."
            : "No archival files match your active filters."}
        </div>
      ) : viewMode === "map" ? (
        <AtlasGeoMap
          filteredCases={filtered}
          allCases={vakalar}
          locale={locale}
          ui={ui}
          initialMapMode={mapMode}
          onMapModeChange={setMapMode}
        />
      ) : viewMode === "timeline" ? (
        <ol className="relative space-y-4 border-l-2 border-[var(--navy)]/30 pl-5 sm:pl-7">
          {filtered.map((vaka) => {
            const media = mediaMap[vaka.id];
            const isSpecial = isSpecialTransparencyCase(vaka);
            return (
              <li key={vaka.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] top-5 h-3 w-3 rounded-full border-2 border-[var(--navy)] bg-[var(--bg)] sm:-left-[35px]"
                />
                <article className="flex flex-col gap-4 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--navy)] sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
                      <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-semibold text-[var(--ink)]">
                        {vaka.donem}
                      </span>
                      <span className="rounded border border-[var(--border)] px-2 py-0.5 text-[var(--ink-muted)]">
                        {vaka.kapsam}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 ${
                          isSpecial
                            ? "text-[var(--amber-border)]"
                            : "text-[var(--archive-blue)]"
                        }`}
                      >
                        {isSpecial && (
                          <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                        )}
                        <span>{vaka.kanit_seviyesi}</span>
                      </span>
                    </div>
                    <h2 className="font-serif-display text-xl font-semibold text-[var(--ink)]">
                      <Link
                        href={`/${locale}/atlas/${vaka.id}`}
                        className="transition-colors hover:text-[var(--navy)] hover:underline"
                      >
                        {vaka.baslik}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--ink)]/85">
                      {vaka.ozet}
                    </p>
                    <Link
                      href={`/${locale}/atlas/${vaka.id}`}
                      aria-label={`${vaka.baslik} — ${ui.labels.inspect_archive}`}
                      className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
                    >
                      <span>{ui.labels.inspect_archive}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  {media && (() => {
                    const framing = getMediaFraming(media.src);
                    return (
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
                        className="group relative aspect-[16/10] w-full shrink-0 cursor-zoom-in overflow-hidden rounded border border-[var(--border)] bg-[#EFEBE2] dark:bg-[#1E1D1A] sm:aspect-auto sm:h-28 sm:w-44 focus:outline-none focus:ring-2 focus:ring-[var(--navy)]"
                      >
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
                        <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded bg-[#141311]/75 px-1.5 py-0.5 font-mono-code text-[10px] text-[#F5F2EB]">
                          <ZoomIn className="h-2.5 w-2.5" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })()}
                </article>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((vaka) => {
            const isSpecial = isSpecialTransparencyCase(vaka);
            const media = mediaMap[vaka.id];
            return (
              <article
                key={vaka.id}
                className="flex flex-col justify-between overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--navy)]"
              >
                <div>
                  {media && (() => {
                    const framing = getMediaFraming(media.src);
                    return (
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
                        className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-[var(--border)] bg-[#EFEBE2] dark:bg-[#1E1D1A] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
                      >
                        <img
                          {...responsiveImage(media.src, "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw")}
                          alt={media.caption[locale]}
                          loading="lazy"
                          decoding="async"
                          style={{ objectPosition: framing.focalPoint }}
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${
                            framing.cardFit === "contain"
                              ? "object-contain p-2"
                              : "object-cover"
                          }`}
                        />
                        <span className="absolute bottom-2 left-2 rounded bg-[#141311]/80 px-2 py-0.5 font-mono-code text-[10px] text-[#F5F2EB]">
                          {formatMediaCardBadge(media.year[locale], media.source[locale], locale)}
                        </span>
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#141311]/75 px-2 py-0.5 font-mono-code text-[10px] text-[#F5F2EB] transition-colors group-hover:bg-[#13294B]">
                          <ZoomIn className="h-3 w-3" aria-hidden="true" />
                          <span>{locale === "tr" ? "Büyüt" : "Zoom"}</span>
                        </span>
                      </button>
                    );
                  })()}

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                      <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-semibold text-[var(--ink)]">
                        {vaka.donem}
                      </span>
                      <span className="rounded border border-[var(--border)] px-2 py-0.5 text-[var(--ink-muted)]">
                        {vaka.kapsam}
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif-display text-xl font-semibold leading-snug text-[var(--ink)]">
                      <Link
                        href={`/${locale}/atlas/${vaka.id}`}
                        className="transition-colors hover:text-[var(--navy)] hover:underline"
                      >
                        {vaka.baslik}
                      </Link>
                    </h2>

                    <div className="mt-2 flex items-center gap-1.5 font-mono-code text-xs text-[var(--ink-muted)]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{vaka.cografya}</span>
                    </div>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--ink)]/85">
                      {vaka.ozet}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {vaka.eksenler.map((ax) => (
                        <span
                          key={ax}
                          className="rounded-full border border-[var(--burgundy)]/30 bg-[var(--burgundy)]/5 px-2 py-0.5 text-[11px] font-medium text-[var(--burgundy)]"
                        >
                          {ax}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-5 py-4 sm:px-6">
                  <span
                    className={`inline-flex items-center gap-1 font-mono-code text-[11px] ${
                      isSpecial
                        ? "text-[var(--amber-border)]"
                        : "text-[var(--archive-blue)]"
                    }`}
                  >
                    {isSpecial && (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{vaka.kanit_seviyesi}</span>
                  </span>

                  <Link
                    href={`/${locale}/atlas/${vaka.id}`}
                    aria-label={`${vaka.baslik} — ${ui.labels.inspect_archive}`}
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
      )}
    </div>
  );
}
