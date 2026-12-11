"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BookMarked,
  BookOpen,
  ExternalLink,
  FileText,
  History,
  Search,
} from "lucide-react";
import type {
  BirincilBelgeKaydi,
  GlossaryTerm,
  Locale,
  RevisionLogEntry,
  Vaka,
} from "@/types/archive";
import {
  classifySourceTier,
  getSourceTierBadgeLabel,
  isSpecialTransparencyCase,
  resolveCitationLink,
  type AggregatedCitation,
  type MethodologyPrinciple,
  type UiStrings,
} from "@/lib/archive-data";
import { useCaseDrawer } from "./CaseDrawerContext";

export function MethodologyView({
  principles,
  glossary,
  revisionLog,
  primaryDocs,
  vakalar,
  citations,
  locale,
  ui,
}: {
  principles: MethodologyPrinciple[];
  glossary: GlossaryTerm[];
  revisionLog: RevisionLogEntry[];
  primaryDocs: BirincilBelgeKaydi[];
  vakalar: Vaka[];
  citations: AggregatedCitation[];
  locale: Locale;
  ui: UiStrings;
}) {
  const { openCase } = useCaseDrawer();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");

  const specialCases = useMemo(
    () => vakalar.filter((v) => isSpecialTransparencyCase(v)),
    [vakalar]
  );

  const sourceTypes = useMemo(
    () => Array.from(new Set(citations.map((c) => c.tur))).sort(),
    [citations]
  );

  const filteredCitations = useMemo(() => {
    const q = query.trim().toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US");
    return citations.filter((c) => {
      if (typeFilter !== "ALL" && c.tur !== typeFilter) return false;
      if (!q) return true;
      return `${c.referans} ${c.linkedTitle} ${c.tur} ${c.period}`
        .toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US")
        .includes(q);
    });
  }, [citations, query, typeFilter, locale]);

  return (
    <div className="space-y-12">
      {/* 4 Methodology Principles */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
          {locale === "tr"
            ? "Dört Metodoloji ve Arşiv Etiği İlkesi"
            : "Four Principles of Archival & Visual Methodology"}
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {principles.map((p, idx) => (
            <article
              key={idx}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <span className="font-mono-code text-xs font-semibold text-[var(--navy)]">
                0{idx + 1}
              </span>
              <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-[var(--ink)]">
                {p.baslik}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink)]/90">
                {p.aciklama}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Myth vs Archive & Lost Primary Records Showcase */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle
            className="h-5 w-5 text-[var(--amber-border)]"
            aria-hidden="true"
          />
          <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
            {locale === "tr"
              ? "Söylenti vs. Arşiv ve Kayıp Birincil Kayıt Sınavları"
              : "Myth vs. Archive & Lost Primary Record Benchmarks"}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {specialCases.map((vaka) => (
            <article
              key={vaka.id}
              className="flex flex-col justify-between rounded-md border border-[var(--amber-border)] bg-[var(--amber-bg)] p-5"
            >
              <div>
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--amber-border)]">
                  {vaka.kanit_seviyesi}
                </span>
                <h3 className="mt-2 font-serif-display text-lg font-semibold leading-snug text-[var(--ink)]">
                  {vaka.baslik}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink)]/90">
                  {vaka.belirsizlik_ve_sinir}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openCase(vaka.id)}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
              >
                <span>{ui.labels.inspect_archive}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Archive Revision & Correction Log */}
      {revisionLog.length > 0 && (
        <section
          id="duzeltme-gunlugu"
          className="space-y-4 rounded-md border border-[var(--border)] bg-[var(--surface)] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-[var(--navy)]" aria-hidden="true" />
              <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                {locale === "tr"
                  ? "Düzeltmeler ve Güncellemeler Günlüğü"
                  : "Archive Revision & Correction Log"}
              </h2>
            </div>
            <span className="font-mono-code text-xs text-[var(--ink-muted)]">
              {revisionLog.length}{" "}
              {locale === "tr" ? "Kayıtlı Güncelleme" : "Logged Revisions"}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
            {locale === "tr"
              ? "Arşivdeki tarihsel düzeltmeler, kaynak eklemeleri ve metodolojik revizyonlar şeffaflık amacıyla tarih ve sürüm bilgisiyle burada kayıt altına alınır."
              : "Historical corrections, citation additions, and methodological updates are transparently logged below by date and version."}
          </p>

          <ol className="space-y-3 border-l-2 border-[var(--navy)]/30 pl-4 sm:pl-5">
            {revisionLog.map((entry, idx) => (
              <li
                key={`${entry.surum}-${idx}`}
                className="relative rounded border border-[var(--border)] bg-[var(--bg)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                  <span className="rounded bg-[var(--navy-solid)] px-2 py-0.5 font-semibold text-[#F5F2EB]">
                    {entry.surum} · {entry.tarih}
                  </span>
                  {entry.bagli_vaka_id && (
                    <button
                      type="button"
                      onClick={() => openCase(entry.bagli_vaka_id!)}
                      className="inline-flex items-center gap-1 font-medium text-[var(--navy)] hover:underline"
                    >
                      <span>{ui.labels.inspect_archive}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <h3 className="mt-2 font-serif-display text-base font-semibold text-[var(--ink)]">
                  {entry.baslik}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]/90 sm:text-sm">
                  {entry.aciklama}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Primary Historical Document Showcase */}
      {primaryDocs.length > 0 && (
        <section id="birincil-belgeler" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-[var(--green)]" aria-hidden="true" />
              <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                {locale === "tr"
                  ? `Birincil Belge Seçkisi (${primaryDocs.length} Özgün Kayıt)`
                  : `Primary Archival Document Showcase (${primaryDocs.length} Records)`}
              </h2>
            </div>
            <span className="font-mono-code text-xs text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Kanun · Sicil · Genelge · Mahkeme Kararı"
                : "Statutes · Registers · Directives · Judgments"}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
            {locale === "tr"
              ? "Bibliyografya listesinin ötesinde, vaka iddialarının dayandığı özgün yasa maddeleri, kadı sicilleri, bakanlık genelgeleri ve mahkeme hükümlerinden seçilen birincil belgeler."
              : "Moving beyond secondary bibliography lists: verified statutory clauses, Sharia court deeds, ministerial directives, and judicial holdings that substantiate core claims across the archive."}
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {primaryDocs.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
                    <span className="rounded border border-[var(--green)]/35 bg-[var(--green)]/10 px-2 py-0.5 font-semibold text-[var(--green)]">
                      {doc.belge_turu}
                    </span>
                    <span className="text-[var(--ink-muted)]">{doc.tarih}</span>
                  </div>

                  <h3 className="font-serif-display text-lg font-semibold leading-snug text-[var(--ink)]">
                    {doc.baslik}
                  </h3>

                  <div className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                    {doc.arsiv_kunyesi}
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--ink)]/90 sm:text-sm">
                    {doc.ozgun_hukum_veya_ozet}
                  </p>

                  <div className="rounded bg-[var(--bg)] p-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    <strong className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--navy)]">
                      {locale === "tr"
                        ? "Desteklediği Tarihsel İddia: "
                        : "Substantiated Claim: "}
                    </strong>
                    {doc.destekledigi_iddia}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  <a
                    href={doc.acik_erisim_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
                  >
                    <span>{doc.acik_erisim_etiketi}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => openCase(doc.bagli_vaka_id)}
                    className="inline-flex items-center gap-1 rounded border border-[var(--navy)]/35 bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
                  >
                    <span>{ui.labels.inspect_archive}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Bilingual Concept & Historical Terminology Glossary */}
      {glossary.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-[var(--burgundy)]" aria-hidden="true" />
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
              {locale === "tr"
                ? `Temel Kavramlar ve Tarihsel Terimler Sözlüğü (${glossary.length} Terim)`
                : `Key Concepts & Historical Terminology Glossary (${glossary.length} Terms)`}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {glossary.map((item) => (
              <article
                key={item.terim}
                className="flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div>
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    {item.donem_veya_baglam}
                  </span>
                  <h3 className="mt-1 font-serif-display text-lg font-semibold leading-snug text-[var(--ink)]">
                    {item.terim}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink)]/90 sm:text-sm">
                    {item.aciklama}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => openCase(item.bagli_vaka_id)}
                    className="inline-flex items-center gap-1 font-mono-code text-xs font-medium text-[var(--navy)] hover:underline"
                  >
                    <span>
                      {locale === "tr" ? "İlgili vaka dosyasını aç" : "Open linked case dossier"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Searchable Academic Bibliography */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[var(--navy)]" aria-hidden="true" />
            <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
              {locale === "tr"
                ? `Toplu Akademik Kaynakça (${citations.length} Kayıt)`
                : `Master Academic Bibliography (${citations.length} Entries)`}
            </h2>
          </div>

          <span className="font-mono-code text-xs text-[var(--ink-muted)]">
            {filteredCitations.length} / {citations.length}
          </span>
        </div>

        <div className="grid gap-3 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-12">
          <div className="relative md:col-span-8">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                locale === "tr"
                  ? "Yazar, arşiv, kanun, dergi veya vaka adı ara..."
                  : "Search author, archive, statute, journal, or case..."
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] py-2 pl-9 pr-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--navy)] focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label={locale === "tr" ? "Kaynak Türü" : "Source Type"}
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--navy)] focus:outline-none"
            >
              <option value="ALL">{ui.labels.filter_all}</option>
              {sourceTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ul className="space-y-2.5">
          {filteredCitations.map((item) => {
            const tier = classifySourceTier(item.tur);
            const citationLink = resolveCitationLink(item, locale);
            const tierCls =
              tier === "primary"
                ? "border-[var(--green)]/35 bg-[var(--green)]/10 text-[var(--green)]"
                : tier === "academic"
                  ? "border-[var(--archive-blue)]/35 bg-[var(--archive-blue)]/10 text-[var(--archive-blue)]"
                  : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-muted)]";

            return (
              <li
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded border px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider ${tierCls}`}
                    >
                      {getSourceTierBadgeLabel(tier, locale)}
                    </span>
                    <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--ink-muted)]">
                      {item.tur}
                    </span>
                    <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                      {item.period} · {item.linkedTitle}
                    </span>
                    {citationLink && (
                      <a
                        href={citationLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
                      >
                        <span>{citationLink.label}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink)]">
                    {item.referans}
                  </p>
                  {item.kanit_notu && (
                    <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                      <strong className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--navy)]">
                        {locale === "tr" ? "Dayanak: " : "Supports: "}
                      </strong>
                      {item.kanit_notu}
                    </p>
                  )}
                </div>

                {item.linkedCaseIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => openCase(item.linkedCaseIds[0])}
                    className="inline-flex shrink-0 items-center gap-1 self-start rounded border border-[var(--navy)]/40 bg-[var(--bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB] sm:self-center"
                  >
                    <span>{ui.labels.inspect_archive}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
