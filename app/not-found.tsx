import Link from "next/link";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-newsreader",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 · Tıbbın Hafızası / Memory of Medicine",
};

export default function RootNotFoundPage() {
  return (
    <html
      lang="tr"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <title>Sayfa Bulunamadı / Page Not Found · Tıbbın Hafızası / Memory of Medicine</title>
      </head>
      <body className="flex min-h-screen items-center justify-center bg-[var(--bg)] px-4 py-12 text-[var(--ink)] antialiased">
        <main className="w-full max-w-xl space-y-6 rounded-md border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <div className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[var(--burgundy)]">
            HTTP 404 · Sayfa Bulunamadı / Page Not Found
          </div>
          <h1 className="font-serif-display text-3xl font-semibold tracking-tight">
            Tıbbın Hafızası / Memory of Medicine
          </h1>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            İstediğiniz adres arşivde bulunamadı. / The requested URL could not be found.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tr"
              className="rounded bg-[var(--navy-solid)] px-4 py-2 font-mono-code text-xs font-medium text-[#F5F2EB]"
            >
              Ana Sayfa (TR)
            </Link>
            <Link
              href="/tr/atlas"
              className="rounded border border-[var(--border)] px-4 py-2 font-mono-code text-xs font-medium text-[var(--ink)]"
            >
              Zaman &amp; Mekân Atlası (TR)
            </Link>
            <Link
              href="/en"
              className="rounded bg-[var(--navy-solid)] px-4 py-2 font-mono-code text-xs font-medium text-[#F5F2EB]"
            >
              Home (EN)
            </Link>
            <Link
              href="/en/atlas"
              className="rounded border border-[var(--border)] px-4 py-2 font-mono-code text-xs font-medium text-[var(--ink)]"
            >
              Time &amp; Space Atlas (EN)
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
