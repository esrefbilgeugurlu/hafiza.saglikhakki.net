"use client";

import React, { useEffect, useState } from "react";
import { BookMarked, Check, Copy, Printer, Quote } from "lucide-react";
import type { Locale, Vaka } from "@/types/archive";

function escapeBib(str: string): string {
  return str.replace(/[{}]/g, "");
}

export function CaseCitationAndPrintBar({
  vaka,
  locale,
  isDrawer = false,
}: {
  vaka: Vaka;
  locale: Locale;
  isDrawer?: boolean;
}) {
  const [openCite, setOpenCite] = useState(false);
  const [copiedFmt, setCopiedFmt] = useState<string | null>(null);

  useEffect(() => {
    if (!isDrawer && typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("print") === "1") {
        const timer = window.setTimeout(() => window.print(), 350);
        return () => window.clearTimeout(timer);
      }
    }
  }, [isDrawer]);

  const url = `https://hafiza.saglikhakki.net/${locale}/atlas/${vaka.id}`;
  const apaAuthor =
    locale === "tr"
      ? "Uğurlu, E. B., & Sağlık Hakkı Derneği"
      : "Uğurlu, E. B., & Health Right Association";
  const chicagoAuthor =
    locale === "tr"
      ? "Eşref Bilge Uğurlu ve Sağlık Hakkı Derneği"
      : "Eşref Bilge Uğurlu and Health Right Association";
  const bibAuthor =
    locale === "tr"
      ? "{Uğurlu, Eşref Bilge} and {Sağlık Hakkı Derneği}"
      : "{Uğurlu, Eşref Bilge} and {Health Right Association}";
  const archiveName =
    locale === "tr"
      ? "Tıbbın Hafızası: Beden, İktidar ve Adil Tıp İçin Dijital Arşiv"
      : "Memory of Medicine: Digital Archive on Bodies, Power, and Equitable Healthcare";
  const typeTag = locale === "tr" ? "[Vaka dosyası]" : "[Case dossier]";
  const doiLabel = locale === "tr" ? "Arşiv DOI" : "Archive DOI";
  const archiveDoi = "10.5281/zenodo.25111010";
  const displayTitle = vaka.baslik.includes(vaka.donem)
    ? vaka.baslik
    : `${vaka.baslik} (${vaka.donem})`;
  const updatedText =
    locale === "tr"
      ? "Son güncelleme Aralık 2026"
      : "Last updated December 2026";

  const apa = `${apaAuthor}. (2026). ${displayTitle} ${typeTag}. ${archiveName}. ${url} (${doiLabel}: ${archiveDoi})`;
  const chicago = `${chicagoAuthor}. "${displayTitle}." ${archiveName}. ${updatedText}. ${url} (${doiLabel}: ${archiveDoi}).`;
  const bibKey = `hafiza_${vaka.id.replace(/[^a-z0-9]/gi, "_")}`;
  const bibtex = `@misc{${bibKey},
  author = {${bibAuthor}},
  title = {{${escapeBib(displayTitle)}}},
  howpublished = {${escapeBib(archiveName)}},
  year = {2026},
  url = {${url}},
  note = {Archive DOI: ${archiveDoi}; CC BY-NC-SA 4.0; ${escapeBib(vaka.kanit_seviyesi)}}
}`;

  const copyText = async (fmt: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedFmt(fmt);
      window.setTimeout(() => setCopiedFmt(null), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <div className="no-print space-y-3 pt-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOpenCite((prev) => !prev)}
          aria-expanded={openCite}
          className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono-code text-[11px] font-medium transition-colors ${
            openCite
              ? "border-[var(--navy)] bg-[var(--navy-solid)] text-[#F5F2EB]"
              : "border-[var(--border)] bg-[var(--bg)] text-[var(--navy)] hover:border-[var(--navy)]"
          }`}
        >
          <Quote className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {locale === "tr"
              ? "Kaynak Göster (APA / BibTeX)"
              : "Cite Dossier (APA / BibTeX)"}
          </span>
        </button>

        {isDrawer ? (
          <a
            href={`/${locale}/atlas/${vaka.id}?print=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-code text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "tr" ? "PDF / Yazdır" : "Print / PDF"}</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-code text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "tr" ? "PDF / Yazdır" : "Print / PDF"}</span>
          </button>
        )}
      </div>

      {openCite && (
        <div className="space-y-3 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4 text-xs">
          <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--navy)]">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? "Akademik Atıf Biçimleri"
                : "Academic Citation Formats"}
            </span>
          </div>

          <div className="space-y-2.5">
            {[
              { id: "APA", label: "APA 7", text: apa },
              { id: "Chicago", label: "Chicago", text: chicago },
              { id: "BibTeX", label: "BibTeX", text: bibtex },
            ].map((item) => (
              <div
                key={item.id}
                className="rounded border border-[var(--border)] bg-[var(--surface)] p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    lang="en"
                    className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--burgundy)]"
                  >
                    {item.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(item.id, item.text)}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-code text-[10px] font-medium text-[var(--ink)] hover:border-[var(--navy)]"
                  >
                    {copiedFmt === item.id ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--green)]" aria-hidden="true" />
                        <span>
                          {locale === "tr" ? "Kopyalandı" : "Copied"}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>
                          {locale === "tr" ? "Kopyala" : "Copy"}
                        </span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap break-all font-mono-code text-[11px] leading-relaxed text-[var(--ink)]/90">
                  {item.text}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
