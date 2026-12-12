"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Locale } from "@/types/archive";

interface CopyEmailButtonProps {
  locale: Locale;
  email?: string;
  className?: string;
}

export function CopyEmailButton({
  locale,
  email = "bilgi@saglikhakki.net",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const idleLabel = locale === "tr" ? "E-postayı Kopyala" : "Copy Email";
  const activeLabel = locale === "tr" ? "Kopyalandı" : "Copied";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        copied
          ? `${activeLabel}: ${email}`
          : locale === "tr"
            ? `E-posta adresini kopyala: ${email}`
            : `Copy email address: ${email}`
      }
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-1.5 rounded border px-3 py-1.5 font-mono-code text-[11px] font-medium transition-colors ${
        copied
          ? "border-[var(--green)]/60 bg-[var(--green)]/10 text-[var(--green)]"
          : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--navy)] hover:text-[var(--ink)]"
      } ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? activeLabel : idleLabel}</span>
    </button>
  );
}
