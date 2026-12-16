"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import type { Locale } from "@/types/archive";
import { formatMediaDateLabel, formatMediaLicense } from "@/lib/archive-data";

export interface LightboxPayload {
  src: string;
  alt: string;
  caption?: string;
  source?: string;
  year?: string;
  license?: string;
}

interface ImageLightboxContextValue {
  openLightbox: (payload: LightboxPayload) => void;
  closeLightbox: () => void;
}

const ImageLightboxContext = createContext<ImageLightboxContextValue | null>(null);

export function ImageLightboxProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const [item, setItem] = useState<LightboxPayload | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = useCallback((payload: LightboxPayload) => {
    setItem(payload);
  }, []);

  const closeLightbox = useCallback(() => {
    setItem(null);
  }, []);

  useEffect(() => {
    if (!item) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeLightbox();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, closeLightbox]);

  return (
    <ImageLightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}

      {item && (
        <div
          className="no-print fixed inset-0 z-[70] flex flex-col bg-[#0E0D0C]/92 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={
            locale === "tr"
              ? "Arşiv görseli tam boyut önizleme"
              : "Full-size archival image preview"
          }
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 pb-3 text-[#F5F2EB]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#D6D0C4]">
              {locale === "tr"
                ? "ARŞİV GÖRSELİ · TAM BOYUT"
                : "ARCHIVAL PLATE · FULL VIEW"}
            </span>

            <div className="flex items-center gap-2">
              <a
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#3E3B35] bg-[#1C1B18] px-3 py-1.5 font-mono-code text-xs text-[#EAE6DD] transition-colors hover:border-[#8DB4E2] hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale === "tr" ? "Orijinal Dosya" : "Original File"}</span>
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#3E3B35] bg-[#13294B] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#8DB4E2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>{locale === "tr" ? "Kapat" : "Close"}</span>
              </button>
            </div>
          </div>

          {/* Centered Uncropped Stage */}
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <figure
              className="flex max-h-full max-w-full flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-auto max-h-[68vh] w-auto max-w-[94vw] rounded-sm border border-[#33312C] bg-[#1A1916] object-contain shadow-2xl sm:max-h-[76vh] sm:max-w-[88vw]"
              />

              {(item.caption || item.alt || item.source) && (
                <figcaption className="mt-3 w-full max-w-3xl rounded border border-[#2F2D28] bg-[#181715] px-4 py-3 text-xs text-[#EAE6DD]">
                  <p className="leading-relaxed text-[#F5F2EB]">
                    {item.caption || item.alt}
                  </p>
                  {(item.source || item.year || item.license) && (
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 font-mono-code text-[10px] text-[#B3ADA2]">
                      <span>{item.source ?? ""}</span>
                      <span>
                        {[
                          item.year
                            ? formatMediaDateLabel(
                                item.year,
                                item.source ?? "",
                                locale
                              )
                            : null,
                          item.license ? formatMediaLicense(item.license, locale) : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </div>
                  )}
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      )}
    </ImageLightboxContext.Provider>
  );
}

export function useImageLightbox(): ImageLightboxContextValue {
  const ctx = useContext(ImageLightboxContext);
  if (!ctx) {
    throw new Error("useImageLightbox must be used within ImageLightboxProvider");
  }
  return ctx;
}
