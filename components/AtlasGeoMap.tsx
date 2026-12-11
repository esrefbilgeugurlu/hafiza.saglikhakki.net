"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Compass, Globe2, Landmark, MapPin } from "lucide-react";
import type { Locale, Vaka } from "@/types/archive";
import type { UiStrings } from "@/lib/archive-data";
import { isRegionalOttomanOrTurkey } from "@/lib/archive-data";
import geoPaths from "@/data/geo-paths.json";
import {
  CASE_COORDINATES,
  REGIONAL_HEALTH_LANDMARKS,
  type RegionalHeritageSite,
} from "@/data/case-coordinates";
import { useCaseDrawer } from "./CaseDrawerContext";

type MapProjection = "world" | "region";

function projectWorld(lat: number, lng: number): [number, number] {
  return [((lng + 180) / 360) * 1000, ((90 - lat) / 180) * 500];
}

function projectRegion(lat: number, lng: number): [number, number] {
  const { minLng, maxLng, minLat, maxLat } = geoPaths.region.bounds;
  return [
    ((lng - minLng) / (maxLng - minLng)) * 1000,
    ((maxLat - lat) / (maxLat - minLat)) * 540,
  ];
}

export function AtlasGeoMap({
  filteredCases,
  allCases,
  locale,
  ui,
}: {
  filteredCases: Vaka[];
  allCases: Vaka[];
  locale: Locale;
  ui: UiStrings;
}) {
  const { openCase } = useCaseDrawer();
  const [mapMode, setMapMode] = useState<MapProjection>("world");
  const [showHeritage, setShowHeritage] = useState(true);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    filteredCases[0]?.id ?? allCases[0]?.id ?? ""
  );
  const [selectedHeritage, setSelectedHeritage] =
    useState<RegionalHeritageSite | null>(null);

  const filteredIds = useMemo(
    () => new Set(filteredCases.map((c) => c.id)),
    [filteredCases]
  );

  const visibleMarkers = useMemo(() => {
    const base =
      mapMode === "region"
        ? filteredCases.filter((c) => {
            const coord = CASE_COORDINATES[c.id];
            if (!coord) return false;
            const b = geoPaths.region.bounds;
            return (
              coord.lng >= b.minLng &&
              coord.lng <= b.maxLng &&
              coord.lat >= b.minLat &&
              coord.lat <= b.maxLat
            );
          })
        : filteredCases;

    const placed: {
      vaka: Vaka;
      x: number;
      y: number;
      site: string;
      regional: boolean;
    }[] = [];

    base.forEach((vaka) => {
      const coord = CASE_COORDINATES[vaka.id];
      if (!coord) return;
      let [x, y] =
        mapMode === "world"
          ? projectWorld(coord.lat, coord.lng)
          : projectRegion(coord.lat, coord.lng);

      // Gentle deterministic spiral decluster when markers overlap closely
      let attempts = 0;
      while (
        placed.some((p) => Math.hypot(p.x - x, p.y - y) < 11) &&
        attempts < 8
      ) {
        const angle = (attempts * Math.PI) / 4;
        const dist = 10 + attempts * 1.5;
        x += Math.cos(angle) * dist;
        y += Math.sin(angle) * dist;
        attempts++;
      }

      placed.push({
        vaka,
        x: Math.max(14, Math.min(986, x)),
        y: Math.max(14, Math.min((mapMode === "world" ? 500 : 540) - 14, y)),
        site: coord.site[locale],
        regional: isRegionalOttomanOrTurkey(vaka.kapsam),
      });
    });

    return placed;
  }, [filteredCases, mapMode, locale]);

  const activeCase = useMemo(() => {
    if (selectedCaseId && filteredIds.has(selectedCaseId)) {
      return filteredCases.find((c) => c.id === selectedCaseId) ?? null;
    }
    return filteredCases[0] ?? allCases[0] ?? null;
  }, [selectedCaseId, filteredIds, filteredCases, allCases]);

  const activeCoord = activeCase ? CASE_COORDINATES[activeCase.id] : null;

  return (
    <div className="space-y-4">
      {/* Map Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMapMode("world");
              setSelectedHeritage(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
              mapMode === "world"
                ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? `Dünya Haritası (${filteredCases.length})`
                : `World Map (${filteredCases.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMapMode("region");
              setSelectedHeritage(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
              mapMode === "region"
                ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                : "border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? "Osmanlı & Türkiye Odak Haritası"
                : "Ottoman & Turkey Focus"}
            </span>
          </button>

          {mapMode === "region" && (
            <label className="ml-1 inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-muted)]">
              <input
                type="checkbox"
                checked={showHeritage}
                onChange={(e) => setShowHeritage(e.target.checked)}
                className="accent-[var(--green)]"
              />
              <span>
                {locale === "tr"
                  ? "Darüşşifa / Tahaffuzhane / Enstitü Mirası"
                  : "Darüşşifa, Quarantine & Institute Landmarks"}
              </span>
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono-code text-[11px] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--navy-solid)] border border-[#F5F2EB]" />
            <span>{locale === "tr" ? "Küresel Vaka" : "Global Dossier"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--burgundy)] border border-[#F5F2EB]" />
            <span>
              {locale === "tr"
                ? "Osmanlı / Türkiye Dosyası"
                : "Ottoman / Turkey Dossier"}
            </span>
          </span>
          {mapMode === "region" && showHeritage && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rotate-45 bg-[var(--green)] border border-[#F5F2EB]" />
              <span>
                {locale === "tr" ? "Sağlık Mirası Noktası" : "Health Heritage Site"}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Main Map + Side Dossier Preview */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)] lg:col-span-8">
          <svg
            viewBox={`0 0 1000 ${mapMode === "world" ? 500 : 540}`}
            role="img"
            aria-label={
              locale === "tr"
                ? "Tıbbın Hafızası Coğrafi Vaka Haritası"
                : "Memory of Medicine Geographic Case Map"
            }
            className="block h-auto w-full bg-[var(--surface-muted)]"
          >
            {/* Subtle Cartographic Grid */}
            <g stroke="var(--border)" strokeWidth="0.6" strokeDasharray="3 4">
              {[125, 250, 375, 500, 625, 750, 875].map((x) => (
                <line
                  key={`vx-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={mapMode === "world" ? 500 : 540}
                />
              ))}
              {[100, 200, 300, 400].map((y) => (
                <line key={`hz-${y}`} x1={0} y1={y} x2={1000} y2={y} />
              ))}
            </g>

            {/* Landmass Polygons */}
            {mapMode === "world" ? (
              <g
                fill="var(--bg)"
                stroke="var(--border)"
                strokeWidth="0.9"
                fillRule="evenodd"
              >
                {geoPaths.world.paths.map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>
            ) : (
              <g fillRule="evenodd">
                {geoPaths.region.countries.map((c) => {
                  const isTr = c.iso === "TUR";
                  return (
                    <path
                      key={c.iso + c.name}
                      d={c.d}
                      fill={isTr ? "var(--bg)" : "var(--surface)"}
                      stroke={isTr ? "var(--navy)" : "var(--border)"}
                      strokeWidth={isTr ? "1.3" : "0.8"}
                      opacity={isTr ? 1 : 0.72}
                    />
                  );
                })}
              </g>
            )}

            {/* Heritage Sites Layer (Region View) */}
            {mapMode === "region" &&
              showHeritage &&
              REGIONAL_HEALTH_LANDMARKS.map((site) => {
                const [sx, sy] = projectRegion(site.lat, site.lng);
                const isSelected = selectedHeritage?.id === site.id;
                return (
                  <g
                    key={site.id}
                    transform={`translate(${sx}, ${sy})`}
                    role="button"
                    tabIndex={0}
                    aria-label={site.name[locale]}
                    onClick={() => setSelectedHeritage(site)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedHeritage(site);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <title>{site.name[locale]}</title>
                    <rect
                      x={isSelected ? -7 : -5.5}
                      y={isSelected ? -7 : -5.5}
                      width={isSelected ? 14 : 11}
                      height={isSelected ? 14 : 11}
                      transform="rotate(45)"
                      fill="var(--green)"
                      stroke="#F5F2EB"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}

            {/* Case Pins */}
            {visibleMarkers.map((m) => {
              const isSelected =
                !selectedHeritage && activeCase?.id === m.vaka.id;
              const radius = isSelected ? 8.5 : 5.5;
              const fill = m.regional
                ? "var(--burgundy)"
                : "var(--navy-solid)";
              return (
                <g
                  key={m.vaka.id}
                  transform={`translate(${m.x}, ${m.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${m.vaka.baslik} (${m.vaka.donem})`}
                  onClick={() => {
                    setSelectedHeritage(null);
                    setSelectedCaseId(m.vaka.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedHeritage(null);
                      setSelectedCaseId(m.vaka.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <title>
                    {m.vaka.baslik} · {m.vaka.donem}
                  </title>
                  {isSelected && (
                    <circle
                      r={14}
                      fill="none"
                      stroke={fill}
                      strokeWidth="1.5"
                      opacity="0.55"
                    />
                  )}
                  <circle
                    r={radius}
                    fill={fill}
                    stroke="#F5F2EB"
                    strokeWidth="1.6"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Pin Inspector */}
        <aside className="flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-4">
          {selectedHeritage ? (
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{selectedHeritage.category[locale]}</span>
              </div>
              <h3 className="font-serif-display text-xl font-semibold leading-snug text-[var(--ink)]">
                {selectedHeritage.name[locale]}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink)]/90">
                {selectedHeritage.note[locale]}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openCase(selectedHeritage.linkedCaseId)}
                  className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3.5 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
                >
                  <span>
                    {locale === "tr"
                      ? "Bağlı Vaka Dosyasını Aç"
                      : "Open Linked Case Dossier"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : activeCase ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                <span className="rounded bg-[var(--navy-solid)] px-2 py-0.5 font-semibold text-[#F5F2EB]">
                  {activeCase.donem}
                </span>
                <span className="text-[var(--ink-muted)]">
                  {activeCase.kapsam}
                </span>
              </div>

              <h3 className="font-serif-display text-xl font-semibold leading-snug text-[var(--ink)]">
                {activeCase.baslik}
              </h3>

              <div className="flex items-start gap-1.5 text-xs text-[var(--ink-muted)]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--burgundy)]" aria-hidden="true" />
                <span>{activeCoord?.site[locale] ?? activeCase.cografya}</span>
              </div>

              <p className="line-clamp-5 text-xs leading-relaxed text-[var(--ink)]/90 sm:text-sm">
                {activeCase.ozet}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openCase(activeCase.id)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded bg-[var(--navy-solid)] px-3.5 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
                >
                  <span>{ui.labels.inspect_archive}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Seçili filtreler için haritada gösterilecek vaka bulunamadı."
                : "No cases match the active map filters."}
            </p>
          )}

          <div className="mt-5 border-t border-[var(--border)] pt-3 text-[11px] leading-relaxed text-[var(--ink-muted)]">
            {locale === "tr"
              ? `Gösterilen işaret: ${visibleMarkers.length} dosya. Noktaları tıklayarak yerel tarihî mekân bilgisini ve arşiv dosyasını açabilirsiniz.`
              : `Plotted markers: ${visibleMarkers.length} dossiers. Select any pin to inspect historical coordinates and open its archival file.`}
          </div>
        </aside>
      </div>

      {/* Quick Accessible Pin Strip */}
      <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-3.5">
        <div className="mb-2 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Haritada Seçilebilir Konumlar"
            : "Plotted Archival Locations"}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {visibleMarkers.map((m) => {
            const active = !selectedHeritage && activeCase?.id === m.vaka.id;
            return (
              <button
                key={m.vaka.id}
                type="button"
                onClick={() => {
                  setSelectedHeritage(null);
                  setSelectedCaseId(m.vaka.id);
                }}
                className={`rounded border px-2 py-1 text-left font-mono-code text-[11px] transition-colors ${
                  active
                    ? "border-[var(--navy)] bg-[var(--navy-solid)] text-[#F5F2EB]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
                }`}
              >
                {m.vaka.donem} · {m.vaka.cografya.split("(")[0].split(",")[0].trim()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
