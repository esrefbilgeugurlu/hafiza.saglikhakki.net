"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Eye, EyeOff } from "lucide-react";
import type { Locale, NesneKarti, Vaka } from "@/types/archive";
import type { UiStrings } from "@/lib/archive-data";
import { useCaseDrawer } from "./CaseDrawerContext";
import { ObjectIllustration } from "./ObjectIllustration";

export function ObjectsGallery({
  nesneler,
  vakalar,
  locale,
  ui,
}: {
  nesneler: NesneKarti[];
  vakalar: Vaka[];
  locale: Locale;
  ui: UiStrings;
}) {
  const { openCase } = useCaseDrawer();
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(nesneler.map((n) => [n.id, true]))
  );

  const vakaMap = useMemo(
    () => new Map<string, Vaka>(vakalar.map((v) => [v.id, v])),
    [vakalar]
  );

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allShown = nesneler.every((n) => revealedIds[n.id]);
  const toggleAll = () => {
    const next = !allShown;
    setRevealedIds(Object.fromEntries(nesneler.map((n) => [n.id, next])));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <p className="font-mono-code text-xs text-[var(--ink-muted)]">
          {locale === "tr"
            ? `${nesneler.length} Gündelik Tıbbi Nesne — Görünür Yüz & Gizli Tarihsel Fatura`
            : `${nesneler.length} Everyday Medical Objects — Visible Surface & Hidden Historical Cost`}
        </p>

        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
        >
          {allShown ? (
            <>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "Gizli Faturaları Gizle (Atölye Modu)"
                  : "Hide Historical Costs (Workshop Mode)"}
              </span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {locale === "tr"
                  ? "Tüm Gizli Faturaları Göster"
                  : "Reveal All Historical Costs"}
              </span>
            </>
          )}
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {nesneler.map((item, idx) => {
          const isRevealed = Boolean(revealedIds[item.id]);
          const linkedCase = vakaMap.get(item.bagli_vaka_id);
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--navy)]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                  <div>
                    <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {locale === "tr" ? "NESNE" : "OBJECT"} #
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[var(--ink)]">
                      {item.nesne_adi}
                    </h2>
                  </div>

                  <div className="shrink-0 rounded border border-[var(--border)] bg-[var(--bg)] p-2 text-[var(--navy)]">
                    <ObjectIllustration id={item.id} />
                  </div>
                </div>

                {/* Visible Face */}
                <div className="mt-4">
                  <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--archive-blue)]">
                    {locale === "tr" ? "Görünür Yüzü" : "Visible Surface"}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]/90">
                    {item.gorunen_yuz}
                  </p>
                </div>

                {/* Hidden Cost */}
                <div className="mt-4 rounded border border-[var(--burgundy)]/30 bg-[var(--burgundy)]/5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
                      {locale === "tr" ? "Gizli Fatura" : "Hidden Cost"}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCard(item.id)}
                      className="font-mono-code text-[11px] underline decoration-dotted underline-offset-4 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    >
                      {isRevealed
                        ? locale === "tr"
                          ? "Gizle"
                          : "Hide"
                        : locale === "tr"
                          ? "Aç"
                          : "Reveal"}
                    </button>
                  </div>

                  {isRevealed ? (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                      {item.gizli_fatura}
                    </p>
                  ) : (
                    <p className="mt-2 font-mono-code text-xs italic text-[var(--ink-muted)]">
                      {locale === "tr"
                        ? "[ Atölye tartışması için gizlendi — görmek için 'Aç' düğmesine tıklayın ]"
                        : "[ Hidden for workshop reflection — click 'Reveal' to inspect ]"}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                  {linkedCase
                    ? `${linkedCase.donem} · ${linkedCase.cografya}`
                    : locale === "tr"
                      ? "Arşiv Dosyası"
                      : "Archival Dossier"}
                </span>
                <button
                  type="button"
                  onClick={() => openCase(item.bagli_vaka_id)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
                >
                  <span>{ui.labels.inspect_archive}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
