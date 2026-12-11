"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  FileSearch,
  MapPin,
  Scale,
  ShieldAlert,
  Sparkles,
  UserX,
  X,
} from "lucide-react";
import { useCaseDrawer } from "./CaseDrawerContext";
import { isSpecialTransparencyCase } from "@/lib/archive-data";

type TabKey = "iktidar" | "isimler" | "direnis" | "bugun_kaynak";

export function CaseDrawer() {
  const { activeCase, closeCase, locale, ui } = useCaseDrawer();
  const [activeTab, setActiveTab] = useState<TabKey>("iktidar");
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeCase) {
      setActiveTab("iktidar");
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 40);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
    return undefined;
  }, [activeCase]);

  useEffect(() => {
    if (!activeCase) return undefined;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCase();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCase, closeCase]);

  if (!activeCase) return null;

  const isSpecial = isSpecialTransparencyCase(activeCase);

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    {
      key: "iktidar",
      label: ui.drawer_tabs.iktidar,
      icon: <Scale className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    {
      key: "isimler",
      label: ui.drawer_tabs.isimler,
      icon: <UserX className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    {
      key: "direnis",
      label: ui.drawer_tabs.direnis,
      icon: <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    {
      key: "bugun_kaynak",
      label: ui.drawer_tabs.bugun_kaynak,
      icon: <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#141311]/70 backdrop-blur-[2px] transition-opacity"
        onClick={closeCase}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] shadow-2xl">
        {/* Top Archive Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {activeCase.id}
            </span>
            <span className="text-[var(--border)]">•</span>
            <span className="inline-flex items-center gap-1 rounded border border-[var(--archive-blue)]/40 bg-[var(--archive-blue)]/10 px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--archive-blue)]">
              <FileSearch className="h-3 w-3" aria-hidden="true" />
              {activeCase.kanit_seviyesi}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCase}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]"
            aria-label={ui.labels.close}
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{ui.labels.close}</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          {/* Meta Chips */}
          <div className="mb-3 flex flex-wrap items-center gap-2 font-mono-code text-xs text-[var(--ink-muted)]">
            <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-medium text-[var(--ink)]">
              {activeCase.donem}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {activeCase.cografya}
            </span>
            <span className="rounded border border-[var(--border)] px-2 py-0.5">
              {activeCase.kapsam}
            </span>
          </div>

          <h2
            id="case-drawer-title"
            className="font-serif-display text-2xl font-semibold leading-snug tracking-tight text-[var(--ink)] sm:text-3xl"
          >
            {activeCase.baslik}
          </h2>

          {/* Axes of Power */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeCase.eksenler.map((eksen) => (
              <span
                key={eksen}
                className="rounded-full border border-[var(--burgundy)]/35 bg-[var(--burgundy)]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--burgundy)]"
              >
                {eksen}
              </span>
            ))}
          </div>

          {/* Summary */}
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--ink)]/95">
            {activeCase.ozet}
          </p>

          {/* Mandatory Uncertainty & Archival Limits Box */}
          <div
            className={`mt-5 rounded-md border p-4 ${
              isSpecial
                ? "border-[var(--amber-border)] bg-[var(--amber-bg)]"
                : "border-[var(--archive-blue)]/35 bg-[var(--surface)]"
            }`}
          >
            <div className="mb-1.5 flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wide">
              {isSpecial ? (
                <>
                  <AlertTriangle
                    className="h-4 w-4 text-[var(--amber-border)]"
                    aria-hidden="true"
                  />
                  <span className="text-[var(--amber-border)]">
                    {ui.labels.myth_vs_archive_box}
                  </span>
                </>
              ) : (
                <>
                  <ShieldAlert
                    className="h-4 w-4 text-[var(--archive-blue)]"
                    aria-hidden="true"
                  />
                  <span className="text-[var(--archive-blue)]">
                    {ui.labels.uncertainty_box}
                  </span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink)]/90">
              {activeCase.belirsizlik_ve_sinir}
            </p>
          </div>

          {/* 4-Tab Bar */}
          <div
            role="tablist"
            aria-label={activeCase.baslik}
            className="mt-6 grid grid-cols-2 gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-1 sm:grid-cols-4"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`tab-${tab.key}`}
                  aria-controls={`panel-${tab.key}`}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-center text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--navy)] ${
                    selected
                      ? "bg-[var(--surface)] text-[var(--navy)] shadow-sm ring-1 ring-[var(--border)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tab.icon}
                  <span className="leading-tight">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          <div className="mt-5 rounded-md border border-[var(--border)] bg-[var(--surface)] p-5">
            {activeTab === "iktidar" && (
              <div
                role="tabpanel"
                id="panel-iktidar"
                aria-labelledby="tab-iktidar"
                className="space-y-3"
              >
                <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
                  {ui.drawer_tabs.iktidar}
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                  {activeCase.iktidar_faili_ve_mekanizma}
                </p>
              </div>
            )}

            {activeTab === "isimler" && (
              <div
                role="tabpanel"
                id="panel-isimler"
                aria-labelledby="tab-isimler"
                className="space-y-4"
              >
                <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  {ui.drawer_tabs.isimler}
                </div>
                <ul className="space-y-2">
                  {activeCase.silinen_isimler.map((isim, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded border border-dashed border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm leading-relaxed"
                    >
                      <span className="mt-0.5 font-mono-code text-xs text-[var(--ink-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{isim}</span>
                    </li>
                  ))}
                </ul>

                {activeCase.arastirma_notu_adsizlik && (
                  <div className="rounded border border-[var(--border)] bg-[var(--surface-muted)]/60 p-3.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    <span className="mb-1 block font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)]">
                      {locale === "tr"
                        ? "Arşivsel Adsızlık Notu"
                        : "Note on Archival Anonymity"}
                    </span>
                    {activeCase.arastirma_notu_adsizlik}
                  </div>
                )}
              </div>
            )}

            {activeTab === "direnis" && (
              <div
                role="tabpanel"
                id="panel-direnis"
                aria-labelledby="tab-direnis"
                className="space-y-3"
              >
                <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                  {ui.drawer_tabs.direnis}
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                  {activeCase.direnis_ve_karsi_bellek}
                </p>
              </div>
            )}

            {activeTab === "bugun_kaynak" && (
              <div
                role="tabpanel"
                id="panel-bugun_kaynak"
                aria-labelledby="tab-bugun_kaynak"
                className="space-y-5"
              >
                <div>
                  <div className="mb-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
                    {locale === "tr" ? "Bugünkü İzi" : "Contemporary Trace"}
                  </div>
                  <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                    {activeCase.bugunku_izi}
                  </p>
                </div>

                <div className="border-t border-[var(--border)] pt-4">
                  <div className="mb-3 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--archive-blue)]">
                    {ui.labels.sources} ({activeCase.kaynaklar.length})
                  </div>
                  <ul className="space-y-2.5">
                    {activeCase.kaynaklar.map((src, idx) => (
                      <li
                        key={idx}
                        className="rounded border border-[var(--border)] bg-[var(--bg)] p-3 text-sm"
                      >
                        <span className="mb-1 inline-block rounded bg-[var(--archive-blue)]/10 px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--archive-blue)]">
                          {src.tur}
                        </span>
                        <p className="mt-1 leading-relaxed text-[var(--ink)]/90">
                          {src.referans}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
