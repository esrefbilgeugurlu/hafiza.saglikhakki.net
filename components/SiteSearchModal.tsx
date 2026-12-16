"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { useCaseDrawer } from "./CaseDrawerContext";

type SearchItemKind = "vaka" | "nesne" | "golge" | "etik" | "sayfa";

interface SearchItem {
  key: string;
  kind: SearchItemKind;
  title: string;
  subtitle: string;
  meta: string;
  searchText: string;
  caseId?: string;
  href?: string;
}

const SUGGESTIONS_TR = [
  "Tuskegee",
  "Erzurum 1915",
  "Henrietta Lacks",
  "Nadir Hastalıklar",
  "Aktion T4",
  "Kürtaj",
  "Amblem",
];

const SUGGESTIONS_EN = [
  "Tuskegee",
  "Erzurum 1915",
  "Henrietta Lacks",
  "Rare Diseases",
  "Aktion T4",
  "Sterilization",
  "Emblem",
];

const MAX_RESULTS = 24;

export function SiteSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { locale, ui, vakalar, nesneler, golgeArsiv, etikCizelge, openCase, ensureLoaded } =
    useCaseDrawer();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  const normalize = (value: string) =>
    value
      .replace(/İ/g, "i")
      .replace(/I/g, "i")
      .replace(/ı/g, "i")
      .toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US")
      .replace(/ş/g, "s")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }

    void ensureLoaded();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, ensureLoaded]);

  const index = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [];

    for (const v of vakalar) {
      items.push({
        key: `vaka-${v.id}`,
        kind: "vaka",
        title: v.baslik,
        subtitle: v.ozet,
        meta: `${v.donem} · ${v.cografya}`,
        searchText: normalize(
          [
            v.baslik,
            v.donem,
            v.cografya,
            v.kapsam,
            v.ozet,
            v.eksenler.join(" "),
            v.silinen_isimler.join(" "),
            v.iktidar_faili_ve_mekanizma,
            v.bugunku_izi,
          ].join(" ")
        ),
        caseId: v.id,
      });
    }

    for (const n of nesneler) {
      items.push({
        key: `nesne-${n.id}`,
        kind: "nesne",
        title: n.nesne_adi,
        subtitle: n.gizli_fatura,
        meta: n.gorunen_yuz,
        searchText: normalize(
          [n.nesne_adi, n.gorunen_yuz, n.gizli_fatura].join(" ")
        ),
        caseId: n.bagli_vaka_id,
        href: `/${locale}/nesneler`,
      });
    }

    for (const r of golgeArsiv.ismi_geri_verilenler) {
      items.push({
        key: `golge-named-${r.id}`,
        kind: "golge",
        title: r.isim,
        subtitle: r.geri_kazanilan_hafiza,
        meta: `${r.rol_etiketi} · ${r.donem}`,
        searchText: normalize(
          [
            r.isim,
            r.rol_etiketi,
            r.donem,
            r.cografya,
            r.resmi_tarihin_golgesi,
            r.geri_kazanilan_hafiza,
          ].join(" ")
        ),
        caseId: r.bagli_vaka_id,
      });
    }

    for (const s of golgeArsiv.arsivsel_sessizlik) {
      items.push({
        key: `golge-silence-${s.id}`,
        kind: "golge",
        title: s.baslik,
        subtitle: s.adini_neden_bilmiyoruz,
        meta: `${s.cerceve_etiketi} · ${s.donem_ve_yer}`,
        searchText: normalize(
          [
            s.cerceve_etiketi,
            s.donem_ve_yer,
            s.baslik,
            s.adini_neden_bilmiyoruz,
            s.kayit_turu,
          ].join(" ")
        ),
        caseId: s.bagli_vaka_id,
      });
    }

    for (const e of etikCizelge) {
      items.push({
        key: `etik-${e.id}`,
        kind: "etik",
        title: e.belge_adi,
        subtitle: e.temel_kazanim,
        meta: `${e.donem_etiketi} · ${e.kurum_veya_kaynak}`,
        searchText: normalize(
          [
            e.belge_adi,
            e.donem_etiketi,
            e.kurum_veya_kaynak,
            e.kategori,
            e.temel_kazanim,
          ].join(" ")
        ),
        href: `/${locale}/direnis`,
      });
    }

    for (const navItem of ui.nav) {
      items.push({
        key: `sayfa-${navItem.yol || "home"}`,
        kind: "sayfa",
        title: navItem.etiket,
        subtitle:
          locale === "tr"
            ? "Arşiv bölümü sayfasına git"
            : "Open archive section page",
        meta: `/${locale}${navItem.yol}`,
        searchText: normalize(`${navItem.etiket} ${navItem.yol}`),
        href: `/${locale}${navItem.yol}`,
      });
    }

    items.push({
      key: "sayfa-gizlilik",
      kind: "sayfa",
      title:
        locale === "tr"
          ? "Künye, Amaç, Amblem & Gizlilik"
          : "Purpose, Colophon, Emblem & Privacy",
      subtitle:
        locale === "tr"
          ? "Çalışmanın amacı, proje amblemi sembolizmi, künye ve KVKK"
          : "Project purpose, emblem symbolism, colophon, and privacy",
      meta: `/${locale}/gizlilik`,
      searchText: normalize(
        locale === "tr"
          ? "künye amaç amblem logo simge asklepios gizlilik kvkk çerez iletişim"
          : "colophon purpose emblem logo symbol asclepius privacy cookies contact"
      ),
      href: `/${locale}/gizlilik`,
    });

    return items;
  }, [locale, ui.nav, vakalar, nesneler, golgeArsiv, etikCizelge]);

  const trimmed = query.trim();

  const matches = useMemo(() => {
    if (!trimmed) return [];
    const tokens = normalize(trimmed).split(/\s+/).filter(Boolean);
    return index.filter((item) =>
      tokens.every((t) => item.searchText.includes(t))
    );
  }, [index, trimmed]);

  if (!open) return null;

  const visibleMatches = matches.slice(0, MAX_RESULTS);
  const suggestions = locale === "tr" ? SUGGESTIONS_TR : SUGGESTIONS_EN;

  const badgeForKind = (kind: SearchItemKind) => {
    switch (kind) {
      case "vaka":
        return {
          label: locale === "tr" ? "Vaka" : "Case",
          cls: "border-[var(--navy)]/30 bg-[var(--navy)]/10 text-[var(--navy)]",
        };
      case "nesne":
        return {
          label: locale === "tr" ? "Nesne" : "Object",
          cls: "border-[var(--burgundy)]/30 bg-[var(--burgundy)]/10 text-[var(--burgundy)]",
        };
      case "golge":
        return {
          label: locale === "tr" ? "Gölge Arşiv" : "Shadow Archive",
          cls: "border-[var(--archive-blue)]/30 bg-[var(--archive-blue)]/10 text-[var(--archive-blue)]",
        };
      case "etik":
        return {
          label: locale === "tr" ? "Direniş & Etik" : "Resistance & Ethics",
          cls: "border-[var(--green)]/30 bg-[var(--green)]/10 text-[var(--green)]",
        };
      case "sayfa":
        return {
          label: locale === "tr" ? "Sayfa" : "Page",
          cls: "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-muted)]",
        };
    }
  };

  const handleSelect = (item: SearchItem) => {
    onClose();
    if (item.caseId) {
      openCase(item.caseId);
      return;
    }
    if (item.href) {
      router.push(item.href);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={locale === "tr" ? "Arşivde ara" : "Search archive"}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-3 pt-12 pb-6 backdrop-blur-xs sm:px-6 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === "tr"
                ? "Vaka, silinen isim, nesne, belge veya sayfa ara…"
                : "Search cases, erased names, objects, documents, or pages…"
            }
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label={locale === "tr" ? "Aramayı temizle" : "Clear search"}
              className="rounded px-1.5 py-0.5 font-mono-code text-[11px] text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
            >
              {locale === "tr" ? "Temizle" : "Clear"}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "tr" ? "Kapat" : "Close"}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 space-y-4">
          {!trimmed ? (
            <div className="space-y-3">
              <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {locale === "tr" ? "Önerilen Aramalar" : "Suggested Searches"}
              </div>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <p className="pt-1 text-xs text-[var(--ink-muted)]">
                {locale === "tr"
                  ? `${vakalar.length} belgeli vaka dosyası, ${nesneler.length} müze nesnesi, gölge arşiv kayıtları ve etik çizelgesi içinde anında arama yapılır (tamamen tarayıcı içi, çerezsiz).`
                  : `Instant client-side, cookieless search across ${vakalar.length} documented case dossiers, ${nesneler.length} museum objects, shadow archive records, and ethics milestones.`}
              </p>
            </div>
          ) : matches.length === 0 ? (
            <div className="py-8 text-center text-sm text-[var(--ink-muted)]">
              {locale === "tr"
                ? `"${trimmed}" için eşleşen arşiv kaydı bulunamadı.`
                : `No archival records found matching "${trimmed}".`}
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                <span>
                  {locale === "tr"
                    ? `${matches.length} sonuç bulundu`
                    : `${matches.length} results found`}
                </span>
                {matches.length > MAX_RESULTS && (
                  <span>
                    {locale === "tr"
                      ? `İlk ${MAX_RESULTS} kayıt gösteriliyor`
                      : `Showing top ${MAX_RESULTS}`}
                  </span>
                )}
              </div>

              <ul className="divide-y divide-[var(--border)] rounded-md border border-[var(--border)] bg-[var(--surface)]">
                {visibleMatches.map((item) => {
                  const badge = badgeForKind(item.kind);
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        onClick={() => handleSelect(item)}
                        className="flex w-full items-start justify-between gap-3 p-3.5 text-left transition-colors hover:bg-[var(--surface-muted)]/60 focus:bg-[var(--surface-muted)]/60 focus:outline-none"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex rounded border px-1.5 py-0.5 font-mono-code text-[10px] font-medium uppercase tracking-wider ${badge.cls}`}
                            >
                              {badge.label}
                            </span>
                            <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
                              {item.meta}
                            </span>
                          </div>
                          <div className="font-serif-display text-sm font-semibold text-[var(--ink)] sm:text-[15px]">
                            {item.title}
                          </div>
                          <p className="line-clamp-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                            {item.subtitle}
                          </p>
                        </div>
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
