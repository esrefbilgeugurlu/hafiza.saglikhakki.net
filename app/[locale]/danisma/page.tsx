import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVakalar, isValidLocale } from "@/lib/archive-data";
import {
  AdvisoryReviewForm,
  type ReviewDossierOption,
} from "@/components/AdvisoryReviewForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title:
      locale === "tr"
        ? "Akademik Danışma Değerlendirme Arayüzü"
        : "Academic Advisory Review Interface",
    description:
      locale === "tr"
        ? "Tıbbın Hafızası Akademik Danışma Kurulu üyeleri için özel ve sunucusuz değerlendirme arayüzü."
        : "Private, serverless review interface for members of the Memory of Medicine Academic Advisory Board.",
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export default async function DanismaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const sorted = [...getVakalar(locale)].sort(
    (a, b) => a.yil_siralama - b.yil_siralama
  );

  const dossiers: ReviewDossierOption[] = sorted.map((v, idx) => ({
    id: v.id,
    num: `#${String(idx + 1).padStart(2, "0")}`,
    baslik: v.baslik,
    donem: v.donem,
    kanit_seviyesi: v.kanit_seviyesi,
    sensitivity: v.sensitivity,
  }));

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl rounded-md border border-[var(--border)] bg-[var(--surface)] p-8 text-center font-mono-code text-xs text-[var(--ink-muted)]">
          {locale === "tr"
            ? "Değerlendirme arayüzü yükleniyor..."
            : "Loading review interface..."}
        </div>
      }
    >
      <AdvisoryReviewForm locale={locale} dossiers={dossiers} />
    </Suspense>
  );
}
