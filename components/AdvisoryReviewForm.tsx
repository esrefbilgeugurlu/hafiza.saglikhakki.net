"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Lock,
  Mail,
  Plus,
  Search,
  Send,
  X,
} from "lucide-react";
import type { Locale } from "@/types/archive";

export interface ReviewDossierOption {
  id: string;
  num: string;
  baslik: string;
  donem: string;
  kanit_seviyesi: string;
  sensitivity?: string;
}

const ACCESS_TOKEN = "hafiza-adk-2026";
const TARGET_EMAIL = "bilgi@saglikhakki.net";
const BASE_URL = "https://hafiza.saglikhakki.net";

const SECTION_OPTIONS = [
  { id: "genel", tr: "Genel Değerlendirme", en: "General Assessment" },
  { id: "golge-arsiv", tr: "Gölge Arşiv", en: "Shadow Archive" },
  { id: "nesneler", tr: "Tıbbi Nesneler", en: "Medical Objects" },
  {
    id: "direnis",
    tr: "Direniş & Etik Çizelgesi",
    en: "Resistance & Ethics Timeline",
  },
  {
    id: "metodoloji",
    tr: "Birincil Belgeler & Metodoloji",
    en: "Primary Documents & Methodology",
  },
  {
    id: "sunum",
    tr: "Sunum & Eğitmen Kılavuzu",
    en: "Presentation Deck & Facilitator Guide",
  },
] as const;

type SubmitState = "idle" | "submitting" | "success" | "error";

export function AdvisoryReviewForm({
  locale,
  dossiers,
}: {
  locale: Locale;
  dossiers: ReviewDossierOption[];
}) {
  const isTr = locale === "tr";
  const searchParams = useSearchParams();
  const token = searchParams.get("k")?.trim() ?? "";
  const rawVakaParam = searchParams.get("vaka") ?? "";

  const dossierMap = useMemo(() => {
    const map = new Map<string, ReviewDossierOption>();
    for (const d of dossiers) map.set(d.id, d);
    return map;
  }, [dossiers]);

  const suggestedIds = useMemo(() => {
    if (!rawVakaParam) return [];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const part of rawVakaParam.split(",")) {
      const id = part.trim();
      if (id && dossierMap.has(id) && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    }
    return out;
  }, [rawVakaParam, dossierMap]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedDossierIds, setSelectedDossierIds] = useState<string[]>([]);
  const [selectedSectionIds, setSelectedSectionIds] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [pickerOpen, setPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pickerRef = useRef<HTMLDivElement | null>(null);

  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorCode, setErrorCode] = useState("");
  const [validationError, setValidationError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (suggestedIds.length > 0) {
      setSelectedDossierIds(suggestedIds);
    }
  }, [suggestedIds]);

  useEffect(() => {
    if (!pickerOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pickerOpen]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(isTr ? "tr" : "en");
    if (!q) return [...SECTION_OPTIONS];
    return SECTION_OPTIONS.filter((s) =>
      (isTr ? s.tr : s.en).toLocaleLowerCase(isTr ? "tr" : "en").includes(q)
    );
  }, [searchQuery, isTr]);

  const filteredDossiers = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(isTr ? "tr" : "en");
    if (!q) return dossiers;
    return dossiers.filter(
      (d) =>
        d.num.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q) ||
        d.donem.toLocaleLowerCase(isTr ? "tr" : "en").includes(q) ||
        d.baslik.toLocaleLowerCase(isTr ? "tr" : "en").includes(q)
    );
  }, [dossiers, searchQuery, isTr]);

  const selectedItems = useMemo<Array<{ label: string; url?: string }>>(() => {
    const out: Array<{ label: string; url?: string }> = [];
    for (const id of selectedDossierIds) {
      const d = dossierMap.get(id);
      if (d) {
        out.push({
          label: `${d.num} ${d.baslik} (${d.donem})`,
          url: `${BASE_URL}/${locale}/atlas/${d.id}`,
        });
      }
    }
    for (const id of selectedSectionIds) {
      const sec = SECTION_OPTIONS.find((s) => s.id === id);
      if (sec) {
        out.push({ label: isTr ? sec.tr : sec.en });
      }
    }
    return out;
  }, [selectedDossierIds, selectedSectionIds, dossierMap, isTr, locale]);

  const fallbackText = useMemo(() => {
    const itemLines =
      selectedItems.length > 0
        ? selectedItems
            .map((item) =>
              item.url ? `- ${item.label}\n  ${item.url}` : `- ${item.label}`
            )
            .join("\n")
        : isTr
          ? "- Genel değerlendirme"
          : "- General review";

    return [
      isTr
        ? "Tıbbın Hafızası — Uzman Geri Bildirimi"
        : "Memory of Medicine — Expert Feedback",
      `${isTr ? "Ad Soyad" : "Name"}: ${name.trim()}`,
      `${isTr ? "E-posta" : "Email"}: ${email.trim()}`,
      "",
      `${isTr ? "İlgili Vaka / Bölüm" : "Dossiers / Sections"}:`,
      itemLines,
      "",
      `${isTr ? "Geri Bildirim" : "Feedback"}:`,
      notes.trim(),
    ].join("\n");
  }, [isTr, name, email, selectedItems, notes]);

  const toggleDossier = (id: string) => {
    setSelectedDossierIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSection = (id: string) => {
    setSelectedSectionIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");
    setErrorCode("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedNotes = notes.trim();

    if (trimmedName.length < 2) {
      setValidationError(
        isTr
          ? "Lütfen adınızı ve soyadınızı yazın."
          : "Please enter your full name."
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError(
        isTr
          ? "Lütfen geçerli bir e-posta adresi yazın."
          : "Please enter a valid email address."
      );
      return;
    }
    if (trimmedNotes.length < 5) {
      setValidationError(
        isTr
          ? "Lütfen geri bildiriminizi yazın."
          : "Please enter your feedback message."
      );
      return;
    }

    setSubmitState("submitting");
    try {
      const res = await fetch("/api/advisory-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          locale,
          name: trimmedName,
          email: trimmedEmail,
          items: selectedItems,
          notes: trimmedNotes,
          website,
        }),
      });

      if (res.ok) {
        setSubmitState("success");
        return;
      }

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setErrorCode(data.error || "send_failed");
      setSubmitState("error");
    } catch {
      setErrorCode("network_error");
      setSubmitState("error");
    }
  };

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(fallbackText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  if (token !== ACCESS_TOKEN) {
    return (
      <section className="mx-auto max-w-lg rounded-md border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-5">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--navy)]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
            {isTr
              ? "Özel Değerlendirme Bağlantısı Gerekli"
              : "Invitation Link Required"}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            {isTr
              ? "Bu sayfa yalnızca Akademik Danışma Kurulu davet bağlantısı ile açılır."
              : "This page is accessible only via an Academic Advisory Board invitation link."}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center rounded bg-[var(--navy-solid)] px-4 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
          >
            {isTr ? "Ana Sayfaya Dön" : "Return to Home"}
          </Link>
          <a
            href={`mailto:${TARGET_EMAIL}`}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-4 py-2 font-mono-code text-xs text-[var(--ink)] hover:border-[var(--navy)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{TARGET_EMAIL}</span>
          </a>
        </div>
      </section>
    );
  }

  if (submitState === "success") {
    return (
      <section className="mx-auto max-w-xl rounded-md border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10 text-center space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--green)]/15 text-[var(--green)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
            {isTr
              ? "Teşekkürler, geri bildiriminiz iletildi"
              : "Thank you — your feedback was sent"}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            {isTr
              ? `Notunuz doğrudan ${TARGET_EMAIL} adresine ulaştı. İncelemenin ardından size ${email.trim()} adresinden dönüş yapılacaktır.`
              : `Your note has been delivered directly to ${TARGET_EMAIL}. We will follow up at ${email.trim()} after review.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setNotes("");
              setSubmitState("idle");
            }}
            className="inline-flex items-center rounded border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--navy)]"
          >
            {isTr ? "Yeni geri bildirim yaz" : "Send another note"}
          </button>
          <Link
            href={`/${locale}`}
            className="inline-flex items-center rounded bg-[var(--navy-solid)] px-4 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
          >
            {isTr ? "Arşive Dön" : "Return to Archive"}
          </Link>
        </div>
      </section>
    );
  }

  const mailtoSubject = encodeURIComponent(
    `[Tıbbın Hafızası · Danışma] ${name.trim() || (isTr ? "Değerlendiren" : "Reviewer")}`
  );
  const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${mailtoSubject}&body=${encodeURIComponent(
    fallbackText.slice(0, 1500)
  )}`;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-6"
      >
        {/* Minimal Header */}
        <header className="space-y-1.5 border-b border-[var(--border)] pb-5">
          <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--navy)]">
            {isTr
              ? "TIBBIN HAFIZASI · UZMAN DEĞERLENDİRME"
              : "MEMORY OF MEDICINE · EXPERT REVIEW"}
          </p>
          <h1 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
            {isTr ? "Geri Bildirim Gönder" : "Share Your Feedback"}
          </h1>
          <p className="text-sm text-[var(--ink-muted)]">
            {isTr
              ? `Geri bildiriminiz doğrudan ${TARGET_EMAIL} adresine iletilir.`
              : `Your feedback is sent directly to ${TARGET_EMAIL}.`}
          </p>
        </header>

        {/* Field 1: Name & Email */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="adk-name"
              className="block text-xs font-medium text-[var(--ink)]"
            >
              {isTr ? "Ad Soyad" : "Full Name"}
            </label>
            <input
              id="adk-name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                isTr ? "Prof. Dr. Ad Soyad" : "Prof. Jane Doe"
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="adk-email"
              className="block text-xs font-medium text-[var(--ink)]"
            >
              {isTr ? "E-posta" : "Email"}
            </label>
            <input
              id="adk-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                isTr ? "ad.soyad@universite.edu.tr" : "name@university.edu"
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20"
            />
          </div>
        </div>

        {/* Field 2: Compact Dossier / Section Pills + Collapsible Picker */}
        <div className="space-y-2.5" ref={pickerRef}>
          <span className="block text-xs font-medium text-[var(--ink)]">
            {isTr ? "İlgili Vaka veya Bölüm" : "Dossier or Section"}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {selectedDossierIds.length === 0 &&
              selectedSectionIds.length === 0 && (
                <span className="inline-flex items-center rounded-full border border-dashed border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--ink-muted)]">
                  {isTr ? "Genel değerlendirme" : "General review"}
                </span>
              )}

            {selectedDossierIds.map((id) => {
              const d = dossierMap.get(id);
              if (!d) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--navy)]/30 bg-[var(--bg)] px-3 py-1 text-xs text-[var(--ink)]"
                >
                  <span className="font-mono-code font-semibold text-[var(--navy)]">
                    {d.num}
                  </span>
                  <span className="max-w-[200px] truncate">{d.baslik}</span>
                  <a
                    href={`/${locale}/atlas/${id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={isTr ? "Dosyayı yeni sekmede aç" : "Open dossier"}
                    aria-label={
                      isTr ? `${d.baslik} dosyasını aç` : `Open ${d.baslik}`
                    }
                    className="text-[var(--navy)] hover:opacity-75"
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    aria-label={
                      isTr ? `${d.baslik} kaldır` : `Remove ${d.baslik}`
                    }
                    onClick={() => toggleDossier(id)}
                    className="text-[var(--ink-muted)] hover:text-[var(--burgundy)]"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              );
            })}

            {selectedSectionIds.map((id) => {
              const sec = SECTION_OPTIONS.find((s) => s.id === id);
              if (!sec) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--ink)]"
                >
                  <span>{isTr ? sec.tr : sec.en}</span>
                  <button
                    type="button"
                    aria-label={
                      isTr
                        ? `${sec.tr} kaldır`
                        : `Remove ${sec.en}`
                    }
                    onClick={() => toggleSection(id)}
                    className="text-[var(--ink-muted)] hover:text-[var(--burgundy)]"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              );
            })}

            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--navy)] transition-colors hover:border-[var(--navy)]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isTr ? "Vaka veya bölüm ekle" : "Add dossier or section"}
              </span>
            </button>
          </div>

          {pickerOpen && (
            <div className="rounded-md border border-[var(--border)] bg-[var(--bg)] p-3 shadow-sm space-y-2.5">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isTr
                      ? "Vaka veya bölüm ara..."
                      : "Search dossiers or sections..."
                  }
                  className="w-full rounded border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-8 pr-3 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none"
                />
              </div>

              <div className="max-h-56 overflow-y-auto divide-y divide-[var(--border)]/50 rounded border border-[var(--border)] bg-[var(--surface)]">
                {filteredSections.length > 0 && (
                  <div className="py-1">
                    <p className="px-3 py-1 font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {isTr ? "Bölümler" : "Sections"}
                    </p>
                    {filteredSections.map((sec) => {
                      const active = selectedSectionIds.includes(sec.id);
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => toggleSection(sec.id)}
                          className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs transition-colors ${
                            active
                              ? "bg-[var(--surface-muted)] font-medium text-[var(--navy)]"
                              : "text-[var(--ink)] hover:bg-[var(--bg)]"
                          }`}
                        >
                          <span>{isTr ? sec.tr : sec.en}</span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {filteredDossiers.length > 0 && (
                  <div className="py-1">
                    <p className="px-3 py-1 font-mono-code text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {isTr
                        ? `Vaka Dosyaları (${filteredDossiers.length})`
                        : `Case Dossiers (${filteredDossiers.length})`}
                    </p>
                    {filteredDossiers.map((d) => {
                      const active = selectedDossierIds.includes(d.id);
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => toggleDossier(d.id)}
                          className={`flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left text-xs transition-colors ${
                            active
                              ? "bg-[var(--surface-muted)] font-medium text-[var(--navy)]"
                              : "text-[var(--ink)] hover:bg-[var(--bg)]"
                          }`}
                        >
                          <span className="min-w-0 truncate">
                            <span className="mr-1.5 font-mono-code font-semibold text-[var(--navy)]">
                              {d.num}
                            </span>
                            <span>{d.baslik}</span>
                            <span className="ml-1.5 font-mono-code text-[10px] text-[var(--ink-muted)]">
                              {d.donem}
                            </span>
                          </span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {filteredSections.length === 0 &&
                  filteredDossiers.length === 0 && (
                    <p className="p-3 text-center text-xs text-[var(--ink-muted)]">
                      {isTr ? "Sonuç bulunamadı." : "No matching items."}
                    </p>
                  )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setPickerOpen(false)}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--ink)] hover:border-[var(--navy)]"
                >
                  {isTr ? "Tamam" : "Done"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Field 3: Feedback Message */}
        <div className="space-y-1.5">
          <label
            htmlFor="adk-notes"
            className="block text-xs font-medium text-[var(--ink)]"
          >
            {isTr ? "Geri Bildiriminiz" : "Your Feedback"}
          </label>
          <textarea
            id="adk-notes"
            rows={6}
            required
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              isTr
                ? "Düzeltme, kaynak önerisi, ton notu veya Akademik Danışma Kurulu davetine yanıtınızı kısaca yazabilirsiniz..."
                : "Share any correction, source suggestion, framing note, or your response to the Academic Advisory Board invitation..."
            }
            className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20"
          />
        </div>

        {/* Hidden Honeypot */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        {validationError && (
          <p
            role="alert"
            className="rounded border border-[var(--burgundy)]/40 bg-[var(--burgundy)]/10 px-3 py-2 text-xs text-[var(--burgundy)]"
          >
            {validationError}
          </p>
        )}

        {submitState === "error" && (
          <div
            role="alert"
            className="rounded border border-[var(--amber-border)]/50 bg-[var(--amber-bg)] p-3.5 text-xs leading-relaxed text-[var(--ink)] space-y-2.5"
          >
            <p>
              {errorCode === "rate_limited"
                ? isTr
                  ? "Çok fazla gönderim denemesi yapıldı. Lütfen biraz sonra tekrar deneyin veya notunuzu e-posta ile iletin."
                  : "Too many submission attempts. Please try again later or send your note via email."
                : isTr
                  ? "Doğrudan gönderim şu an geçici olarak kullanılamıyor. Yazdığınız metin kaybolmadı; aşağıdaki kısayollarla doğrudan iletebilirsiniz."
                  : "Direct delivery is temporarily unavailable. Your message is safe below—you can send it via email or copy it directly."}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isTr
                    ? "E-posta ile Gönder"
                    : "Send via Email"}
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyFallback}
                className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--navy)]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[var(--green)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? isTr
                      ? "Kopyalandı ✓"
                      : "Copied ✓"
                    : isTr
                      ? "Metni Kopyala"
                      : "Copy Text"}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Single Primary Action */}
        <div className="flex items-center justify-end pt-1">
          <button
            type="submit"
            disabled={submitState === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded bg-[var(--navy-solid)] px-6 py-2.5 text-sm font-medium text-[#F5F2EB] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {submitState === "submitting" ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {submitState === "submitting"
                ? isTr
                  ? "Gönderiliyor..."
                  : "Sending..."
                : isTr
                  ? "Gönder"
                  : "Send Feedback"}
            </span>
          </button>
        </div>
      </form>

      {/* Single-line Privacy Footnote */}
      <p className="px-2 text-center text-[11px] leading-relaxed text-[var(--ink-muted)]">
        {isTr
          ? `Çerez kullanılmaz; adınız ve e-posta adresiniz yalnızca değerlendirmenize dönüş yapabilmek için ${TARGET_EMAIL}'e iletilir.`
          : `Zero cookies; your name and email are sent solely to ${TARGET_EMAIL} so we can review and reply.`}
      </p>
    </div>
  );
}
