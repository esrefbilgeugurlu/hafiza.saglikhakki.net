"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Search } from "lucide-react";

export function LocalizedNotFound({
  defaultLocale = "tr",
}: {
  defaultLocale?: "tr" | "en";
}) {
  const pathname = usePathname() || "";
  const isEn = pathname.startsWith("/en") || (!pathname.startsWith("/tr") && defaultLocale === "en");

  return (
    <>
    <title>
      {isEn
        ? "Page Not Found | Memory of Medicine"
        : "Sayfa Bulunamadı | Tıbbın Hafızası"}
    </title>
    <section
      aria-labelledby="not-found-heading"
      className="mx-auto my-8 max-w-2xl space-y-6 rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 text-center sm:p-10"
    >
      <div className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[var(--burgundy)]">
        HTTP 404 · {isEn ? "Page Not Found" : "Sayfa Bulunamadı"}
      </div>

      <h1
        id="not-found-heading"
        className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)]"
      >
        {isEn
          ? "The requested archive record or page could not be found."
          : "Aradığınız arşiv kaydı veya sayfa bulunamadı."}
      </h1>

      {isEn ? (
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
          The requested page or dossier URL could not be found in{" "}
          <span className="font-medium text-[var(--ink)]">Memory of Medicine</span>. You
          can return to the exhibition entrance or search all 54 documented dossiers in
          the Atlas.
        </p>
      ) : (
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
          İstediğiniz adres <span className="font-medium text-[var(--ink)]">Tıbbın Hafızası</span>{" "}
          arşivinde bulunamadı. Ana girişe dönebilir veya 54 belgeli vakanın yer aldığı
          Zaman &amp; Mekân Atlası&apos;nda arama yapabilirsiniz.
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href={isEn ? "/en" : "/tr"}
          className="inline-flex items-center gap-1.5 rounded bg-[var(--navy-solid)] px-4 py-2 font-mono-code text-xs font-medium text-[#F5F2EB] transition hover:opacity-90"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isEn ? "Back to Home (EN)" : "Ana Sayfaya Dön (TR)"}</span>
        </Link>
        <Link
          href={isEn ? "/en/atlas" : "/tr/atlas"}
          className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-4 py-2 font-mono-code text-xs font-medium text-[var(--ink)] transition hover:border-[var(--navy)]"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isEn ? "Search 54 Dossiers (Atlas)" : "54 Vakada Ara (Atlas)"}</span>
        </Link>
      </div>

      <div className="border-t border-[var(--border)] pt-4 font-mono-code text-xs text-[var(--ink-muted)]">
        <span className="mr-2">{isEn ? "Türkçe Sürüm:" : "English Edition:"}</span>
        <Link
          href={isEn ? "/tr" : "/en"}
          className="text-[var(--navy)] underline underline-offset-2"
        >
          {isEn ? "/tr" : "/en"}
        </Link>
        <span className="mx-2">·</span>
        <Link
          href={isEn ? "/tr/atlas" : "/en/atlas"}
          className="text-[var(--navy)] underline underline-offset-2"
        >
          {isEn ? "/tr/atlas" : "/en/atlas"}
        </Link>
      </div>
    </section>
    </>
  );
}
