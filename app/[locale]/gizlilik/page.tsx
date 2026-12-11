import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, Mail, Scale, ShieldCheck, Users } from "lucide-react";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import { getSiteConfig, isValidLocale } from "@/lib/archive-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildLocaleMetadata(locale, "/gizlilik", {
    title: locale === "tr" ? "Gizlilik & Künye" : "Privacy & Colophon",
  });
}

export default async function GizlilikPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const cfg = getSiteConfig();
  const org = cfg.kurumsal_kimlik.yurutucu_kurum;
  const program = cfg.kurumsal_kimlik.program_ve_destek;
  const kunye = cfg.kurumsal_kimlik.kunye_taslak;
  const gizlilik = cfg.kurumsal_kimlik.gizlilik_ve_cerez_politikasi;

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--navy)]">
          {locale === "tr" ? "ŞEFFAFLIK & AÇIK ERİŞİM" : "TRANSPARENCY & OPEN ACCESS"}
        </span>
        <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {locale === "tr"
            ? "Çerezsiz Gizlilik Politikası, Lisans ve Künye"
            : "Cookieless Privacy Notice, License & Colophon"}
        </h1>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Privacy / KVKK */}
        <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--green)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? "Çerezsiz Gizlilik & KVKK"
                : "Cookieless Privacy Notice"}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            {locale === "tr" ? gizlilik.tr_ozet : gizlilik.en_ozet}
          </p>
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-3 font-mono-code text-xs text-[var(--ink-muted)]">
            <div>
              {locale === "tr" ? "Çerez Kullanımı: " : "Cookies Used: "}
              <strong>{gizlilik.cerez_kullanimi ? "Evet" : locale === "tr" ? "Hayır (Sıfır çerez)" : "No (Zero cookies)"}</strong>
            </div>
            <div className="mt-1">
              {locale === "tr" ? "Tercih Saklama: " : "Preference Storage: "}
              {locale === "tr"
                ? "Yalnızca tarayıcı içi tema (localStorage) ve içerik notu (sessionStorage) — sunucuya iletilmez."
                : "Strictly client-side theme (localStorage) and advisory dismissal (sessionStorage) — never transmitted."}
            </div>
          </div>
        </section>

        {/* License & Disclaimer */}
        <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
            <Scale className="h-4 w-4" aria-hidden="true" />
            <span>
              {locale === "tr"
                ? `Açık Lisans: ${cfg.kurumsal_kimlik.lisans}`
                : `Open License: ${cfg.kurumsal_kimlik.lisans}`}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink)]">
            {program.footer_destek_notu[locale]}
          </p>
          <a
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-code text-xs font-medium text-[var(--navy)] hover:underline"
          >
            <span>Creative Commons Attribution-NonCommercial-ShareAlike 4.0</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </section>
      </div>

      {/* Colophon */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-6 space-y-5">
        <div className="flex items-center gap-2 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--archive-blue)]">
          <Users className="h-4 w-4" aria-hidden="true" />
          <span>{locale === "tr" ? "Proje Künyesi" : "Project Colophon"}</span>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr" ? "Yürütücü Kurum" : "Lead Organization"}
            </dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
              {org.ad[locale]}
            </dd>
          </div>

          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr" ? "Program Bağlamı" : "Program Context"}
            </dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
              {program.program_adi[locale]} — {program.kurum_adi[locale]}
            </dd>
          </div>

          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Proje Koordinasyonu & Editorya"
                : "Project Coordination & Editorial"}
            </dt>
            <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
              {locale === "tr"
                ? kunye.proje_koordinasyonu
                : "Dr. Eşref Bilge Uğurlu — Right to Health Activist"}
            </dd>
          </div>

          <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4">
            <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {locale === "tr"
                ? "Tasarım & Geliştirme"
                : "Design & Development"}
            </dt>
            <dd className="mt-1 text-sm text-[var(--ink)]">
              {locale === "tr"
                ? kunye.tasarim_ve_gelistirme
                : "Right to Health Association (Sağlık Hakkı Derneği)"}
            </dd>
          </div>

          {kunye.akademik_danisma.trim() !== "" && (
            <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-4 sm:col-span-2">
              <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {locale === "tr" ? "Akademik Danışma" : "Academic Advisory"}
              </dt>
              <dd className="mt-1 text-sm text-[var(--ink)]">
                {kunye.akademik_danisma}
              </dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="text-xs text-[var(--ink-muted)]">
            {locale === "tr"
              ? "Kaynak önerisi, arşiv belgesi katkısı veya düzeltme bildirimi için:"
              : "For source suggestions, archival contributions, or corrections:"}
          </div>

          <a
            href={`mailto:${kunye.iletisim_ve_duzeltme_bildirimi}`}
            className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2 font-mono-code text-xs font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{kunye.iletisim_ve_duzeltme_bildirimi}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
