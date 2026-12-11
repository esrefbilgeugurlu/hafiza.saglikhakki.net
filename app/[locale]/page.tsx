import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Compass,
  Frame,
  Presentation,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { buildLocaleMetadata } from "@/config/seo-next-metadata";
import {
  getEditoryalMetinler,
  getEtikCizelge,
  getGelecekRehber,
  getGolgeArsiv,
  getNesneler,
  getSiteConfig,
  getSunum,
  getUiStrings,
  getVakalar,
  isValidLocale,
} from "@/lib/archive-data";
import { HomeScrollytelling } from "@/components/HomeScrollytelling";
import { HomeHeroMedia } from "@/components/HomeHeroMedia";
import { ChronologicalTimeline } from "@/components/ChronologicalTimeline";
import { MainMessageManifesto } from "@/components/MainMessageManifesto";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildLocaleMetadata(locale, "");
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const siteConfig = getSiteConfig();
  const ui = getUiStrings(locale);
  const editoryal = getEditoryalMetinler(locale);
  const vakalar = getVakalar(locale);
  const nesneler = getNesneler(locale);
  const golge = getGolgeArsiv(locale);
  const etik = getEtikCizelge(locale);
  const gelecek = getGelecekRehber(locale);
  const sunum = getSunum(locale);

  const pillars = [
    {
      href: `/${locale}/nesneler`,
      icon: <BookOpen className="h-5 w-5 text-[var(--burgundy)]" aria-hidden="true" />,
      badge: `${nesneler.length}`,
      title: locale === "tr" ? "Nesnelerin Gizli Faturası" : "Hidden Cost of Objects",
      desc:
        locale === "tr"
          ? `Spekulumdan toz maskesine ve nabız oksimetresine ${nesneler.length} gündelik tıbbi nesnenin ardındaki belgeli hafızayı keşfedin.`
          : `Trace the documented history behind ${nesneler.length} everyday medical instruments from the speculum and dust respirator to the pulse oximeter.`,
    },
    {
      href: `/${locale}/golge-arsiv`,
      icon: <Frame className="h-5 w-5 text-[var(--ink)]" aria-hidden="true" />,
      badge: `${golge.ismi_geri_verilenler.length} + ${golge.arsivsel_sessizlik.length}`,
      title: locale === "tr" ? "Gölge Arşiv" : "The Shadow Archive",
      desc:
        locale === "tr"
          ? `Adı araştırmalarla geri verilen ${golge.ismi_geri_verilenler.length} isim ve kayıtlardan silinen adsızlar için ${golge.arsivsel_sessizlik.length} boş çerçeve.`
          : `${golge.ismi_geri_verilenler.length} historically eclipsed or dissenting figures alongside ${golge.arsivsel_sessizlik.length} typographic frames confronting archival silence.`,
    },
    {
      href: `/${locale}/atlas`,
      icon: <Compass className="h-5 w-5 text-[var(--archive-blue)]" aria-hidden="true" />,
      badge: `${vakalar.length}`,
      title: locale === "tr" ? "Zaman & Mekân Atlası" : "Time & Space Atlas",
      desc:
        locale === "tr"
          ? `MÖ 1750'den günümüze, küreselden Osmanlı ve Türkiye'ye ${vakalar.length} doğrulanmış vakanın aranabilir arşivi.`
          : `Searchable archive of ${vakalar.length} verified cases spanning 1750 BCE to the present, from global history to Ottoman-Turkish archives.`,
    },
    {
      href: `/${locale}/direnis`,
      icon: <Scale className="h-5 w-5 text-[var(--green)]" aria-hidden="true" />,
      badge: `${etik.length}`,
      title: locale === "tr" ? "Direniş & Biyoetik Çizelgesi" : "Resistance & Ethics Timeline",
      desc:
        locale === "tr"
          ? `1947 Nürnberg Kodu'ndan 2023 klinik formül reformlarına ${etik.length} etik ve hukuki dönüm noktası.`
          : `${etik.length} bioethical and legal turning points from the 1947 Nuremberg Code to 2023 race-neutral clinical formulas.`,
    },
    {
      href: `/${locale}/gelecek`,
      icon: <ShieldCheck className="h-5 w-5 text-[var(--green)]" aria-hidden="true" />,
      badge: locale === "tr" ? "5 Soru" : "5 Questions",
      title: locale === "tr" ? "Adil Tıp & 5 Onam Sorusu" : "Equitable Medicine & Consent",
      desc:
        locale === "tr"
          ? "Çok paydaşlı çözüm gündemi ve gençler ile hastalar için yazdırılabilir 5 soruluk Aydınlatılmış Onam cep kartı."
          : "Multi-stakeholder equity agenda and printable 5-question Informed Consent pocket card for youth and patients.",
    },
    {
      href: `/${locale}/sunum`,
      icon: <Presentation className="h-5 w-5 text-[var(--navy)]" aria-hidden="true" />,
      badge: locale === "tr" ? `${sunum.slaytlar.length} Slayt · PDF` : `${sunum.slaytlar.length} Slides · PDF`,
      title: locale === "tr" ? "Proje Sunumu & PDF Paketi" : "Project Deck & PDF Briefing",
      desc:
        locale === "tr"
          ? "Atölye, ders ve sivil toplum sunumları için 16 slaytlık etkileşimli Türkçe ve İngilizce sunumu inceleyin veya PDF indirin."
          : "Explore or download the 16-slide bilingual TR & EN PDF presentation decks built for workshops and briefings.",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Museum Editorial Hero — 2-Column Layout with Main Message & Archival Visuals */}
      <section className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Core Narrative & Main Message */}
          <div className="space-y-5 lg:col-span-7">
            <div className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--navy)]">
              {locale === "tr"
                ? "SAĞLIK HAKKI DERNEĞİ · HAFIZA MERKEZİ – HAFIZA VE GENÇLİK PROGRAMI"
                : "HEALTH RIGHT ASSOCIATION · HAFIZA MERKEZİ – MEMORY & YOUTH PROGRAM"}
            </div>

            <h1 className="font-serif-display text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl">
              {siteConfig.proje.kisa_ad[locale]}
            </h1>

            <p className="text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {siteConfig.proje.alt_baslik[locale]}
            </p>

            {/* Main Message Callout (At-a-Glance Thesis) */}
            <div className="rounded-md border-l-4 border-l-[var(--burgundy)] border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
              <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--burgundy)]">
                {locale === "tr" ? "ANA MESAJ" : "CORE MESSAGE"}
              </div>
              <p className="mt-1 font-serif-display text-base font-semibold leading-snug text-[var(--ink)] sm:text-lg">
                {locale === "tr"
                  ? "Bilime değil, rızasızlığa ve dışlanmaya karşı hafıza."
                  : "Memory against erasure and coercion—for more trustworthy science."}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]">
                {locale === "tr"
                  ? "Antik Çağ'dan 21. yüzyıla, küresel tıp tarihinden Osmanlı ve Türkiye arşivlerine uzanan 34 belgeli vakayla; tıbbi bilgi üretilirken kimin rızasının çiğnendiğini, kimin adının silindiğini ve bugünün hasta haklarının nasıl kazanıldığını kayıt altına alır. Bilime veya aşıya karşı değil; kimsenin 'gözden çıkarılabilir' sayılmadığı, şeffaf ve kapsayıcı bir sağlık hakkı için hafızanın yanındadır."
                  : "Across 34 documented cases spanning Antiquity to the 21st century—bridging global medical history with Ottoman and Turkish archives—this space records whose consent was bypassed, whose names were erased, and how patient rights were won. Not against science or vaccines, it stands with memory for transparent, inclusive healthcare where no body is expendable."}
              </p>
            </div>

            {/* Clickable Archive Metrics */}
            <div className="grid grid-cols-2 gap-3 border-y border-[var(--border)] py-4 sm:grid-cols-4">
              <Link
                href={`/${locale}/atlas`}
                className="group rounded p-1.5 -m-1.5 transition-colors hover:bg-[var(--bg)]"
              >
                <div className="font-mono-code text-2xl font-semibold text-[var(--navy)] group-hover:underline">
                  {vakalar.length}
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  {locale === "tr" ? "Doğrulanmış Vaka" : "Verified Cases"}
                </div>
              </Link>
              <Link
                href={`/${locale}/nesneler`}
                className="group rounded p-1.5 -m-1.5 transition-colors hover:bg-[var(--bg)]"
              >
                <div className="font-mono-code text-2xl font-semibold text-[var(--burgundy)] group-hover:underline">
                  {nesneler.length}
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  {locale === "tr" ? "Tıbbi Nesne" : "Medical Objects"}
                </div>
              </Link>
              <Link
                href={`/${locale}/golge-arsiv`}
                className="group rounded p-1.5 -m-1.5 transition-colors hover:bg-[var(--bg)]"
              >
                <div className="font-mono-code text-2xl font-semibold text-[var(--ink)] group-hover:underline">
                  {golge.ismi_geri_verilenler.length} + {golge.arsivsel_sessizlik.length}
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  {locale === "tr" ? "Gölge Arşiv" : "Shadow Archive"}
                </div>
              </Link>
              <Link
                href={`/${locale}/direnis`}
                className="group rounded p-1.5 -m-1.5 transition-colors hover:bg-[var(--bg)]"
              >
                <div className="font-mono-code text-2xl font-semibold text-[var(--green)] group-hover:underline">
                  {etik.length}
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  {locale === "tr" ? "Etik Dönüm Noktası" : "Ethics Milestones"}
                </div>
              </Link>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap gap-2.5">
              <a
                href="#zaman-tuneli"
                className="inline-flex items-center gap-2 rounded bg-[var(--navy-solid)] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition-opacity hover:opacity-90"
              >
                <span>
                  {locale === "tr" ? "Zaman Tüneline Bak" : "View Timeline"}
                </span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href={`/${locale}/atlas`}
                className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
              >
                <span>
                  {locale === "tr" ? "Arşiv Atlası" : "Case Atlas"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={`/${locale}/gelecek`}
                className="inline-flex items-center gap-2 rounded border border-[var(--green)]/40 bg-[var(--green)]/10 px-4 py-2.5 text-sm font-medium text-[var(--green)] transition-colors hover:bg-[var(--green)] hover:text-[#F5F2EB]"
              >
                <span>
                  {locale === "tr" ? "5 Onam Sorusu" : "5 Consent Questions"}
                </span>
              </Link>

              <Link
                href={`/${locale}/sunum`}
                className="inline-flex items-center gap-2 rounded border border-[var(--navy)]/35 bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--navy)] transition-colors hover:border-[var(--navy)] hover:bg-[var(--navy-solid)] hover:text-[#F5F2EB]"
              >
                <Presentation className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "tr" ? "16 Slaytlı Sunum (PDF)" : "16-Slide Deck (PDF)"}
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Editorial Museum Plate & Clickable Archival Clippings */}
          <div className="lg:col-span-5">
            <HomeHeroMedia locale={locale} />
          </div>
        </div>
      </section>

      {/* Section 2: Exhibition Galleries & Modules Grid */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--navy)]">
              {locale === "tr" ? "SERGİ HARİTASI & MODÜLLER" : "EXHIBITION MAP & MODULES"}
            </span>
            <h2 className="mt-1 font-serif-display text-3xl font-semibold text-[var(--ink)]">
              {locale === "tr" ? "Sergi Odaları" : "Exhibition Galleries"}
            </h2>
          </div>

          <Link
            href={`/${locale}/metodoloji`}
            className="font-mono-code text-xs underline decoration-dotted underline-offset-4 text-[var(--archive-blue)] hover:text-[var(--navy)]"
          >
            {locale === "tr"
              ? "Kanıt Standardı & Toplu Kaynakça →"
              : "Evidence Standard & Bibliography →"}
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 transition-colors hover:border-[var(--navy)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  {p.icon}
                  <span className="rounded bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono-code text-xs font-semibold text-[var(--ink)]">
                    {p.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-serif-display text-xl font-semibold leading-snug text-[var(--ink)] group-hover:text-[var(--navy)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {p.desc}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 font-mono-code text-xs font-medium text-[var(--navy)]">
                <span>{locale === "tr" ? "Odayı Aç" : "Enter Gallery"}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 3: Promoted Main Message & 4-Question Conceptual Bridge */}
      <MainMessageManifesto
        gelecek={gelecek}
        locale={locale}
        caseCount={vakalar.length}
      />

      {/* Section 4: 5-Scene Curatorial Scrollytelling */}
      <HomeScrollytelling
        scenes={editoryal.ana_sayfa_scrollytelling}
        locale={locale}
      />

      {/* Section 5: At-a-Glance Interactive Chronological Timeline */}
      <ChronologicalTimeline vakalar={vakalar} locale={locale} ui={ui} />
    </div>
  );
}
