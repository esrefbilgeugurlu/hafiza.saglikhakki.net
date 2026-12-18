"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Globe2,
  Landmark,
  MapPin,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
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

export type AtlasMapCaseSummary = Pick<
  Vaka,
  "id" | "baslik" | "donem" | "cografya" | "kapsam" | "ozet"
>;

interface PlacedMarker {
  id: string;
  vaka: AtlasMapCaseSummary;
  x: number;
  y: number;
  site: string;
  regional: boolean;
  isSecondary: boolean;
}

interface ViewCenter {
  x: number;
  y: number;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;

const WORLD_PRESETS: {
  id: string;
  label: { tr: string; en: string };
  zoom: number;
  center: ViewCenter;
}[] = [
  {
    id: "world",
    label: { tr: "Tüm Dünya", en: "Full World" },
    zoom: 1,
    center: { x: 500, y: 250 },
  },
  {
    id: "europe",
    label: { tr: "Avrupa & Akdeniz", en: "Europe & Med." },
    zoom: 2.8,
    center: { x: 545, y: 145 },
  },
  {
    id: "namerica",
    label: { tr: "Kuzey Amerika", en: "North America" },
    zoom: 2.5,
    center: { x: 245, y: 165 },
  },
  {
    id: "asiaafrica",
    label: { tr: "Asya & Afrika", en: "Asia & Africa" },
    zoom: 2.1,
    center: { x: 655, y: 235 },
  },
];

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

function inRegionBounds(lat: number, lng: number): boolean {
  const b = geoPaths.region.bounds;
  return lng >= b.minLng && lng <= b.maxLng && lat >= b.minLat && lat <= b.maxLat;
}

function clampCenter(
  center: ViewCenter,
  zoom: number,
  mapHeight: number
): ViewCenter {
  const vw = 1000 / zoom;
  const vh = mapHeight / zoom;
  return {
    x: Math.max(vw / 2, Math.min(1000 - vw / 2, center.x)),
    y: Math.max(vh / 2, Math.min(mapHeight - vh / 2, center.y)),
  };
}

export function AtlasGeoMap({
  filteredCases,
  allCases,
  locale,
  ui,
  initialMapMode = "world",
  onMapModeChange,
}: {
  filteredCases: AtlasMapCaseSummary[];
  allCases: AtlasMapCaseSummary[];
  locale: Locale;
  ui: UiStrings;
  initialMapMode?: MapProjection;
  onMapModeChange?: (mode: MapProjection) => void;
}) {
  const { openCase } = useCaseDrawer();
  const [mapMode, setMapMode] = useState<MapProjection>(initialMapMode);
  const [showHeritage, setShowHeritage] = useState(true);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    filteredCases[0]?.id ?? allCases[0]?.id ?? ""
  );
  const [selectedHeritage, setSelectedHeritage] =
    useState<RegionalHeritageSite | null>(null);

  const [zoom, setZoom] = useState<number>(1);
  const [center, setCenter] = useState<ViewCenter>({
    x: 500,
    y: initialMapMode === "world" ? 250 : 270,
  });

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startClientX: number;
    startClientY: number;
    startCenter: ViewCenter;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    startCenter: { x: 500, y: 250 },
    moved: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  const mapHeight = mapMode === "world" ? 500 : 540;

  useEffect(() => {
    if (initialMapMode !== mapMode) {
      setMapMode(initialMapMode);
      setZoom(1);
      setCenter({ x: 500, y: initialMapMode === "world" ? 250 : 270 });
      setSelectedHeritage(null);
    }
  }, [initialMapMode, mapMode]);

  const switchMapMode = (nextMode: MapProjection) => {
    setMapMode(nextMode);
    setSelectedHeritage(null);
    setZoom(1);
    setCenter({ x: 500, y: nextMode === "world" ? 250 : 270 });
    onMapModeChange?.(nextMode);
  };

  const applyZoom = (nextZoomRaw: number, targetCenter?: ViewCenter) => {
    const nextZoom = Math.max(
      MIN_ZOOM,
      Math.min(MAX_ZOOM, Number(nextZoomRaw.toFixed(2)))
    );
    const nextCenter = clampCenter(targetCenter ?? center, nextZoom, mapHeight);
    setZoom(nextZoom);
    setCenter(nextCenter);
  };

  const resetView = () => {
    setZoom(1);
    setCenter({ x: 500, y: mapHeight / 2 });
  };

  const filteredIds = useMemo(
    () => new Set(filteredCases.map((c) => c.id)),
    [filteredCases]
  );

  const visibleMarkers = useMemo(() => {
    const placed: PlacedMarker[] = [];

    const pushPin = (
      id: string,
      vaka: AtlasMapCaseSummary,
      lat: number,
      lng: number,
      site: string,
      isSecondary: boolean
    ) => {
      if (mapMode === "region" && !inRegionBounds(lat, lng)) {
        return;
      }

      let [x, y] =
        mapMode === "world"
          ? projectWorld(lat, lng)
          : projectRegion(lat, lng);

      // Gentle deterministic spiral decluster when markers overlap closely
      let attempts = 0;
      while (
        placed.some((p) => Math.hypot(p.x - x, p.y - y) < 10) &&
        attempts < 8
      ) {
        const angle = (attempts * Math.PI) / 4;
        const dist = 9 + attempts * 1.4;
        x += Math.cos(angle) * dist;
        y += Math.sin(angle) * dist;
        attempts++;
      }

      placed.push({
        id,
        vaka,
        x: Math.max(12, Math.min(988, x)),
        y: Math.max(12, Math.min(mapHeight - 12, y)),
        site,
        regional: isRegionalOttomanOrTurkey(vaka.kapsam),
        isSecondary,
      });
    };

    filteredCases.forEach((vaka) => {
      const coord = CASE_COORDINATES[vaka.id];
      if (!coord) return;

      pushPin(
        `${vaka.id}-primary`,
        vaka,
        coord.lat,
        coord.lng,
        coord.site[locale],
        false
      );

      coord.secondary?.forEach((sec, idx) => {
        pushPin(
          `${vaka.id}-sec-${idx}`,
          vaka,
          sec.lat,
          sec.lng,
          sec.site[locale],
          true
        );
      });
    });

    return placed;
  }, [filteredCases, mapMode, mapHeight, locale]);

  const uniqueVisibleCases = useMemo(() => {
    const seen = new Set<string>();
    const list: AtlasMapCaseSummary[] = [];
    for (const marker of visibleMarkers) {
      if (!seen.has(marker.vaka.id)) {
        seen.add(marker.vaka.id);
        list.push(marker.vaka);
      }
    }
    return list;
  }, [visibleMarkers]);

  const activeCase = useMemo(() => {
    if (selectedCaseId && filteredIds.has(selectedCaseId)) {
      return filteredCases.find((c) => c.id === selectedCaseId) ?? null;
    }
    return uniqueVisibleCases[0] ?? filteredCases[0] ?? allCases[0] ?? null;
  }, [selectedCaseId, filteredIds, filteredCases, uniqueVisibleCases, allCases]);

  const activeCoord = activeCase ? CASE_COORDINATES[activeCase.id] : null;

  const activeCaseMarkers = useMemo(() => {
    if (!activeCase || selectedHeritage) return null;
    const casePins = visibleMarkers.filter((m) => m.vaka.id === activeCase.id);
    const primaryPin = casePins.find((m) => !m.isSecondary) ?? null;
    const secondaryPins = casePins.filter((m) => m.isSecondary);
    if (!primaryPin || secondaryPins.length === 0) return null;
    return { primaryPin, secondaryPins };
  }, [activeCase, selectedHeritage, visibleMarkers]);

  const vw = 1000 / zoom;
  const vh = mapHeight / zoom;
  const clampedCenter = clampCenter(center, zoom, mapHeight);
  const vx = clampedCenter.x - vw / 2;
  const vy = clampedCenter.y - vh / 2;

  const markerScale = 1 / Math.pow(zoom, 0.55);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (zoom <= 1 || e.button !== 0) return;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startCenter: clampedCenter,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    if (!drag.active || !svgRef.current) return;
    const dxPx = e.clientX - drag.startClientX;
    const dyPx = e.clientY - drag.startClientY;
    if (!drag.moved && Math.hypot(dxPx, dyPx) < 4) return;

    if (!drag.moved) {
      drag.moved = true;
      setIsDragging(true);
      try {
        svgRef.current.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }

    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const svgDx = (dxPx / rect.width) * vw;
    const svgDy = (dyPx / rect.height) * vh;

    setCenter(
      clampCenter(
        {
          x: drag.startCenter.x - svgDx,
          y: drag.startCenter.y - svgDy,
        },
        zoom,
        mapHeight
      )
    );
  };

  const endDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current.active) return;
    if (dragRef.current.moved && svgRef.current) {
      try {
        svgRef.current.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors
      }
    }
    dragRef.current.active = false;
    setIsDragging(false);
    // Defer resetting moved briefly so click handler on child marker isn't triggered after a drag
    setTimeout(() => {
      dragRef.current.moved = false;
    }, 30);
  };

  const selectPin = (vakaId: string) => {
    if (dragRef.current.moved) return;
    setSelectedHeritage(null);
    setSelectedCaseId(vakaId);
  };

  return (
    <div className="space-y-4">
      {/* Map Header Controls */}
      <div className="space-y-3 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => switchMapMode("world")}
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
              onClick={() => switchMapMode("region")}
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
                  : "Ottoman & Türkiye Focus"}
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

          {/* Zoom Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono-code text-[11px] text-[var(--ink-muted)]">
              {zoom.toFixed(1)}×
            </span>
            <button
              type="button"
              onClick={() => applyZoom(zoom * 1.4)}
              disabled={zoom >= MAX_ZOOM}
              aria-label={locale === "tr" ? "Yakınlaştır" : "Zoom in"}
              className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 font-mono-code text-[11px] text-[var(--ink)] hover:border-[var(--navy)] disabled:opacity-40"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => applyZoom(zoom / 1.4)}
              disabled={zoom <= MIN_ZOOM}
              aria-label={locale === "tr" ? "Uzaklaştır" : "Zoom out"}
              className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 font-mono-code text-[11px] text-[var(--ink)] hover:border-[var(--navy)] disabled:opacity-40"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={resetView}
                className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 font-mono-code text-[11px] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>{locale === "tr" ? "Sıfırla" : "Reset"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Regional Presets & Legend Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-2.5">
          {mapMode === "world" ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                {locale === "tr" ? "Bölge Odak:" : "Focus:"}
              </span>
              {WORLD_PRESETS.map((preset) => {
                const isActive =
                  Math.abs(zoom - preset.zoom) < 0.25 &&
                  Math.hypot(
                    clampedCenter.x - preset.center.x,
                    clampedCenter.y - preset.center.y
                  ) < 60;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyZoom(preset.zoom, preset.center)}
                    className={`rounded border px-2 py-0.5 font-mono-code text-[10px] transition-colors ${
                      isActive
                        ? "border-[var(--navy)] bg-[var(--navy-solid)] text-[#F5F2EB]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {preset.label[locale]}
                  </button>
                );
              })}
              {zoom > 1 && (
                <span className="ml-1 text-[10px] text-[var(--ink-muted)]">
                  {locale === "tr"
                    ? "(Haritayı sürükleyerek kaydırabilirsiniz)"
                    : "(Drag map to pan)"}
                </span>
              )}
            </div>
          ) : (
            <div className="text-[11px] text-[var(--ink-muted)]">
              {locale === "tr"
                ? zoom > 1
                  ? "Osmanlı ve Türkiye odaklı görünüm — haritayı sürükleyerek kaydırabilirsiniz."
                  : "Osmanlı, Kızıldeniz/El-Tor ve Cumhuriyet Türkiye'si vaka ve kurum mirası konumları."
                : zoom > 1
                  ? "Ottoman & Türkiye focus view — drag map to pan."
                  : "Ottoman, Red Sea/El-Tor, and Republican Türkiye archival sites and heritage landmarks."}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 font-mono-code text-[11px] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-[#F5F2EB] bg-[var(--navy-solid)]" />
              <span>{locale === "tr" ? "Küresel Vaka" : "Global Dossier"}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-[#F5F2EB] bg-[var(--burgundy)]" />
              <span>
                {locale === "tr"
                  ? "Osmanlı / Türkiye"
                  : "Ottoman / Türkiye"}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-dashed border-[var(--navy)] bg-transparent" />
              <span>
                {locale === "tr" ? "İkincil Saha" : "Secondary Site"}
              </span>
            </span>
            {mapMode === "region" && showHeritage && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rotate-45 border border-[#F5F2EB] bg-[var(--green)]" />
                <span>
                  {locale === "tr" ? "Sağlık Mirası" : "Health Heritage"}
                </span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Map + Side Dossier Preview */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)] lg:col-span-8">
          <svg
            ref={svgRef}
            viewBox={`${vx.toFixed(2)} ${vy.toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`}
            role="img"
            aria-label={
              locale === "tr"
                ? "Tıbbın Hafızası Coğrafi Vaka Haritası"
                : "Memory of Medicine Geographic Case Map"
            }
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={`block h-auto w-full select-none bg-[var(--surface-muted)] ${
              zoom > 1
                ? isDragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : ""
            }`}
          >
            {/* Subtle Cartographic Grid */}
            <g
              stroke="var(--border)"
              strokeWidth={0.6 * markerScale}
              strokeDasharray={`${3 * markerScale} ${4 * markerScale}`}
            >
              {[125, 250, 375, 500, 625, 750, 875].map((x) => (
                <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={mapHeight} />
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
                strokeWidth={0.9 * markerScale}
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
                      strokeWidth={(isTr ? 1.3 : 0.8) * markerScale}
                      opacity={isTr ? 1 : 0.72}
                    />
                  );
                })}
              </g>
            )}

            {/* Connecting Arcs for Active Multi-Site Case */}
            {activeCaseMarkers && (
              <g>
                {activeCaseMarkers.secondaryPins.map((secPin) => {
                  const stroke = activeCaseMarkers.primaryPin.regional
                    ? "var(--burgundy)"
                    : "var(--navy)";
                  return (
                    <line
                      key={`arc-${secPin.id}`}
                      x1={activeCaseMarkers.primaryPin.x}
                      y1={activeCaseMarkers.primaryPin.y}
                      x2={secPin.x}
                      y2={secPin.y}
                      stroke={stroke}
                      strokeWidth={1.6 * markerScale}
                      strokeDasharray={`${4 * markerScale} ${3 * markerScale}`}
                      opacity="0.65"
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
                const size = (isSelected ? 13 : 10) * markerScale;
                return (
                  <g
                    key={site.id}
                    transform={`translate(${sx}, ${sy})`}
                    role="button"
                    tabIndex={0}
                    aria-label={site.name[locale]}
                    onClick={() => {
                      if (dragRef.current.moved) return;
                      setSelectedHeritage(site);
                    }}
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
                      x={-size / 2}
                      y={-size / 2}
                      width={size}
                      height={size}
                      transform="rotate(45)"
                      fill="var(--green)"
                      stroke="#F5F2EB"
                      strokeWidth={1.4 * markerScale}
                    />
                  </g>
                );
              })}

            {/* Case Pins (Primary + Secondary) */}
            {visibleMarkers.map((m) => {
              const isSelected =
                !selectedHeritage && activeCase?.id === m.vaka.id;
              const baseR = m.isSecondary
                ? isSelected
                  ? 6.4
                  : 4.1
                : isSelected
                  ? 8.5
                  : 5.5;
              const radius = baseR * markerScale;
              const fill = m.regional
                ? "var(--burgundy)"
                : "var(--navy-solid)";
              return (
                <g
                  key={m.id}
                  transform={`translate(${m.x}, ${m.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${m.vaka.baslik} · ${m.site} (${m.vaka.donem})`}
                  onClick={() => selectPin(m.vaka.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectPin(m.vaka.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <title>
                    {m.vaka.baslik} · {m.site} ({m.vaka.donem})
                  </title>
                  {isSelected && (
                    <circle
                      r={(m.isSecondary ? 10.5 : 13.5) * markerScale}
                      fill="none"
                      stroke={fill}
                      strokeWidth={1.4 * markerScale}
                      strokeDasharray={
                        m.isSecondary
                          ? `${2.5 * markerScale} ${2 * markerScale}`
                          : undefined
                      }
                      opacity="0.65"
                    />
                  )}
                  <circle
                    r={radius}
                    fill={m.isSecondary ? "#F5F2EB" : fill}
                    stroke={m.isSecondary ? fill : "#F5F2EB"}
                    strokeWidth={1.6 * markerScale}
                  />
                  {m.isSecondary && (
                    <circle r={radius * 0.48} fill={fill} />
                  )}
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
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--burgundy)]"
                  aria-hidden="true"
                />
                <span>{activeCoord?.site[locale] ?? activeCase.cografya}</span>
              </div>

              {activeCoord?.secondary && activeCoord.secondary.length > 0 && (
                <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-2.5">
                  <div className="mb-1.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {locale === "tr"
                      ? `Bağlı İkincil Sahalar (${activeCoord.secondary.length})`
                      : `Linked Secondary Sites (${activeCoord.secondary.length})`}
                  </div>
                  <ul className="space-y-1 text-[11px] leading-snug text-[var(--ink)]/90">
                    {activeCoord.secondary.map((sec, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--navy)]" />
                        <span>{sec.site[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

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
              ? `Haritada ${uniqueVisibleCases.length} dosya, toplam ${visibleMarkers.length} coğrafi işaret gösteriliyor.`
              : `${uniqueVisibleCases.length} dossiers (${visibleMarkers.length} total geographic pins) plotted.`}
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
          {uniqueVisibleCases.map((vaka) => {
            const active = !selectedHeritage && activeCase?.id === vaka.id;
            const secCount = CASE_COORDINATES[vaka.id]?.secondary?.length ?? 0;
            return (
              <button
                key={vaka.id}
                type="button"
                onClick={() => {
                  setSelectedHeritage(null);
                  setSelectedCaseId(vaka.id);
                }}
                className={`rounded border px-2 py-1 text-left font-mono-code text-[11px] transition-colors ${
                  active
                    ? "border-[var(--navy)] bg-[var(--navy-solid)] text-[#F5F2EB]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
                }`}
              >
                {vaka.donem} ·{" "}
                {vaka.cografya.split("(")[0].split(",")[0].trim()}
                {secCount > 0 ? ` (+${secCount})` : ""}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
