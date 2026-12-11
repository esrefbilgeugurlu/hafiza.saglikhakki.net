"use client";

import React, { useEffect, useState } from "react";
import { Info, X } from "lucide-react";
import type { UiStrings } from "@/lib/archive-data";

const SESSION_KEY = "hafiza-advisory-dismissed";

export function ContentAdvisory({ ui }: { ui: UiStrings }) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      role="region"
      aria-label={ui.content_advisory.etiket}
      className="no-print border-b border-[var(--border)] bg-[var(--surface-muted)]/85 text-xs text-[var(--ink)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6">
        <div className="flex items-start gap-2 sm:items-center">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--archive-blue)] sm:mt-0"
            aria-hidden="true"
          />
          <p className="leading-snug">
            <span className="mr-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wide text-[var(--navy)]">
              {ui.content_advisory.etiket}:
            </span>
            <span className="text-[var(--ink-muted)]">
              {ui.content_advisory.metin}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          className="inline-flex shrink-0 items-center gap-1 self-end rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)] focus:outline-none focus:ring-2 focus:ring-[var(--navy)] sm:self-auto"
        >
          <span>{ui.content_advisory.kapat}</span>
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
