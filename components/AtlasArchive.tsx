"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpDown,
  ArrowUpRight,
  MapPin,
  RotateCcw,
  Search,
} from "lucide-react";
import type { Locale, Vaka } from "@/types/archive";
import {
  isSpecialTransparencyCase,
  type UiStrings,
} from "@/lib/archive-data";
import { useCaseDrawer } from "./CaseDrawerContext";

export function AtlasArchive({
  vakalar,
  locale,
  ui,
}: {
  vakalar: Vaka[];
  locale: Locale;
  ui: UiStrings;
}) {
  const { openCase } = useCaseDrawer();
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<string>("ALL");
  const [axis, setAxis] = useState<string>("ALL");
  const [evidence, setEvidence] = useState<string>("ALL");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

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

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US");

    const list = vakalar.filter((v) => {
      if (scope !== "ALL" && v.kapsam !== scope) return false;
      if (axis !== "ALL" && !v.eksenler.includes(axis)) return false;
      if (evidence !== "ALL" && v.kanit_seviyesi !== evidence) return false;
      if (!q) return true;

      const haystack = [
        v.baslik,
        v.donem,
        v.cografya,
        v.ozet,
        v.iktidar_faili_ve_mekanizma,
        ...v.silinen_isimler,
        ...v.eksenler,
        ...v.kaynaklar.map((k) => k.referans),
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
      <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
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

        {/* Result Count & Chronology Toggle */}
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
                  ? "Kronolojik (Eskiden Yeniye)"
                  : "Chronological (Oldest First)"
                : locale === "tr"
                  ? "Kronolojik (Yeniden Eskiye)"
                  : "Reverse Chronological (Newest First)"}
            </span>
          </button>
        </div>
      </div>

      {/* Case Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-md border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Seçili filtrelerle eşleşen arşiv dosyası bulunamadı."
            : "No archival files match your active filters."}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((vaka) => {
            const isSpecial = isSpecialTransparencyCase(vaka);
            return (
              <article
                key={vaka.id}
                className="flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--navy)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                    <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-semibold text-[var(--ink)]">
                      {vaka.donem}
                    </span>
                    <span className="rounded border border-[var(--border)] px-2 py-0.5 text-[var(--ink-muted)]">
                      {vaka.kapsam}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif-display text-xl font-semibold leading-snug text-[var(--ink)]">
                    {vaka.baslik}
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

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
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

                  <button
                    type="button"
                    onClick={() => openCase(vaka.id)}
                    className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
                  >
                    <span>{ui.labels.inspect_archive}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
