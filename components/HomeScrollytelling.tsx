"use client";

import React, { useEffect, useRef, useState } from "react";
import type { Locale } from "@/types/archive";
import type { ScrollytellingScene } from "@/lib/archive-data";

export function HomeScrollytelling({
  scenes,
  locale,
}: {
  scenes: ScrollytellingScene[];
  locale: Locale;
}) {
  const [activeScene, setActiveScene] = useState<number>(
    scenes[0]?.sahne ?? 1
  );
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const num = Number(entry.target.getAttribute("data-scene"));
            if (!Number.isNaN(num)) {
              setActiveScene(num);
            }
          }
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0.1 }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [scenes]);

  const current =
    scenes.find((s) => s.sahne === activeScene) ?? scenes[0];

  const scrollToScene = (num: number) => {
    const target = refs.current.find(
      (el) => Number(el?.getAttribute("data-scene")) === num
    );
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      aria-label={
        locale === "tr" ? "Küratöryel Giriş Anlatısı" : "Curatorial Exhibition Narrative"
      }
      className="mt-14 border-t border-[var(--border)] pt-12"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Sticky Chapter Rail (Desktop Only to avoid mobile Scene 01 duplication) */}
        <div className="hidden lg:block lg:col-span-5">
          <div className="lg:sticky lg:top-28 rounded-md border border-[var(--border)] bg-[var(--surface)] p-6">
            <div className="flex items-center justify-between font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <span>
                {locale === "tr" ? "SERGİ SAHNELERİ" : "EXHIBITION SCENES"}
              </span>
              <span>
                {String(current.sahne).padStart(2, "0")} /{" "}
                {String(scenes.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-4 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--burgundy)]">
              {current.etiket}
            </div>
            <h2 className="mt-2 font-serif-display text-2xl font-semibold leading-snug text-[var(--ink)]">
              {current.baslik}
            </h2>

            {/* Progress / Chapter Jump Buttons */}
            <div className="mt-6 space-y-1.5 border-t border-[var(--border)] pt-4">
              {scenes.map((scene) => {
                const isActive = scene.sahne === activeScene;
                return (
                  <button
                    key={scene.sahne}
                    type="button"
                    onClick={() => scrollToScene(scene.sahne)}
                    className={`flex w-full items-center gap-3 rounded px-2.5 py-2 text-left text-xs transition-colors ${
                      isActive
                        ? "bg-[var(--navy-solid)] text-[#F5F2EB]"
                        : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="font-mono-code text-[11px] opacity-80">
                      {String(scene.sahne).padStart(2, "0")}
                    </span>
                    <span className="font-medium">{scene.etiket}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scrolling Narrative Panels */}
        <div className="space-y-6 lg:col-span-7">
          {/* Compact Mobile Chapter Jump Bar */}
          <div className="flex flex-wrap items-center gap-1.5 lg:hidden">
            <span className="mr-1 font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr" ? "Bölümler:" : "Chapters:"}
            </span>
            {scenes.map((scene) => {
              const isActive = scene.sahne === activeScene;
              return (
                <button
                  key={scene.sahne}
                  type="button"
                  onClick={() => scrollToScene(scene.sahne)}
                  className={`rounded border px-2.5 py-1 font-mono-code text-[11px] transition-colors ${
                    isActive
                      ? "border-[var(--navy)] bg-[var(--navy-solid)] text-[#F5F2EB]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]"
                  }`}
                >
                  {String(scene.sahne).padStart(2, "0")} · {scene.etiket}
                </button>
              );
            })}
          </div>

          {scenes.map((scene, idx) => {
            const isActive = scene.sahne === activeScene;
            return (
              <div
                key={scene.sahne}
                ref={(el) => {
                  refs.current[idx] = el;
                }}
                data-scene={scene.sahne}
                className={`rounded-md border p-6 transition-all sm:p-8 ${
                  isActive
                    ? "border-[var(--navy)] bg-[var(--surface)] shadow-sm"
                    : "border-[var(--border)] bg-[var(--surface)]/65 opacity-85"
                }`}
              >
                <div className="flex items-center gap-3 font-mono-code text-xs uppercase tracking-wider">
                  <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-semibold text-[var(--navy)]">
                    {String(scene.sahne).padStart(2, "0")}
                  </span>
                  <span className="text-[var(--burgundy)]">{scene.etiket}</span>
                </div>

                <h3 className="mt-3 font-serif-display text-xl font-semibold leading-snug text-[var(--ink)] sm:text-2xl">
                  {scene.baslik}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]/90">
                  {scene.metin}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
