"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Lock,
  Mail,
  Search,
  Send,
  ShieldCheck,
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

type BoardStatus = "unspecified" | "accept" | "feedback_only";
type CreditPref = "named" | "anonymous";
type ScopeMode = "dossiers" | "sections";

const ACCESS_TOKEN = "hafiza-adk-2026";
const TARGET_EMAIL = "bilgi@saglikhakki.net";
const BASE_URL = "https://hafiza.saglikhakki.net";
const MAILTO_LIMIT = 1900;

const SECTION_OPTIONS = [
  {
    id: "atlas",
    tr: "Zaman & Mekân Atlası / Harita",
    en: "Time & Space Atlas / Map",
  },
  {
    id: "golge-arsiv",
    tr: "Gölge Arşiv (33+31)",
    en: "Shadow Archive (33+31)",
  },
  {
    id: "nesneler",
    tr: "Tıbbi Nesneler (17)",
    en: "Medical Objects (17)",
  },
  {
    id: "direnis",
    tr: "Direniş & Etik Çizelgesi (49)",
    en: "Resistance & Ethics Timeline (49)",
  },
  {
    id: "birincil-belgeler",
    tr: "Birincil Belgeler (16)",
    en: "Primary Documents (16)",
  },
  {
    id: "metodoloji",
    tr: "Metodoloji & Sözlük",
    en: "Methodology & Glossary",
  },
  {
    id: "sunum",
    tr: "Sunum & Eğitmen Kılavuzu",
    en: "Presentation Deck & Facilitator Guide",
  },
  {
    id: "genel",
    tr: "Genel Değerlendirme",
    en: "General Assessment",
  },
] as const;

const CATEGORY_OPTIONS = [
  {
    id: "davet-yaniti",
    tr: "Kurul Daveti Yanıtı",
    en: "Board Invitation Response",
  },
  {
    id: "olgusal-duzeltme",
    tr: "Olgusal / Tarihsel Düzeltme",
    en: "Factual / Historical Correction",
  },
  {
    id: "kaynak-onerisi",
    tr: "Kaynak / Birincil Belge Önerisi",
    en: "Primary Source / Citation Suggestion",
  },
  {
    id: "ton-denge",
    tr: "Ton, Denge ve Çerçeve",
    en: "Tone, Balance & Framing",
  },
  {
    id: "ceviri-terminoloji",
    tr: "Çeviri / Terminoloji (TR–EN)",
    en: "Translation / Terminology (TR–EN)",
  },
  {
    id: "yeni-vaka",
    tr: "Yeni Vaka / Kapsam Önerisi",
    en: "New Case / Scope Suggestion",
  },
  {
    id: "genel-degerlendirme",
    tr: "Genel Değerlendirme",
    en: "General Assessment",
  },
] as const;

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
  const [affiliation, setAffiliation] = useState("");
  const [email, setEmail] = useState("");
  const [boardStatus, setBoardStatus] = useState<BoardStatus>("unspecified");
  const [creditPref, setCreditPref] = useState<CreditPref>("named");

  const [scopeMode, setScopeMode] = useState<ScopeMode>("dossiers");
  const [selectedDossierIds, setSelectedDossierIds] = useState<string[]>([]);
  const [selectedSectionIds, setSelectedSectionIds] = useState<string[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([
    "genel-degerlendirme",
  ]);
  const [searchQuery, setSearchQuery] = useState("");

  const [notes, setNotes] = useState("");
  const [citations, setCitations] = useState("");

  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [validationError, setValidationError] = useState("");
  const [clipboardBanner, setClipboardBanner] = useState("");

  useEffect(() => {
    if (suggestedIds.length > 0) {
      setSelectedDossierIds(suggestedIds);
      setScopeMode("dossiers");
    }
  }, [suggestedIds]);

  const toggleItem = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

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

  const formattedDate = useMemo(() => {
    const now = new Date();
    return now.toISOString().slice(0, 10);
  }, []);

  const firstScopeLabel = useMemo(() => {
    if (selectedDossierIds.length > 0) {
      const first = dossierMap.get(selectedDossierIds[0]);
      if (first) {
        return selectedDossierIds.length > 1
          ? `${first.num} ${first.baslik} (+${selectedDossierIds.length - 1})`
          : `${first.num} ${first.baslik}`;
      }
    }
    if (selectedSectionIds.length > 0) {
      const sec = SECTION_OPTIONS.find((s) => s.id === selectedSectionIds[0]);
      if (sec) {
        const label = isTr ? sec.tr : sec.en;
        return selectedSectionIds.length > 1
          ? `${label} (+${selectedSectionIds.length - 1})`
          : label;
      }
    }
    return isTr ? "Genel Değerlendirme" : "General Review";
  }, [selectedDossierIds, selectedSectionIds, dossierMap, isTr]);

  const subjectLine = useMemo(() => {
    const prefix = isTr
      ? "[Tıbbın Hafızası · Danışma Değerlendirmesi]"
      : "[Memory of Medicine · Advisory Review]";
    const reviewer = name.trim() || (isTr ? "Değerlendiren" : "Reviewer");
    return `${prefix} ${reviewer} — ${firstScopeLabel}`;
  }, [isTr, name, firstScopeLabel]);

  const structuredBody = useMemo(() => {
    const boardLabel =
      boardStatus === "accept"
        ? isTr
          ? "Akademik Danışma Kurulu'na katılmaya açığım"
          : "Open to joining the Academic Advisory Board"
        : boardStatus === "feedback_only"
          ? isTr
            ? "Yalnızca dosya geri bildirimi iletiyorum"
            : "Sharing dossier feedback only"
          : isTr
            ? "Belirtilmedi"
            : "Not specified";

    const creditLabel =
      creditPref === "named"
        ? isTr
          ? "Kabul edilen düzeltmelerde Sürüm Notlarında adım anılabilir"
          : "May credit my name in Release Notes for accepted corrections"
        : isTr
          ? "İsimsiz — yalnızca editoryal inceleme için"
          : "Anonymous — editorial review only";

    const selectedDossiersText =
      selectedDossierIds.length > 0
        ? selectedDossierIds
            .map((id) => dossierMap.get(id))
            .filter((x): x is ReviewDossierOption => Boolean(x))
            .map(
              (d) =>
                `- ${d.num} ${d.baslik} (${d.donem})\n  ${BASE_URL}/${locale}/atlas/${d.id}`
            )
            .join("\n")
        : isTr
          ? "- Seçilmedi"
          : "- None selected";

    const selectedSectionsText =
      selectedSectionIds.length > 0
        ? selectedSectionIds
            .map((id) => {
              const sec = SECTION_OPTIONS.find((s) => s.id === id);
              return sec ? `- ${isTr ? sec.tr : sec.en}` : null;
            })
            .filter(Boolean)
            .join("\n")
        : isTr
          ? "- Seçilmedi"
          : "- None selected";

    const selectedCategoriesText =
      selectedCategoryIds.length > 0
        ? selectedCategoryIds
            .map((id) => {
              const cat = CATEGORY_OPTIONS.find((c) => c.id === id);
              return cat ? `- ${isTr ? cat.tr : cat.en}` : null;
            })
            .filter(Boolean)
            .join("\n")
        : isTr
          ? "- Belirtilmedi"
          : "- None selected";

    if (isTr) {
      return [
        "TIBBIN HAFIZASI — AKADEMİK DANIŞMA DEĞERLENDİRMESİ",
        "==================================================",
        `Tarih: ${formattedDate}`,
        `Dil: Türkçe`,
        `Ad Soyad / Ünvan: ${name.trim() || "(belirtilmedi)"}`,
        `Kurum / Bölüm: ${affiliation.trim() || "(belirtilmedi)"}`,
        `E-posta: ${email.trim() || "(belirtilmedi)"}`,
        `Kurul Daveti Durumu: ${boardLabel}`,
        `Künye / Sürüm Notu Tercihi: ${creditLabel}`,
        "",
        "SEÇİLİ VAKA DOSYALARI",
        "---------------------",
        selectedDossiersText,
        "",
        "SEÇİLİ ARŞİV BÖLÜMLERİ",
        "----------------------",
        selectedSectionsText,
        "",
        "DEĞERLENDİRME TÜRÜ",
        "------------------",
        selectedCategoriesText,
        "",
        "DEĞERLENDİRME NOTU",
        "------------------",
        notes.trim() || "(not girilmedi)",
        "",
        "ÖNERİLEN KAYNAK / BELGE / DOI / ARŞİV KODU",
        "-------------------------------------------",
        citations.trim() || "(eklenmedi)",
        "",
        "---",
        "Bu metin https://hafiza.saglikhakki.net/tr/danisma sunucusuz arayüzünde oluşturulmuştur.",
      ].join("\n");
    }

    return [
      "MEMORY OF MEDICINE — ACADEMIC ADVISORY REVIEW",
      "=============================================",
      `Date: ${formattedDate}`,
      `Language: English`,
      `Full Name & Title: ${name.trim() || "(not provided)"}`,
      `Institution & Department: ${affiliation.trim() || "(not provided)"}`,
      `Email: ${email.trim() || "(not provided)"}`,
      `Board Invitation Status: ${boardLabel}`,
      `Attribution Preference: ${creditLabel}`,
      "",
      "SELECTED CASE DOSSIERS",
      "----------------------",
      selectedDossiersText,
      "",
      "SELECTED ARCHIVE SECTIONS",
      "-------------------------",
      selectedSectionsText,
      "",
      "FEEDBACK CATEGORIES",
      "-------------------",
      selectedCategoriesText,
      "",
      "REVIEW NOTES",
      "------------",
      notes.trim() || "(no notes entered)",
      "",
      "SUGGESTED SOURCES / CITATIONS / ARCHIVAL CODES",
      "----------------------------------------------",
      citations.trim() || "(none added)",
      "",
      "---",
      "Generated via the serverless review interface at https://hafiza.saglikhakki.net/en/danisma.",
    ].join("\n");
  }, [
    isTr,
    locale,
    formattedDate,
    name,
    affiliation,
    email,
    boardStatus,
    creditPref,
    selectedDossierIds,
    selectedSectionIds,
    selectedCategoryIds,
    notes,
    citations,
    dossierMap,
  ]);

  const validateBeforeDispatch = () => {
    const missing: string[] = [];
    if (!name.trim()) missing.push(isTr ? "Ad Soyad / Ünvan" : "Full Name & Title");
    if (!email.trim()) missing.push(isTr ? "E-posta Adresi" : "Email Address");
    if (!notes.trim()) missing.push(isTr ? "Değerlendirme Notu" : "Review Notes");

    if (missing.length > 0) {
      setValidationError(
        isTr
          ? `Lütfen devam etmeden önce şu zorunlu alanları doldurun: ${missing.join(", ")}.`
          : `Please complete the required fields before sending: ${missing.join(", ")}.`
      );
      return false;
    }
    setValidationError("");
    return true;
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    }
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(structuredBody);
    if (ok) {
      setCopied(true);
      setClipboardBanner("");
      window.setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleMailto = async () => {
    if (!validateBeforeDispatch()) return;
    setClipboardBanner("");

    const fullUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(structuredBody)}`;

    if (fullUrl.length > MAILTO_LIMIT) {
      await copyToClipboard(structuredBody);
      const fallbackBody = isTr
        ? "[Değerlendirme metni uzun olduğu için panoya kopyalandı — lütfen buraya yapıştırın (Ctrl+V / Cmd+V).]"
        : "[Full review copied to clipboard due to email URL length limit — please paste it here (Ctrl+V / Cmd+V).]";
      const shortUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
        subjectLine
      )}&body=${encodeURIComponent(fallbackBody)}`;
      setClipboardBanner(
        isTr
          ? "Metin 1900 karakteri aştığı için tam değerlendirme panonuza kopyalandı. Açılan e-posta penceresine yapıştırarak (Ctrl+V / Cmd+V) gönderebilirsiniz."
          : "Because the review exceeded 1,900 URL characters, the full text was copied to your clipboard. Please paste it (Ctrl+V / Cmd+V) into the email window."
      );
      window.location.href = shortUrl;
      return;
    }

    window.location.href = fullUrl;
  };

  const handleGmailWeb = async () => {
    if (!validateBeforeDispatch()) return;
    setClipboardBanner("");

    const fullUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      TARGET_EMAIL
    )}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(
      structuredBody
    )}`;

    if (fullUrl.length > MAILTO_LIMIT) {
      await copyToClipboard(structuredBody);
      const fallbackBody = isTr
        ? "[Değerlendirme metni uzun olduğu için panoya kopyalandı — lütfen buraya yapıştırın (Ctrl+V / Cmd+V).]"
        : "[Full review copied to clipboard due to URL length limit — please paste it here (Ctrl+V / Cmd+V).]";
      const shortUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        TARGET_EMAIL
      )}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(
        fallbackBody
      )}`;
      setClipboardBanner(
        isTr
          ? "Metin uzun olduğu için tam değerlendirme panonuza kopyalandı. Açılan Gmail sekmesine yapıştırarak (Ctrl+V / Cmd+V) gönderebilirsiniz."
          : "Because the review exceeded URL length limits, the full text was copied to your clipboard. Please paste it (Ctrl+V / Cmd+V) into the Gmail tab."
      );
      window.open(shortUrl, "_blank", "noopener,noreferrer");
      return;
    }

    window.open(fullUrl, "_blank", "noopener,noreferrer");
  };

  const handleDownloadTxt = () => {
    if (!validateBeforeDispatch()) return;
    const filename = isTr
      ? "tibbin-hafizasi-degerlendirme.txt"
      : "memory-of-medicine-review.txt";
    const blob = new Blob([`${subjectLine}\n\n${structuredBody}\n`], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (token !== ACCESS_TOKEN) {
    return (
      <section className="mx-auto max-w-2xl rounded-md border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--navy)]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--burgundy)]">
            {isTr
              ? "ÖZEL ERİŞİM · DAVET BAĞLANTISI GEREKLİ"
              : "PRIVATE ACCESS · INVITATION LINK REQUIRED"}
          </p>
          <h1 className="font-serif-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
            {isTr
              ? "Akademik Danışma Kurulu Değerlendirme Arayüzü"
              : "Academic Advisory Board Review Interface"}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            {isTr
              ? "Bu sayfa yalnızca Akademik Danışma Kurulu davet bağlantısı ile açılır. Genel arşiv içeriğine ana sayfadan ulaşabilir veya değerlendirme talebiniz için doğrudan bizimle iletişime geçebilirsiniz."
              : "This page is accessible only via an Academic Advisory Board invitation link. You can browse the public archive from the home page or contact us directly regarding advisory reviews."}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
          >
            <span>{isTr ? "Ana Sayfaya Dön" : "Return to Home"}</span>
          </Link>
          <a
            href={`mailto:${TARGET_EMAIL}`}
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-4 py-2 font-mono-code text-xs text-[var(--ink)] hover:border-[var(--navy)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{TARGET_EMAIL}</span>
          </a>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header Banner */}
      <header className="rounded-md border-l-4 border-l-[var(--navy)] border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded border border-[var(--navy)]/25 bg-[var(--bg)] px-2.5 py-0.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>
              {isTr
                ? "AKADEMİK DANIŞMA KURULU · ÖZEL DEĞERLENDİRME ARAYÜZÜ"
                : "ACADEMIC ADVISORY BOARD · PRIVATE REVIEW INTERFACE"}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-[var(--green)]/30 bg-[var(--bg)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--green)]">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            <span>{isTr ? "Çerezsiz & Sunucusuz" : "Cookieless & Serverless"}</span>
          </span>
        </div>
        <h1 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
          {isTr
            ? "Dosya Bazlı Uzman Değerlendirme Formu"
            : "Structured Expert Review Builder"}
        </h1>
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
          {isTr
            ? "Bu arayüz girdiğiniz hiçbir veriyi sunucuda saklamaz. Hazırladığınız yapılandırılmış değerlendirme, kendi e-posta uygulamanız veya Gmail Web aracılığıyla doğrudan bilgi@saglikhakki.net adresine iletilir."
            : "This interface stores zero data on any server. Your structured review is prepared in your browser and dispatched directly to bilgi@saglikhakki.net via your own email app or Gmail Web."}
        </p>
      </header>

      {/* Suggested Dossiers Pre-loaded from Invitation Link */}
      {suggestedIds.length > 0 && (
        <section className="rounded-md border border-[var(--burgundy)]/35 bg-[var(--surface)] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--burgundy)]">
              {isTr
                ? "DAVET BAĞLANTISINIZLA ÖN-SEÇİLEN DOSYALAR"
                : "DOSSIERS PRE-SELECTED FROM YOUR INVITATION LINK"}
            </h2>
            <span className="font-mono-code text-[11px] text-[var(--ink-muted)]">
              {isTr
                ? "İşareti kaldırarak kapsamdan çıkarabilirsiniz"
                : "Uncheck any dossier to exclude it"}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {suggestedIds.map((id) => {
              const d = dossierMap.get(id);
              if (!d) return null;
              const checked = selectedDossierIds.includes(id);
              return (
                <div
                  key={id}
                  className={`flex flex-col justify-between gap-3 rounded border p-3.5 transition-colors ${
                    checked
                      ? "border-[var(--navy)] bg-[var(--bg)]"
                      : "border-[var(--border)] bg-[var(--surface-muted)]/60"
                  }`}
                >
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleItem(selectedDossierIds, setSelectedDossierIds, id)
                      }
                      className="mt-1 h-4 w-4 accent-[#13294B]"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono-code text-[11px]">
                        <span className="font-semibold text-[var(--navy)]">{d.num}</span>
                        <span className="text-[var(--ink-muted)]">{d.donem}</span>
                        {d.sensitivity === "high" && (
                          <span className="rounded bg-[var(--amber-bg)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--amber-border)] border border-[var(--amber-border)]/40">
                            {isTr ? "Yüksek Hassasiyet" : "High Sensitivity"}
                          </span>
                        )}
                      </div>
                      <p className="font-serif-display text-sm font-semibold leading-snug text-[var(--ink)]">
                        {d.baslik}
                      </p>
                    </div>
                  </label>
                  <a
                    href={`/${locale}/atlas/${id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
                  >
                    <span>
                      {isTr ? "Dosyayı Yeni Sekmede Aç" : "Open Dossier"}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 1: Reviewer Details */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
          {isTr ? "1. Değerlendiren Bilgileri" : "1. Reviewer Details"}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="adk-name"
              className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
            >
              {isTr ? "Ad Soyad & Ünvan *" : "Full Name & Title *"}
            </label>
            <input
              id="adk-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                isTr ? "örn. Prof. Dr. Ayşe Yılmaz" : "e.g., Prof. Jane Doe"
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="adk-affiliation"
              className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
            >
              {isTr ? "Kurum / Bölüm" : "Institution & Department"}
            </label>
            <input
              id="adk-affiliation"
              type="text"
              value={affiliation}
              onChange={(e) => setAffiliation(e.target.value)}
              placeholder={
                isTr
                  ? "örn. İstanbul Üni. Tıp Tarihi ve Etik AD"
                  : "e.g., Dept. of History, University..."
              }
              className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="adk-email"
            className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
          >
            {isTr ? "E-posta Adresi *" : "Email Address *"}
          </label>
          <input
            id="adk-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={
              isTr ? "ad.soyad@universite.edu.tr" : "name@university.edu"
            }
            className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20 sm:max-w-md"
          />
        </div>

        <div className="grid gap-4 pt-2 sm:grid-cols-2">
          <fieldset className="space-y-2 rounded border border-[var(--border)] bg-[var(--bg)] p-3.5">
            <legend className="px-1 font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {isTr ? "Kurul Daveti Yanıtı" : "Board Invitation Status"}
            </legend>
            {(
              [
                {
                  val: "unspecified",
                  tr: "Şimdilik belirtmek istemiyorum",
                  en: "Prefer not to specify yet",
                },
                {
                  val: "accept",
                  tr: "Akademik Danışma Kurulu'na katılmaya açığım",
                  en: "Open to joining the Academic Advisory Board",
                },
                {
                  val: "feedback_only",
                  tr: "Yalnızca dosya geri bildirimi iletiyorum",
                  en: "Sharing dossier feedback only",
                },
              ] as const
            ).map((opt) => (
              <label
                key={opt.val}
                className="flex cursor-pointer items-start gap-2 text-xs leading-snug text-[var(--ink)]"
              >
                <input
                  type="radio"
                  name="boardStatus"
                  value={opt.val}
                  checked={boardStatus === opt.val}
                  onChange={() => setBoardStatus(opt.val)}
                  className="mt-0.5 accent-[#13294B]"
                />
                <span>{isTr ? opt.tr : opt.en}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="space-y-2 rounded border border-[var(--border)] bg-[var(--bg)] p-3.5">
            <legend className="px-1 font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {isTr ? "Sürüm Notu / Atıf Tercihi" : "Attribution Preference"}
            </legend>
            {(
              [
                {
                  val: "named",
                  tr: "Kabul edilen düzeltmelerde Sürüm Notlarında adım anılabilir",
                  en: "May credit my name in Release Notes",
                },
                {
                  val: "anonymous",
                  tr: "İsimsiz — yalnızca editoryal inceleme için",
                  en: "Anonymous — editorial review only",
                },
              ] as const
            ).map((opt) => (
              <label
                key={opt.val}
                className="flex cursor-pointer items-start gap-2 text-xs leading-snug text-[var(--ink)]"
              >
                <input
                  type="radio"
                  name="creditPref"
                  value={opt.val}
                  checked={creditPref === opt.val}
                  onChange={() => setCreditPref(opt.val)}
                  className="mt-0.5 accent-[#13294B]"
                />
                <span>{isTr ? opt.tr : opt.en}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </section>

      {/* Section 2: Review Scope */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
            {isTr ? "2. Değerlendirme Kapsamı" : "2. Review Scope"}
          </h2>
          <div className="inline-flex rounded border border-[var(--border)] bg-[var(--bg)] p-0.5 font-mono-code text-xs">
            <button
              type="button"
              onClick={() => setScopeMode("dossiers")}
              className={`rounded px-3 py-1 transition-colors ${
                scopeMode === "dossiers"
                  ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {isTr
                ? `Vaka Dosyaları (${dossiers.length})`
                : `Case Dossiers (${dossiers.length})`}
            </button>
            <button
              type="button"
              onClick={() => setScopeMode("sections")}
              className={`rounded px-3 py-1 transition-colors ${
                scopeMode === "sections"
                  ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {isTr ? "Arşiv Bölümü / Genel" : "Archive Section / General"}
            </button>
          </div>
        </div>

        {/* Selected Dossier Chips */}
        {selectedDossierIds.length > 0 && (
          <div className="space-y-1.5">
            <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {isTr
                ? `Seçili Dosyalar (${selectedDossierIds.length})`
                : `Selected Dossiers (${selectedDossierIds.length})`}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedDossierIds.map((id) => {
                const d = dossierMap.get(id);
                if (!d) return null;
                return (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1.5 rounded border border-[var(--navy)]/30 bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--ink)]"
                  >
                    <span className="font-mono-code font-semibold text-[var(--navy)]">
                      {d.num}
                    </span>
                    <span className="max-w-[220px] truncate">{d.baslik}</span>
                    <a
                      href={`/${locale}/atlas/${id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={isTr ? "Yeni sekmede aç" : "Open in new tab"}
                      className="text-[var(--navy)] hover:opacity-75"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      aria-label={isTr ? `${d.baslik} kaldır` : `Remove ${d.baslik}`}
                      onClick={() =>
                        setSelectedDossierIds((prev) => prev.filter((x) => x !== id))
                      }
                      className="text-[var(--ink-muted)] hover:text-[var(--burgundy)]"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {scopeMode === "dossiers" ? (
          <div className="space-y-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isTr
                    ? "Numara, dönem veya başlığa göre dosya ara (örn. #08, 1932, onam)..."
                    : "Filter dossiers by number, period, or title (e.g., #08, 1932, consent)..."
                }
                className="w-full rounded border border-[var(--border)] bg-[var(--bg)] py-2 pl-9 pr-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20"
              />
            </div>

            <div className="max-h-64 overflow-y-auto rounded border border-[var(--border)] bg-[var(--bg)] divide-y divide-[var(--border)]/60">
              {filteredDossiers.length === 0 ? (
                <p className="p-4 text-center text-xs text-[var(--ink-muted)]">
                  {isTr ? "Eşleşen dosya bulunamadı." : "No matching dossiers found."}
                </p>
              ) : (
                filteredDossiers.map((d) => {
                  const checked = selectedDossierIds.includes(d.id);
                  return (
                    <div
                      key={d.id}
                      className={`flex items-center justify-between gap-2 px-3 py-2 text-xs transition-colors ${
                        checked ? "bg-[var(--surface-muted)]/75" : "hover:bg-[var(--surface)]"
                      }`}
                    >
                      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleItem(selectedDossierIds, setSelectedDossierIds, d.id)
                          }
                          className="h-3.5 w-3.5 shrink-0 accent-[#13294B]"
                        />
                        <span className="font-mono-code shrink-0 font-semibold text-[var(--navy)]">
                          {d.num}
                        </span>
                        <span className="truncate text-[var(--ink)]">{d.baslik}</span>
                        <span className="hidden shrink-0 font-mono-code text-[10px] text-[var(--ink-muted)] sm:inline">
                          {d.donem}
                        </span>
                      </label>
                      <a
                        href={`/${locale}/atlas/${d.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 font-mono-code text-[10px] text-[var(--navy)] hover:underline"
                      >
                        ↗
                      </a>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ) : (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SECTION_OPTIONS.map((sec) => {
              const checked = selectedSectionIds.includes(sec.id);
              return (
                <label
                  key={sec.id}
                  className={`flex cursor-pointer items-center gap-2.5 rounded border p-3 text-xs transition-colors ${
                    checked
                      ? "border-[var(--navy)] bg-[var(--bg)] font-medium text-[var(--ink)]"
                      : "border-[var(--border)] bg-[var(--bg)]/60 text-[var(--ink-muted)] hover:border-[var(--navy)]/60"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleItem(selectedSectionIds, setSelectedSectionIds, sec.id)
                    }
                    className="h-3.5 w-3.5 accent-[#13294B]"
                  />
                  <span>{isTr ? sec.tr : sec.en}</span>
                </label>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 3: Feedback Category */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
        <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
          {isTr ? "3. Değerlendirme Türü" : "3. Feedback Category"}
        </h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORY_OPTIONS.map((cat) => {
            const active = selectedCategoryIds.includes(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  toggleItem(selectedCategoryIds, setSelectedCategoryIds, cat.id)
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? "border-[var(--navy-solid)] bg-[var(--navy-solid)] font-medium text-[#F5F2EB]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--navy)]"
                }`}
              >
                {active && <Check className="h-3 w-3" aria-hidden="true" />}
                <span>{isTr ? cat.tr : cat.en}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 4: Notes & Citations */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
          {isTr
            ? "4. Değerlendirme Notu ve Kaynak Önerisi"
            : "4. Review Notes & Suggested Citations"}
        </h2>

        <div className="space-y-1.5">
          <label
            htmlFor="adk-notes"
            className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
          >
            {isTr ? "Değerlendirme Notu *" : "Review Notes *"}
          </label>
          <textarea
            id="adk-notes"
            rows={6}
            required
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              isTr
                ? "Tarih, kavram, ton dengesi, eksik aktör veya paragraf bazlı düzeltme önerilerinizi yazabilirsiniz..."
                : "Share specific notes on dates, framing, balance, terminology, missing perspectives, or suggested edits..."
            }
            className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="adk-citations"
            className="block font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
          >
            {isTr
              ? "Kaynak / Birincil Belge / Arşiv Kodu (isteğe bağlı)"
              : "Suggested Source / DOI / Archival Call Number (optional)"}
          </label>
          <textarea
            id="adk-citations"
            rows={3}
            value={citations}
            onChange={(e) => setCitations(e.target.value)}
            placeholder={
              isTr
                ? "DOI, ISBN, arşiv fon/kutu numarası veya doğrudan bağlantı..."
                : "DOI, ISBN, archival collection/box reference, or direct URL..."
            }
            className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)]/20"
          />
        </div>
      </section>

      {/* Section 5: Live Preview & Dispatch */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
            {isTr ? "5. Önizleme ve Gönderim" : "5. Preview & Dispatch"}
          </h2>
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="font-mono-code text-xs text-[var(--navy)] hover:underline"
          >
            {showPreview
              ? isTr
                ? "Önizlemeyi Gizle"
                : "Hide Preview"
              : isTr
                ? "Önizlemeyi Göster"
                : "Show Preview"}
          </button>
        </div>

        {validationError && (
          <div
            role="alert"
            className="rounded border border-[var(--burgundy)]/40 bg-[var(--burgundy)]/10 px-3.5 py-2.5 text-xs text-[var(--burgundy)]"
          >
            {validationError}
          </div>
        )}

        {clipboardBanner && (
          <div
            role="status"
            className="rounded border border-[var(--amber-border)]/50 bg-[var(--amber-bg)] px-3.5 py-2.5 text-xs text-[var(--ink)]"
          >
            {clipboardBanner}
          </div>
        )}

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleMailto}
            className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>
              {isTr
                ? `E-posta Uygulamasında Aç (${TARGET_EMAIL})`
                : `Open in Email App (${TARGET_EMAIL})`}
            </span>
          </button>

          <button
            type="button"
            onClick={handleGmailWeb}
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--navy)]"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isTr ? "Gmail Web ile Aç" : "Open in Gmail Web"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--navy)]"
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
                  : "Copy Review Text"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--navy)]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isTr ? ".txt İndir" : "Download .txt"}</span>
          </button>
        </div>

        {showPreview && (
          <div className="space-y-1.5 pt-1">
            <p className="font-mono-code text-[11px] text-[var(--ink-muted)]">
              <strong className="text-[var(--ink)]">
                {isTr ? "Konu: " : "Subject: "}
              </strong>
              {subjectLine}
            </p>
            <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded border border-[var(--border)] bg-[var(--bg)] p-4 font-mono-code text-[11px] leading-relaxed text-[var(--ink)]">
              {structuredBody}
            </pre>
          </div>
        )}
      </section>

      {/* Zero-Cookie & KVKK Footer Notice */}
      <footer className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)]/60 p-4 text-xs leading-relaxed text-[var(--ink-muted)]">
        <strong className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--green)]">
          {isTr
            ? "Çerezsiz Gizlilik & KVKK m. 10 Bilgilendirmesi: "
            : "Cookieless Privacy & Data Notice: "}
        </strong>
        {isTr
          ? `Bu sayfaya girdiğiniz hiçbir bilgi web sunucusuna iletilmez, veritabanında tutulmaz ve hiçbir çerez oluşturulmaz. Ad, kurum ve e-posta bilgileriniz yalnızca hazırlanan metni ${TARGET_EMAIL} adresine kendi e-postanızla gönderdiğinizde Sağlık Hakkı Derneği tarafından editoryal inceleme ve yanıt amacıyla işlenir.`
          : `Nothing entered on this page is transmitted to or stored on the web server, and no cookies are created. Your name, affiliation, and email address are processed by the Health Right Association solely when you send your email to ${TARGET_EMAIL} for editorial review and reply.`}
      </footer>
    </div>
  );
}
