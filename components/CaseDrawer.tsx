"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileSearch,
  Frame,
  Link2,
  Mail,
  MapPin,
  Scale,
  ShieldAlert,
  Sparkles,
  UserCheck,
  UserX,
  X,
  ZoomIn,
} from "lucide-react";
import { useCaseDrawer } from "./CaseDrawerContext";
import { useImageLightbox } from "./ImageLightboxContext";
import { CaseCitationAndPrintBar } from "./CaseCitationAndPrintBar";
import { CopyEmailButton } from "./CopyEmailButton";
import { PrimaryDocFacsimileButton } from "./PrimaryDocFacsimileButton";
import {
  classifySourceTier,
  formatMediaDateLabel,
  formatMediaLicense,
  getBirincilBelgelerByVakaId,
  getCaseMedia,
  getOpenArchiveLinks,
  getSourceTierBadgeLabel,
  isSpecialTransparencyCase,
  resolveCitationLink,
} from "@/lib/archive-data";
import { ObjectIllustration } from "./ObjectIllustration";
import { responsiveImage } from "@/lib/responsive-image";

type TabKey = "iktidar" | "isimler" | "direnis" | "bugun_kaynak";

export function CaseDrawer() {
  const {
    activeCase,
    openCase,
    closeCase,
    locale,
    ui,
    vakalar,
    nesneler,
    golgeArsiv,
    etikCizelge,
  } = useCaseDrawer();
  const { openLightbox } = useImageLightbox();
  const [activeTab, setActiveTab] = useState<TabKey>("iktidar");
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeCase) {
      setActiveTab("iktidar");
      scrollContainerRef.current?.scrollTo({ top: 0 });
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

  const sortedCases = useMemo(
    () => [...vakalar].sort((a, b) => a.yil_siralama - b.yil_siralama),
    [vakalar]
  );

  if (!activeCase) return null;

  const isSpecial = isSpecialTransparencyCase(activeCase);
  const media = getCaseMedia(activeCase.id);
  const openArchives = getOpenArchiveLinks(activeCase, locale);
  const matchedPrimaryDocs = getBirincilBelgelerByVakaId(locale, activeCase.id);
  const primarySourceCount = activeCase.kaynaklar.filter(
    (k) => classifySourceTier(k.tur) === "primary"
  ).length;
  const academicSourceCount = activeCase.kaynaklar.filter(
    (k) => classifySourceTier(k.tur) === "academic"
  ).length;
  const otherSourceCount = activeCase.kaynaklar.filter(
    (k) => classifySourceTier(k.tur) === "other"
  ).length;
  const correctionSubject = encodeURIComponent(
    locale === "tr"
      ? `[Tıbbın Hafızası Düzeltme / Kaynak] ${activeCase.baslik} (${activeCase.id})`
      : `[Memory of Medicine Correction / Source] ${activeCase.baslik} (${activeCase.id})`
  );
  const correctionBody = encodeURIComponent(
    locale === "tr"
      ? `Dosya: ${activeCase.baslik}\nKalıcı URL: https://hafiza.saglikhakki.net/${locale}/atlas/${activeCase.id}\n\nÖnerilen kaynak veya düzeltme notu:\n`
      : `Dossier: ${activeCase.baslik}\nPermanent URL: https://hafiza.saglikhakki.net/${locale}/atlas/${activeCase.id}\n\nSuggested citation or correction:\n`
  );

  const matchedReclaimed = golgeArsiv.ismi_geri_verilenler.filter(
    (item) => item.bagli_vaka_id === activeCase.id
  );
  const matchedSilence = golgeArsiv.arsivsel_sessizlik.filter(
    (item) => item.bagli_vaka_id === activeCase.id
  );
  const matchedMilestones = etikCizelge.filter((m) =>
    m.bagli_vaka_idler.includes(activeCase.id)
  );
  const matchedObjects = nesneler.filter(
    (obj) => obj.bagli_vaka_id === activeCase.id
  );

  const currentIdx = sortedCases.findIndex((v) => v.id === activeCase.id);
  const prevCase = currentIdx > 0 ? sortedCases[currentIdx - 1] : null;
  const nextCase =
    currentIdx >= 0 && currentIdx < sortedCases.length - 1
      ? sortedCases[currentIdx + 1]
      : null;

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
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 sm:px-7">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="font-mono-code text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr"
                ? `DOSYA #${String(currentIdx + 1).padStart(2, "0")} / ${sortedCases.length}`
                : `DOSSIER #${String(currentIdx + 1).padStart(2, "0")} / ${sortedCases.length}`}
            </span>
            <span className="hidden text-[var(--border)] sm:inline">•</span>
            <span className="inline-flex items-center gap-1 rounded border border-[var(--archive-blue)]/40 bg-[var(--archive-blue)]/10 px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--archive-blue)]">
              <FileSearch className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{activeCase.kanit_seviyesi}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/${locale}/atlas/${activeCase.id}`}
              onClick={closeCase}
              className="hidden sm:inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono-code text-[11px] text-[var(--navy)] transition-colors hover:border-[var(--navy)] hover:underline"
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale === "tr" ? "Kalıcı Sayfa" : "Full URL"}</span>
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeCase}
              className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]"
              aria-label={ui.labels.close}
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>{ui.labels.close}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-4 py-5 sm:px-7 sm:py-6"
        >
          {activeCase.kanit_alt_notu && (
            <div className="mb-3 rounded border border-[var(--archive-blue)]/25 bg-[var(--archive-blue)]/5 px-3 py-1.5 font-mono-code text-[11px] leading-relaxed text-[var(--ink-muted)]">
              {activeCase.kanit_alt_notu}
            </div>
          )}

          {/* Meta Chips */}
          <div className="mb-3 flex flex-wrap items-center gap-2 font-mono-code text-xs text-[var(--ink-muted)]">
            <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-medium text-[var(--ink)]">
              {activeCase.donem}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{activeCase.cografya}</span>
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

          <CaseCitationAndPrintBar vaka={activeCase} locale={locale} isDrawer />

          {/* Verified Archival Visual Plate (when available) */}
          {media && (
            <figure className="mt-5 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)]">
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
                className="group relative flex w-full cursor-zoom-in items-center justify-center bg-[#EFEBE2] p-2.5 sm:p-4 dark:bg-[#1E1D1A] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
              >
                <img
                  {...responsiveImage(media.src, "(min-width: 768px) 640px, 100vw", { minOriginalWidth: 640 })}
                  alt={media.caption[locale]}
                  className="max-h-72 w-auto max-w-full rounded-sm object-contain transition-transform duration-200 group-hover:scale-[1.01] sm:max-h-80"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-[#141311]/80 px-2.5 py-1 font-mono-code text-[10px] font-medium text-[#F5F2EB] transition-colors group-hover:bg-[#13294B]">
                  <ZoomIn className="h-3 w-3" aria-hidden="true" />
                  <span>{locale === "tr" ? "Büyüt" : "Enlarge"}</span>
                </span>
              </button>
              <figcaption className="space-y-1 border-t border-[var(--border)] p-3 text-xs">
                <p className="leading-relaxed text-[var(--ink)]">
                  {media.caption[locale]}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[10px] text-[var(--ink-muted)]">
                  <span>{media.source[locale]}</span>
                  <span>
                    {formatMediaDateLabel(
                      media.year[locale],
                      media.source[locale],
                      locale
                    )}{" "}
                    · {formatMediaLicense(media.license, locale)}
                  </span>
                </div>
              </figcaption>
            </figure>
          )}

          {/* Summary */}
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--ink)]/95">
            {activeCase.ozet}
          </p>

          {/* Evidence & Verification Audit Summary */}
          <div className="mt-5 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {locale === "tr"
                    ? "Kanıt ve Doğrulama Özeti"
                    : "Evidence & Verification Summary"}
                </span>
              </div>
              <Link
                href={`/${locale}/atlas/${activeCase.id}`}
                onClick={closeCase}
                className="font-mono-code text-[10px] text-[var(--navy)] hover:underline sm:hidden"
              >
                {locale === "tr" ? "Kalıcı Sayfa →" : "Full URL →"}
              </Link>
            </div>
            <dl className="grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-5">
              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-2">
                <dt className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {locale === "tr" ? "Olay Dönemi" : "Event Period"}
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--ink)]">
                  {activeCase.donem}
                </dd>
              </div>
              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-2">
                <dt className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {locale === "tr" ? "Birincil / Mevzuat" : "Primary / Law"}
                </dt>
                <dd className="mt-0.5 font-mono-code font-semibold text-[var(--green)]">
                  {primarySourceCount}
                </dd>
              </div>
              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-2">
                <dt className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {locale === "tr" ? "Hakemli / Akademik" : "Peer / Academic"}
                </dt>
                <dd className="mt-0.5 font-mono-code font-semibold text-[var(--archive-blue)]">
                  {academicSourceCount}
                </dd>
              </div>
              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-2">
                <dt className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {locale === "tr" ? "Tanıklık / Diğer" : "Witness / Other"}
                </dt>
                <dd className="mt-0.5 font-mono-code font-semibold text-[var(--ink)]">
                  {otherSourceCount}
                </dd>
              </div>
              <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-2">
                <dt className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                  {locale === "tr" ? "Toplam Kaynak" : "Total Citations"}
                </dt>
                <dd className="mt-0.5 font-mono-code font-semibold text-[var(--ink)]">
                  {activeCase.kaynaklar.length}
                </dd>
              </div>
            </dl>
          </div>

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
                    className="h-4 w-4 shrink-0 text-[var(--amber-border)]"
                    aria-hidden="true"
                  />
                  <span className="text-[var(--amber-border)]">
                    {ui.labels.myth_vs_archive_box}
                  </span>
                </>
              ) : (
                <>
                  <ShieldAlert
                    className="h-4 w-4 shrink-0 text-[var(--archive-blue)]"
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
          <div className="mt-5 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
            {activeTab === "iktidar" && (
              <div
                role="tabpanel"
                id="panel-iktidar"
                aria-labelledby="tab-iktidar"
                className="space-y-4"
              >
                <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
                  {ui.drawer_tabs.iktidar}
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                  {activeCase.iktidar_faili_ve_mekanizma}
                </p>

                {matchedObjects.length > 0 && (
                  <div className="border-t border-[var(--border)] pt-4 space-y-2.5">
                    <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                      {locale === "tr"
                        ? "Bu Vaka ile İlişkili Gündelik Nesne"
                        : "Linked Everyday Medical Object"}
                    </div>
                    {matchedObjects.map((obj) => (
                      <div
                        key={obj.id}
                        className="flex flex-col gap-3 rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 sm:flex-row sm:items-center"
                      >
                        <div className="shrink-0 text-[var(--navy)]">
                          <ObjectIllustration id={obj.id} />
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="font-serif-display text-base font-semibold text-[var(--ink)]">
                            {obj.nesne_adi}
                          </div>
                          <p className="leading-relaxed text-[var(--ink)]/90">
                            {obj.gizli_fatura}
                          </p>
                          <Link
                            href={`/${locale}/nesneler`}
                            onClick={closeCase}
                            className="inline-block pt-1 font-mono-code text-[11px] text-[var(--navy)] hover:underline"
                          >
                            {locale === "tr"
                              ? "Nesneler galerisinde incele →"
                              : "View in Objects gallery →"}
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "isimler" && (
              <div
                role="tabpanel"
                id="panel-isimler"
                aria-labelledby="tab-isimler"
                className="space-y-5"
              >
                <div>
                  <div className="mb-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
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
                </div>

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

                {/* Cross-linked Reclaimed Names from Shadow Archive */}
                {matchedReclaimed.length > 0 && (
                  <div className="border-t border-[var(--border)] pt-4 space-y-3">
                    <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                      <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {locale === "tr"
                          ? "Gölge Arşiv: İsmi Geri Verilenler"
                          : "Shadow Archive: Reclaimed Names"}
                      </span>
                    </div>
                    {matchedReclaimed.map((person) => (
                      <div
                        key={person.id}
                        className="rounded border border-[var(--green)]/35 bg-[var(--green)]/5 p-3.5 text-xs space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-serif-display text-base font-semibold text-[var(--ink)]">
                            {person.isim}
                          </span>
                          <span className="font-mono-code text-[10px] text-[var(--green)]">
                            {person.rol_etiketi} · {person.donem}
                          </span>
                        </div>
                        <p className="leading-relaxed text-[var(--ink-muted)]">
                          <strong className="text-[var(--ink)]">
                            {ui.labels.shadow_of_history}:{" "}
                          </strong>
                          {person.resmi_tarihin_golgesi}
                        </p>
                        <p className="leading-relaxed text-[var(--ink)]">
                          <strong className="text-[var(--green)]">
                            {ui.labels.reclaimed_memory}:{" "}
                          </strong>
                          {person.geri_kazanilan_hafiza}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Cross-linked Archival Silence Frames */}
                {matchedSilence.length > 0 && (
                  <div className="border-t border-[var(--border)] pt-4 space-y-3">
                    <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
                      <Frame className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {locale === "tr"
                          ? "Gölge Arşiv: Arşivsel Sessizlik Çerçevesi"
                          : "Shadow Archive: Archival Silence Frame"}
                      </span>
                    </div>
                    {matchedSilence.map((frame) => (
                      <div
                        key={frame.id}
                        className="rounded border border-dashed border-[var(--burgundy)]/45 bg-[var(--bg)] p-3.5 text-xs space-y-1.5"
                      >
                        <div className="font-mono-code text-[11px] font-semibold text-[var(--burgundy)]">
                          {frame.cerceve_etiketi}
                        </div>
                        <div className="font-serif-display text-base font-semibold text-[var(--ink)]">
                          {frame.baslik}
                        </div>
                        <p className="leading-relaxed text-[var(--ink)]/90">
                          {frame.adini_neden_bilmiyoruz}
                        </p>
                        <div className="font-mono-code text-[10px] text-[var(--archive-blue)]">
                          {frame.kayit_turu}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-1">
                  <Link
                    href={`/${locale}/golge-arsiv`}
                    onClick={closeCase}
                    className="font-mono-code text-xs text-[var(--navy)] hover:underline"
                  >
                    {locale === "tr"
                      ? "Tüm Gölge Arşiv anıtını aç →"
                      : "Open full Shadow Archive memorial →"}
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "direnis" && (
              <div
                role="tabpanel"
                id="panel-direnis"
                aria-labelledby="tab-direnis"
                className="space-y-4"
              >
                <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                  {ui.drawer_tabs.direnis}
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--ink)]">
                  {activeCase.direnis_ve_karsi_bellek}
                </p>

                {matchedMilestones.length > 0 && (
                  <div className="border-t border-[var(--border)] pt-4 space-y-3">
                    <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                      {locale === "tr"
                        ? "Bu Vakadan Doğan Etik / Hukuki Dönüm Noktaları"
                        : "Bioethical & Legal Milestones Linked to This Case"}
                    </div>
                    {matchedMilestones.map((m) => (
                      <div
                        key={m.id}
                        className="rounded border border-[var(--green)]/30 bg-[var(--bg)] p-3.5 text-xs space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code">
                          <span className="rounded bg-[var(--green)]/15 px-2 py-0.5 font-semibold text-[var(--green)]">
                            {m.donem_etiketi}
                          </span>
                          <span className="text-[var(--ink-muted)]">
                            {m.kurum_veya_kaynak}
                          </span>
                        </div>
                        <div className="font-serif-display text-base font-semibold text-[var(--ink)]">
                          {m.belge_adi}
                        </div>
                        <p className="leading-relaxed text-[var(--ink)]/90">
                          {m.temel_kazanim}
                        </p>
                      </div>
                    ))}
                    <Link
                      href={`/${locale}/direnis`}
                      onClick={closeCase}
                      className="inline-block font-mono-code text-xs text-[var(--navy)] hover:underline"
                    >
                      {locale === "tr"
                        ? `Tüm ${etikCizelge.length} Etik Dönüm Noktasını incele →`
                        : `Explore all ${etikCizelge.length} Bioethics Milestones →`}
                    </Link>
                  </div>
                )}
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
                    {activeCase.kaynaklar.map((src, idx) => {
                      const tier = classifySourceTier(src.tur);
                      const citationLink = resolveCitationLink(src, locale);
                      const tierCls =
                        tier === "primary"
                          ? "border-[var(--green)]/35 bg-[var(--green)]/10 text-[var(--green)]"
                          : tier === "academic"
                            ? "border-[var(--archive-blue)]/35 bg-[var(--archive-blue)]/10 text-[var(--archive-blue)]"
                            : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-muted)]";

                      return (
                        <li
                          key={idx}
                          className="rounded border border-[var(--border)] bg-[var(--bg)] p-3 text-sm"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`inline-block rounded border px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider ${tierCls}`}
                              >
                                {getSourceTierBadgeLabel(tier, locale)}
                              </span>
                              <span className="inline-block rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono-code text-[11px] font-medium text-[var(--ink-muted)]">
                                {src.tur}
                              </span>
                            </div>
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
                          <p className="mt-1.5 leading-relaxed text-[var(--ink)]/90">
                            {src.referans}
                          </p>
                          {src.kanit_notu && (
                            <p className="mt-1.5 rounded bg-[var(--surface)] px-2.5 py-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                              <strong className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--navy)]">
                                {locale === "tr" ? "Dayanak: " : "Supports: "}
                              </strong>
                              {src.kanit_notu}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Linked Primary Archival Documents */}
                {matchedPrimaryDocs.length > 0 && (
                  <div className="border-t border-[var(--border)] pt-4">
                    <div className="mb-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                      {locale === "tr"
                        ? "Doğrudan Bağlı Birincil Belge Seçkisi"
                        : "Linked Primary Archival Document"}
                    </div>
                    <div className="space-y-2.5">
                      {matchedPrimaryDocs.map((doc) => (
                        <div
                          key={doc.id}
                          className="rounded border border-[var(--green)]/35 bg-[var(--green)]/5 p-3 text-xs space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--green)]">
                              {doc.belge_turu} · {doc.tarih}
                            </span>
                            <a
                              href={doc.acik_erisim_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
                            >
                              <span>{doc.acik_erisim_etiketi}</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                          <div className="font-serif-display text-sm font-semibold text-[var(--ink)]">
                            {doc.baslik}
                          </div>
                          <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                            {doc.arsiv_kunyesi}
                          </p>
                          <p className="leading-relaxed text-[var(--ink)]/90">
                            {doc.ozgun_hukum_veya_ozet}
                          </p>
                          <PrimaryDocFacsimileButton doc={doc} locale={locale} compact />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Curated Open Digital Archive Portals */}
                <div className="border-t border-[var(--border)] pt-4">
                  <div className="mb-2.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
                    {locale === "tr"
                      ? "Kendi Araştırmanız İçin Açık Arşiv Aramaları"
                      : "Self-Guided Open-Archive Queries"}
                  </div>
                  <ul className="space-y-2">
                    {openArchives.map((portal) => (
                      <li key={portal.url}>
                        <a
                          href={portal.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-2 rounded border border-[var(--border)] bg-[var(--bg)] p-2.5 text-xs transition-colors hover:border-[var(--navy)]"
                        >
                          <div className="space-y-1">
                            <div className="font-semibold text-[var(--navy)]">
                              {portal.name}
                            </div>
                            <div className="text-[var(--ink-muted)]">
                              {portal.note[locale]}
                            </div>
                            <div className="inline-flex flex-wrap items-center gap-1 rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--ink)]">
                              <span className="font-semibold text-[var(--burgundy)]">
                                {locale === "tr" ? "Otomatik Arama:" : "Pre-filled Query:"}
                              </span>
                              <span>{portal.queryLabel[locale]}</span>
                            </div>
                          </div>
                          <ExternalLink
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--navy)]"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Per-case Source Suggestion / Correction Box */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-[var(--border)] bg-[var(--bg)] p-3.5 text-xs">
                  <span className="text-[var(--ink-muted)]">
                    {locale === "tr"
                      ? "Bu vaka dosyası için birincil belge veya düzeltme öneriniz mi var?"
                      : "Have a primary archival source or correction for this dossier?"}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:bilgi@saglikhakki.net?subject=${correctionSubject}&body=${correctionBody}`}
                      className="inline-flex items-center gap-1.5 rounded border border-[var(--navy)]/40 bg-[var(--surface)] px-3 py-1.5 font-mono-code text-[11px] font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{ui.labels.suggest_correction}</span>
                    </a>
                    <CopyEmailButton locale={locale} />
                  </div>
                </div>

                {/* Main Message & Action Bridge */}
                <div className="rounded border border-[var(--green)]/35 bg-[var(--green)]/5 p-3.5 text-xs">
                  <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--green)]">
                    {locale === "tr"
                      ? "Hafızadan Adil Tıbba"
                      : "From Memory to Equitable Medicine"}
                  </div>
                  <p className="mt-1 leading-relaxed text-[var(--ink)]/90">
                    {locale === "tr"
                      ? "Bu arşiv; tıp eğitiminde ve sağlık politikalarında rızayı, ilaca erişimi ve temsiliyet eşitliğini güçlendirmek için hazırlanmıştır."
                      : "This archive exists to strengthen informed consent, equitable access, and clinical representation."}
                  </p>
                  <Link
                    href={`/${locale}/gelecek`}
                    onClick={closeCase}
                    className="mt-2 inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
                  >
                    <span>
                      {locale === "tr"
                        ? "Gençler İçin 5 Onam Sorusu ve Çözüm Rehberi →"
                        : "Open 5 Informed Consent Questions & Equity Guide →"}
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Chronological Prev/Next Case Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 sm:px-7">
          {prevCase ? (
            <button
              type="button"
              onClick={() => openCase(prevCase.id)}
              className="inline-flex min-w-0 max-w-[48%] items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {locale === "tr" ? "Önceki: " : "Prev: "}
                <span className="hidden sm:inline">{prevCase.baslik} · </span>
                {prevCase.donem}
              </span>
            </button>
          ) : (
            <span />
          )}

          {nextCase ? (
            <button
              type="button"
              onClick={() => openCase(nextCase.id)}
              className="inline-flex min-w-0 max-w-[48%] items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
            >
              <span className="truncate">
                {locale === "tr" ? "Sonraki: " : "Next: "}
                <span className="hidden sm:inline">{nextCase.baslik} · </span>
                {nextCase.donem}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <span />
          )}
        </div>
      </aside>
    </div>
  );
}
