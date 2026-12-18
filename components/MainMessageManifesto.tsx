"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Frame, Scale, Sparkles, ZoomIn } from "lucide-react";
import type { GelecekRehberVerisi, Locale } from "@/types/archive";
import { useImageLightbox } from "./ImageLightboxContext";
import { responsiveImage } from "@/lib/responsive-image";

export function MainMessageManifesto({
  gelecek,
  locale,
  caseCount,
}: {
  gelecek: GelecekRehberVerisi;
  locale: Locale;
  caseCount: number;
}) {
  const { openLightbox } = useImageLightbox();
  const fourQuestions =
    locale === "tr"
      ? [
          {
            num: "01",
            question: "İktidar Kimdeydi?",
            desc: "Kölelik hukuku, savaş esareti, sömürge tıbbı veya kayıt dışı üretim hangi mekanizmayla bedeni nesneleştirdi?",
            href: `/${locale}/atlas`,
            cta: `${caseCount} Vaka Atlası`,
            color: "text-[var(--burgundy)]",
            icon: <Scale className="h-4 w-4 text-[var(--burgundy)]" aria-hidden="true" />,
          },
          {
            num: "02",
            question: "Kimin Adı Silindi?",
            desc: "Tarih kitapları hekimleri ve kurumları yazarken kimlerin adı arşivlerden kazındı, kimler yalnızca numara kaldı?",
            href: `/${locale}/golge-arsiv`,
            cta: "Gölge Arşiv",
            color: "text-[var(--ink)]",
            icon: <Frame className="h-4 w-4 text-[var(--ink)]" aria-hidden="true" />,
          },
          {
            num: "03",
            question: "Nasıl Direnildi?",
            desc: "Mağdurlar, hasta örgütleri ve etik itirazcı hekimler rıza ve insan onuru için hangi kazanımları söktü?",
            href: `/${locale}/direnis`,
            cta: "Biyoetik Çizelgesi",
            color: "text-[var(--green)]",
            icon: <Sparkles className="h-4 w-4 text-[var(--green)]" aria-hidden="true" />,
          },
          {
            num: "04",
            question: "Bugün Ne Değişmeli?",
            desc: "Klinik araştırmalar, ilaç erişimi, algoritmalar ve hasta hakları herkes için nasıl eşit ve şeffaf işler?",
            href: `/${locale}/gelecek`,
            cta: "Adil Tıp & 5 Soru",
            color: "text-[var(--navy)]",
            icon: <Compass className="h-4 w-4 text-[var(--navy)]" aria-hidden="true" />,
          },
        ]
      : [
          {
            num: "01",
            question: "Who Held Power?",
            desc: "Which legal, colonial, wartime, or market structures turned vulnerable bodies into objects of inquiry?",
            href: `/${locale}/atlas`,
            cta: `${caseCount}-Case Atlas`,
            color: "text-[var(--burgundy)]",
            icon: <Scale className="h-4 w-4 text-[var(--burgundy)]" aria-hidden="true" />,
          },
          {
            num: "02",
            question: "Whose Name Was Erased?",
            desc: "While textbooks preserved physicians and institutions, whose names were reduced to ledger numbers or silence?",
            href: `/${locale}/golge-arsiv`,
            cta: "Shadow Archive",
            color: "text-[var(--ink)]",
            icon: <Frame className="h-4 w-4 text-[var(--ink)]" aria-hidden="true" />,
          },
          {
            num: "03",
            question: "How Was It Resisted?",
            desc: "How did survivors, patient coalitions, and dissenting clinicians forge modern bioethics and human rights?",
            href: `/${locale}/direnis`,
            cta: "Ethics Timeline",
            color: "text-[var(--green)]",
            icon: <Sparkles className="h-4 w-4 text-[var(--green)]" aria-hidden="true" />,
          },
          {
            num: "04",
            question: "What Must Change Today?",
            desc: "How do we make clinical trials, drug access, medical devices, and AI work transparently for everyone?",
            href: `/${locale}/gelecek`,
            cta: "Equitable Medicine & 5 Questions",
            color: "text-[var(--navy)]",
            icon: <Compass className="h-4 w-4 text-[var(--navy)]" aria-hidden="true" />,
          },
        ];

  return (
    <section
      aria-label={
        locale === "tr"
          ? "Ana Mesaj ve Kavramsal Çerçeve"
          : "Core Message and Conceptual Synthesis"
      }
      className="rounded-md border-2 border-[var(--navy)]/25 bg-[var(--surface)] p-5 sm:p-8"
    >
      {/* Thesis Header */}
      <div className="border-b border-[var(--border)] pb-6">
        <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
          {locale === "tr"
            ? "NEDEN BU ARŞİV? · ANA MESAJ"
            : "WHY THIS ARCHIVE · CORE THESIS"}
        </div>
        <h2 className="mt-2 max-w-4xl font-serif-display text-2xl font-semibold leading-snug text-[var(--ink)] sm:text-3xl">
          {locale === "tr"
            ? "Tıbbın ilerleme tarihini rıza, kapsayıcılık ve adalet sorumluluğuyla birlikte okuyarak kimsenin dışarıda bırakılmadığı bir sağlık sistemi kurmak."
            : "Reading medical progress alongside consent, inclusion, and accountability so that no population is treated as expendable."}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]">
          {gelecek.manifesto_ozet}
        </p>
      </div>

      {/* Visual Synthesis: Engraving + Dual Historical Asymmetry (Exploitation & Exclusion) */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
        <figure className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg)] lg:col-span-5">
          <button
            type="button"
            onClick={() =>
              openLightbox({
                src: "/archive-media/plate-main-message-bridge.webp",
                alt:
                  locale === "tr"
                    ? "Kilitli arşiv defteri ve boş çerçeveden adalet terazisi ve eşit tıbba uzanan müze gravürü"
                    : "Museum engraving bridging closed archival ledgers and empty frames toward balanced scales and inclusive science",
                caption:
                  locale === "tr"
                    ? "Sömürü ve Dışlanma Hafızasından Çok Paydaşlı Adil Tıbba"
                    : "From Memory of Exploitation & Exclusion to Equitable Medicine",
                source:
                  locale === "tr"
                    ? "Editoryal İllüstrasyon (Temsilî · Tıbbın Hafızası)"
                    : "Editorial Illustration (Conceptual · Memory of Medicine)",
                year: "CC BY-NC-SA 4.0",
              })
            }
            aria-label={
              locale === "tr"
                ? "Kavramsal sentez gravürünü tam boyutta büyüt"
                : "Enlarge conceptual bridge plate"
            }
            className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-[#F5F2EB] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--navy)]"
          >
            <img
              {...responsiveImage("/archive-media/plate-main-message-bridge.webp", "(min-width: 1024px) 50vw, 100vw")}
              loading="lazy"
              decoding="async"
              alt={
                locale === "tr"
                  ? "Kilitli arşiv defteri ve boş çerçeveden adalet terazisi ve eşit tıbba uzanan müze gravürü"
                  : "Museum engraving bridging closed archival ledgers and empty frames toward balanced scales and inclusive science"
              }
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#141311]/75 px-2 py-0.5 font-mono-code text-[10px] text-[#F5F2EB]">
              <ZoomIn className="h-3 w-3" aria-hidden="true" />
              <span>{locale === "tr" ? "Büyüt" : "Zoom"}</span>
            </span>
          </button>
          <figcaption className="border-t border-[var(--border)] px-3.5 py-2 font-mono-code text-[11px] text-[var(--ink-muted)]">
            {locale === "tr"
              ? "Sömürü ve Dışlanma Hafızasından Çok Paydaşlı Adil Tıbba"
              : "From Memory of Exploitation & Exclusion to Equitable Medicine"}
          </figcaption>
        </figure>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {gelecek.dislanma_vs_somuru_koprusu.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded border border-[var(--border)] bg-[var(--bg)] p-4"
            >
              <div>
                <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
                  {idx === 0
                    ? locale === "tr"
                      ? "01 · İSTİSMAR EKSENİ"
                      : "01 · AXIS OF EXPLOITATION"
                    : locale === "tr"
                      ? "02 · DIŞLANMA EKSENİ"
                      : "02 · AXIS OF EXCLUSION"}
                </div>
                <h3 className="mt-1.5 font-serif-display text-lg font-semibold leading-snug text-[var(--ink)]">
                  {item.baslik}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink)]/85">
                  {item.aciklama}
                </p>
              </div>
              <div className="mt-3 border-t border-[var(--border)] pt-2.5 text-[11px] leading-relaxed text-[var(--green)]">
                <strong>
                  {locale === "tr" ? "Hedef: " : "Goal: "}
                </strong>
                {item.guncel_cozum_ilkesi}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Guiding Questions Strip */}
      <div className="mt-6 border-t border-[var(--border)] pt-6">
        <div className="mb-3 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {locale === "tr"
            ? "HER ARŞİV DOSYASINA SORDUĞUMUZ 4 TEMEL SORU"
            : "FOUR GUIDING QUESTIONS ASKED OF EVERY ARCHIVE DOSSIER"}
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fourQuestions.map((q) => (
            <Link
              key={q.num}
              href={q.href}
              className="group flex flex-col justify-between rounded border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors hover:border-[var(--navy)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`font-mono-code text-xs font-bold ${q.color}`}>
                    {q.num}
                  </span>
                  {q.icon}
                </div>
                <h3 className="mt-2 font-serif-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--navy)]">
                  {q.question}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {q.desc}
                </p>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 font-mono-code text-[11px] font-medium text-[var(--navy)]">
                <span>{q.cta}</span>
                <ArrowRight
                  className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
