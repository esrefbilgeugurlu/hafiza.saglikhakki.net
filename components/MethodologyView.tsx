"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BookMarked,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileText,
  Search,
  ShieldCheck,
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
  getVerificationMethodLabel,
  resolveCitationLink,
  type AggregatedCitation,
  type MethodologyPrinciple,
  type UiStrings,
  glossaryAnchor,
  primaryDocAnchor,
} from "@/lib/archive-data";
import { PrimaryDocFacsimileButton } from "./PrimaryDocFacsimileButton";

export function MethodologyView({
  principles,
  glossary,
  releaseNotes = [],
  primaryDocs,
  specialCases,
  caseCount,
  citations,
  locale,
  ui,
  docMilestones = {},
}: {
  principles: MethodologyPrinciple[];
  glossary: GlossaryTerm[];
  releaseNotes?: RevisionLogEntry[];
  primaryDocs: BirincilBelgeKaydi[];
  specialCases: Vaka[];
  caseCount: number;
  citations: AggregatedCitation[];
  locale: Locale;
  ui: UiStrings;
  /** Ethics timeline entries that correspond to each primary document (doc id -> milestones). */
  docMilestones?: Record<string, { id: string; belge_adi: string }[]>;
}) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [showAllReleases, setShowAllReleases] = useState(false);

  const visibleReleaseNotes = useMemo(
    () => (showAllReleases ? releaseNotes : releaseNotes.slice(0, 3)),
    [releaseNotes, showAllReleases]
  );
  const hiddenReleaseCount = Math.max(0, releaseNotes.length - 3);

  const caseCitationCount = useMemo(
    () => citations.filter((c) => c.sourceKind === "case").length,
    [citations]
  );
  const milestoneCitationCount = useMemo(
    () => citations.filter((c) => c.sourceKind === "milestone").length,
    [citations]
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

      {/* Scope and Inclusion Rule (4.2) */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
        <div className="space-y-1.5">
          <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
            {locale === "tr" ? "ARŞİV YÖNTEM KURALI" : "ARCHIVAL METHOD RULE"}
          </span>
          <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
            {locale === "tr"
              ? "Kapsam ve Dahil Etme Kuralı"
              : "Scope and Inclusion Rule"}
          </h2>
          <p className="text-sm text-[var(--ink-muted)]">
            {locale === "tr"
              ? "Bir olay ya da mekanizma, aşağıdaki beş koşulun tamamını karşıladığında arşive dosya olarak girer:"
              : "An event or mechanism enters the archive as a dossier only when it meets all five conditions below:"}
          </p>
        </div>

        <dl className="grid gap-3 md:grid-cols-2">
          {(locale === "tr"
            ? [
                {
                  code: "K1 · Tıp öznesi",
                  body: "Hekimlik, tıbbi araştırma, sağlık kurumu, halk sağlığı otoritesi ya da tıbbi bilgi üretimi olayın merkezinde etkin özne olarak yer alır (uygulayan, karar veren, belgeleyen ya da direnen). Tıbbın yalnızca sonradan müdahale ettiği kazalar, afetler ve savaş olayları bu koşulu tek başına karşılamaz.",
                },
                {
                  code: "K2 · Beden, rıza ve iktidar",
                  body: "Olay; rıza, beden üzerinde karar hakkı, damgalama, eşitsizlik, bilme hakkı ya da hesap verebilirlik sorularından en az birini açıkça gündeme getirir.",
                },
                {
                  code: "K3 · Kanıt eşiği",
                  body: "En az iki bağımsız kaynak (farklı yazar ya da kurum) bulunur; bunlardan en az biri birincil (mevzuat, resmî rapor, arşiv belgesi, dönemin tıbbi yayını) ya da hakemlidir. Tartışmalı her olgusal iddia kaynağıyla işaretlenir.",
                },
                {
                  code: "K4 · Bugüne uzanan iz",
                  body: "Olayın bugünkü bir yasa, kurum, etik ilke ya da süregiden tartışmayla doğrulanabilir bağı vardır.",
                },
                {
                  code: "K5 · Yaşayan kişiler",
                  body: "Yaşayan kişilere ilişkin bilgi yalnızca kesinleşmiş yargı kararlarına, resmî raporlara ya da kişinin kendi kamusal açıklamalarına dayanır. Süren yargılamalarda sonuç öngörülmez; son durum tarihiyle yazılır. Kişiyi suçlayan dil yerine kurum ve mekanizma dili kullanılır.",
                },
              ]
            : [
                {
                  code: "C1 · Medicine as actor",
                  body: "Medical practice, medical research, a health institution, a public-health authority or the production of medical knowledge is an active agent at the center of the event (carrying it out, deciding, documenting or resisting). Accidents, disasters and wartime events in which medicine only intervenes afterwards do not meet this condition on their own.",
                },
                {
                  code: "C2 · Body, consent and power",
                  body: "The event explicitly raises at least one question of consent, bodily self-determination, stigma, inequity, the right to know, or accountability.",
                },
                {
                  code: "C3 · Evidence threshold",
                  body: "At least two independent sources (different authors or institutions), at least one of them primary (legislation, official report, archival document, contemporaneous medical publication) or peer-reviewed. Every contested factual claim carries its source.",
                },
                {
                  code: "C4 · Present-day trace",
                  body: "The event has a verifiable link to a current law, institution, ethical principle or ongoing debate.",
                },
                {
                  code: "C5 · Living persons",
                  body: "Information about living persons rests only on final court decisions, official reports or the person's own public statements. The outcome of ongoing proceedings is not anticipated; the latest status is given with its date. Institutional, mechanism-focused language is used instead of language that accuses individuals.",
                },
              ]
          ).map((item) => (
            <div
              key={item.code}
              className="rounded border border-[var(--border)] bg-[var(--bg)] p-4 space-y-1.5"
            >
              <dt className="font-mono-code text-xs font-semibold text-[var(--burgundy)]">
                {item.code}
              </dt>
              <dd className="text-xs leading-relaxed text-[var(--ink)]/90">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>

        <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4 space-y-2">
          <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--archive-blue)]">
            {locale === "tr" ? "Ek Kurallar" : "Additional Rules"}
          </div>
          <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink)]/90">
            {(locale === "tr"
              ? [
                  "E-a · Tek konu: Her dosya tek bir olayı ya da tek bir mekanizmayı anlatır. Birden fazla olay, ancak ortak tıbbi özne ve ortak mekanizma özette açıkça yazıldığında aynı dosyada yer alır (karşılaştırmalı çiftler, ör. Lübeck BCG ve Elixir Sulfanilamide).",
                  "E-b · Hassasiyet sınıfı: Her dosya Düşük, Orta ya da Yüksek hassasiyet etiketi alır. Yüksek sınıftaki dosyalar yayından önce Danışma Kurulu onayından geçer ve kişi fotoğrafı yerine editoryal plaka kullanır.",
                  "E-c · Gözden geçirme: Kurala uyum her sürümde kontrol edilir. Uymayan dosya daraltılır ya da arşivden çıkarılır; çıkarma gerekçesiyle sürüm notuna yazılır.",
                  "E-d · Biçim seçimi: Ölçütlere uyan ama mevcut bir dosyadan ayrı bir mekanizma taşımayan olay, o dosyada karşılaştırma paragrafı olarak yer alır; anlamı bir kişinin adında toplanan hikâye Gölge Arşiv'e girer. Konu dışı kalan ya da arşivin odağını dağıtacak olaylar alınmaz.",
                  "E-e · Dil ve denge: Metinler slogan dili, mutlak ifadeler ('her zaman', 'ilk ve tek', 'kesin olarak kanıtlar') ve bir paydaşı topyekûn suçlayan genellemeler yerine kurum, mekanizma ve kaynak diliyle yazılır; bağlayıcı hukuk ile gönüllü bildirge ve kılavuzlar ayrı adlandırılır. Mağdurların adları, sayılar ve zarar yumuşatılmaz.",
                  "E-f · Suç iddiaları: Arşiv suç yargılaması yapmaz. Tıbbi boyutu, resmî bulgularca doğrulanmamış suç iddialarından ayrılamayan olaylar dosya olarak alınmaz; çekişmeli konularda resmî bulgular ve tarafların görüşleri kime ait olduğu belirtilerek verilir.",
                ]
              : [
                  "R-a · Single subject: Each dossier covers one event or one mechanism. Several events share a dossier only when their common medical actor and common mechanism are stated explicitly in the summary (comparative pairs, e.g. Lübeck BCG and Elixir Sulfanilamide).",
                  "R-b · Sensitivity tier: Every dossier is tagged Low, Medium or High sensitivity. High-tier dossiers pass Advisory Board review before publication and use an editorial plate instead of photographs of people.",
                  "R-c · Review: Compliance is checked at every release. A non-compliant dossier is narrowed or withdrawn, and a withdrawal is recorded with its rationale in the release notes.",
                  "R-d · Format: An event that meets the criteria but carries no mechanism distinct from an existing dossier appears in that dossier as a comparative paragraph; a story whose meaning gathers around one person's name enters the Shadow Archive. Events that are off-topic or would dilute the archive's focus are not included.",
                  "R-e · Language and balance: Texts use institutional, mechanism- and source-based language instead of slogans, absolute claims ('always', 'first and only', 'conclusively proves') or blanket blame of a single stakeholder; binding law is named separately from voluntary declarations and guidance. Victims' names, figures and harm are not softened.",
                  "R-f · Criminal allegations: The archive does not adjudicate crimes. Events whose medical dimension cannot be separated from criminal allegations not confirmed by official findings are not taken in as dossiers; on contested matters, official findings and each party's views are given with attribution.",
                ]
            ).map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Living Persons & Personality Rights Policy + Open Data Downloads */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[var(--burgundy)]" aria-hidden="true" />
            <h2 className="font-serif-display text-xl font-semibold text-[var(--ink)]">
              {locale === "tr"
                ? "Yaşayan Kişiler ve Kişilik Hakları Politikası"
                : "Living Persons & Personality Rights Policy"}
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink)]/90 sm:text-sm">
            {locale === "tr"
              ? "Arşivde yaşayan kişilere ilişkin tüm aktarımlar yalnızca kesinleşmiş yargı kararlarına, resmî komisyon/kurum raporlarına veya ilgili kişinin kendi kamusal açıklamalarına dayanır. Devam eden yargılama veya soruşturmalarda sonuç öngörülmez; son durum yalnızca kesin tarihiyle aktarılır."
              : "All references to living persons rely strictly on final court judgments, official commission/institutional reports, or the person's own public statements. Ongoing proceedings are never prejudged; only their latest verified procedural status and date are recorded."}
          </p>
          <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
            {(locale === "tr"
              ? [
                  "• Kişileri suçlayan veya damgalayan dil yerine kurumsal sorumluluk, mevzuat ve yapısal mekanizma dili kullanılır.",
                  "• Yüksek hassasiyet sınıfındaki dosyalarda kişisel fotoğraf yerine editoryal plaka ve kurul onayı (E-b) uygulanır.",
                  "• Maddi hata, güncellenen yargı kararı veya kişilik hakkı başvuruları için bilgi@saglikhakki.net üzerinden hızlı düzeltme ve değerlendirme sağlanır.",
                ]
              : [
                  "• Institutional, statutory, and structural framing is prioritized over personalized blame.",
                  "• High-sensitivity dossiers substitute editorial plates for personal photographs and require pre-publication review (R-b).",
                  "• Factual corrections, updated judicial outcomes, or personality-rights requests are reviewed promptly via bilgi@saglikhakki.net.",
                ]
            ).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section
          id="acik-veri"
          className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Download className="h-5 w-5 text-[var(--navy)]" aria-hidden="true" />
              <h2 className="font-serif-display text-xl font-semibold text-[var(--ink)]">
                {locale === "tr"
                  ? "Açık Veri Paketi (CSV & JSON)"
                  : "Open Data Package (CSV & JSON)"}
              </h2>
            </div>
            <span className="rounded border border-[var(--navy)]/25 bg-[var(--bg)] px-2 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--navy)]">
              CC BY-NC-SA 4.0
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink)]/90 sm:text-sm">
            {locale === "tr"
              ? `Araştırmacılar, veri gazetecileri ve eğitmenler için ${caseCount} vaka dosyasının ve ${citations.length} kaynak/provenans kaydının tamamı açık formatta indirilebilir:`
              : `For researchers, educators, and civic technologists, all ${caseCount} dossiers and ${citations.length} bibliography/provenance records are published for direct open download:`}
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {(locale === "tr"
              ? [
                  {
                    label: `Vakalar (${caseCount} Dosya) · CSV`,
                    href: "/open-data/tibbin-hafizasi-vakalar-tr.csv",
                  },
                  {
                    label: `Vakalar (${caseCount} Dosya) · JSON`,
                    href: "/open-data/tibbin-hafizasi-vakalar-tr.json",
                  },
                  {
                    label: `Kaynakça & Provenans (${citations.length}) · CSV`,
                    href: "/open-data/tibbin-hafizasi-kaynaklar-tr.csv",
                  },
                  {
                    label: `Kaynakça & Provenans (${citations.length}) · JSON`,
                    href: "/open-data/tibbin-hafizasi-kaynaklar-tr.json",
                  },
                ]
              : [
                  {
                    label: `Dossiers (${caseCount} Cases) · CSV`,
                    href: "/open-data/memory-of-medicine-dossiers-en.csv",
                  },
                  {
                    label: `Dossiers (${caseCount} Cases) · JSON`,
                    href: "/open-data/memory-of-medicine-dossiers-en.json",
                  },
                  {
                    label: `Bibliography & Provenance (${citations.length}) · CSV`,
                    href: "/open-data/memory-of-medicine-sources-en.csv",
                  },
                  {
                    label: `Bibliography & Provenance (${citations.length}) · JSON`,
                    href: "/open-data/memory-of-medicine-sources-en.json",
                  },
                ]
            ).map((dl) => (
              <a
                key={dl.href}
                href={dl.href}
                download
                className="inline-flex items-center justify-between gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono-code text-xs font-medium text-[var(--navy)] transition-colors hover:border-[var(--navy)] hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
              >
                <span>{dl.label}</span>
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="font-mono-code text-[11px] text-[var(--ink-muted)]">
            {locale === "tr"
              ? "Kalıcı Atıf (Tek Kavram DOI): "
              : "Permanent Citation (Concept DOI): "}
            <a
              href="https://doi.org/10.5281/zenodo.25111010"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--navy)] hover:underline"
            >
              10.5281/zenodo.25111010
            </a>
          </p>
        </section>
      </div>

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

              <Link
                href={`/${locale}/atlas/${vaka.id}`}
                aria-label={`${vaka.baslik} — ${ui.labels.inspect_archive}`}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded bg-[var(--navy-solid)] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
              >
                <span>{ui.labels.inspect_archive}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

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
                id={primaryDocAnchor(doc.id)}
                className="scroll-mt-28 flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3"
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

                  <PrimaryDocFacsimileButton doc={doc} locale={locale} />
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

                  {(docMilestones[doc.id] ?? []).map((m) => (
                    <Link
                      key={m.id}
                      href={`/${locale}/direnis#${m.id}`}
                      aria-label={`${m.belge_adi} — ${locale === "tr" ? "Direniş & Etik çizelgesinde gör" : "See it on the Resistance & Ethics timeline"}`}
                      className="inline-flex items-center gap-1 rounded border border-[var(--green)]/45 bg-[var(--green)]/5 px-2.5 py-1 text-xs font-medium text-[var(--green)] transition-colors hover:bg-[var(--green)]/15"
                    >
                      <span>{locale === "tr" ? "Etik çizelgede gör" : "On the ethics timeline"}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                  <Link
                    href={`/${locale}/atlas/${doc.bagli_vaka_id}`}
                    aria-label={`${doc.baslik} — ${ui.labels.inspect_archive}`}
                    className="inline-flex items-center gap-1 rounded border border-[var(--navy)]/35 bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
                  >
                    <span>{ui.labels.inspect_archive}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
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
                id={glossaryAnchor(item.terim)}
                className="scroll-mt-28 flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5"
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
                  <Link
                    href={`/${locale}/atlas/${item.bagli_vaka_id}`}
                    aria-label={`${item.terim} — ${locale === "tr" ? "İlgili vaka dosyasını aç" : "Open linked case dossier"}`}
                    className="inline-flex items-center gap-1 font-mono-code text-xs font-medium text-[var(--navy)] hover:underline"
                  >
                    <span>
                      {locale === "tr" ? "İlgili vaka dosyasını aç" : "Open linked case dossier"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Searchable Academic Bibliography */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[var(--navy)]" aria-hidden="true" />
              <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)]">
                {locale === "tr"
                  ? `Toplu Akademik Kaynakça (${citations.length} Kayıt)`
                  : `Master Academic Bibliography (${citations.length} Entries)`}
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
              {locale === "tr"
                ? `${caseCount} vaka dosyasında ${caseCitationCount} kaynak + ${milestoneCitationCount} etik dönüm noktası referansı (toplam ${citations.length} kayıt; ${primaryDocs.length} birincil belge seçkisi ayrıca yukarıda sunulur).`
                : `${caseCitationCount} dossier sources across ${caseCount} cases + ${milestoneCitationCount} ethics milestone references (${citations.length} total entries; the ${primaryDocs.length} primary document records appear above).`}
            </p>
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
                  {item.verification && (
                    <p className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                      {locale === "tr" ? "Doğrulama: " : "Verified: "}
                      {getVerificationMethodLabel(item.verification.method, locale)} · {item.verification.verified_at}
                    </p>
                  )}
                </div>

                {item.linkedCaseIds.length > 0 && (
                  <Link
                    href={`/${locale}/atlas/${item.linkedCaseIds[0]}`}
                    className="inline-flex shrink-0 items-center gap-1 self-start rounded border border-[var(--navy)]/40 bg-[var(--bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--navy)] transition-colors hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB] sm:self-center"
                  >
                    <span>{ui.labels.inspect_archive}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Public Plain-Language Release Notes & Corrections */}
      {releaseNotes.length > 0 && (
        <section
          id="surum-notlari"
          aria-labelledby="release-notes-heading"
          className="space-y-4 border-t border-[var(--border)] pt-10"
        >
          <div className="space-y-1.5">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
              {locale === "tr" ? "ŞEFFAFLIK & DÜZELTME KAYDI" : "TRANSPARENCY & REVISION LOG"}
            </span>
            <h2
              id="release-notes-heading"
              className="font-serif-display text-2xl font-semibold text-[var(--ink)]"
            >
              {locale === "tr"
                ? "Düzeltmeler ve Sürüm Notları"
                : "Corrections & Release Notes"}
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Arşivde yapılan esaslı düzeltmeler, yeni dosyalar ve kaynak güncellemeleri aşağıda sade dille özetlenir."
                : "Substantive corrections, newly added dossiers, and citation updates are logged here in plain language."}
            </p>
          </div>
          <ol id="release-notes-list" className="space-y-3">
            {visibleReleaseNotes.map((entry, idx) => (
              <li
                key={`${entry.surum}-${idx}`}
                className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
                  <span className="rounded bg-[var(--navy-solid)] px-2 py-0.5 font-semibold text-[#F5F2EB]">
                    {entry.surum}
                  </span>
                  <span className="text-[var(--ink-muted)]">{entry.tarih}</span>
                </div>
                <h3 className="font-serif-display text-lg font-semibold text-[var(--ink)]">
                  {entry.baslik}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink)]/90 sm:text-sm">
                  {entry.aciklama}
                </p>
                {entry.bagli_vaka_id && (
                  <Link
                    href={`/${locale}/atlas/${entry.bagli_vaka_id}`}
                    className="inline-flex items-center gap-1 pt-1 font-mono-code text-[11px] font-medium text-[var(--navy)] hover:underline"
                  >
                    <span>
                      {locale === "tr" ? "İlgili dosyayı incele" : "View related dossier"}
                    </span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ol>
          {hiddenReleaseCount > 0 && (
            <button
              type="button"
              aria-expanded={showAllReleases}
              aria-controls="release-notes-list"
              onClick={() => setShowAllReleases((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono-code text-xs font-medium text-[var(--navy)] transition-colors hover:border-[var(--navy)] hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
            >
              <span>
                {showAllReleases
                  ? locale === "tr"
                    ? "Daha az göster"
                    : "Show less"
                  : locale === "tr"
                    ? `Tüm sürüm geçmişini göster (${hiddenReleaseCount} sürüm daha)`
                    : `Show full version history (${hiddenReleaseCount} more ${hiddenReleaseCount === 1 ? "release" : "releases"})`}
              </span>
              {showAllReleases ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
