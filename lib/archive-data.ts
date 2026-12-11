import type {
  EtikBelge,
  GelecekRehberVerisi,
  GolgeArsivVerisi,
  Locale,
  NesneKarti,
  Vaka,
} from "@/types/archive";

import siteConfig from "@/data/site-config.json";
import i18nUi from "@/data/i18n-ui.json";

import vakalarTr from "@/data/tr/vakalar.json";
import nesnelerTr from "@/data/tr/nesneler.json";
import golgeArsivTr from "@/data/tr/golge-arsiv.json";
import etikCizelgeTr from "@/data/tr/etik-cizelge.json";
import gelecekRehberTr from "@/data/tr/gelecek-rehber.json";
import editoryalMetinlerTr from "@/data/tr/editoryal-metinler.json";

import vakalarEn from "@/data/en/vakalar.json";
import nesnelerEn from "@/data/en/nesneler.json";
import golgeArsivEn from "@/data/en/golge-arsiv.json";
import etikCizelgeEn from "@/data/en/etik-cizelge.json";
import gelecekRehberEn from "@/data/en/gelecek-rehber.json";
import editoryalMetinlerEn from "@/data/en/editoryal-metinler.json";

export interface ScrollytellingScene {
  sahne: number;
  etiket: string;
  baslik: string;
  metin: string;
}

export interface MethodologyPrinciple {
  baslik: string;
  aciklama: string;
}

export interface EditoryalMetinlerVerisi {
  ana_sayfa_scrollytelling: ScrollytellingScene[];
  metodoloji_ilkeleri: MethodologyPrinciple[];
}

export type UiStrings = (typeof i18nUi)["tr"];
export type SiteConfig = typeof siteConfig;

export interface AggregatedCitation {
  id: string;
  tur: string;
  referans: string;
  sourceKind: "case" | "milestone";
  linkedId: string;
  linkedTitle: string;
  linkedCaseIds: string[];
  period: string;
}

export function isValidLocale(value: string): value is Locale {
  return value === "tr" || value === "en";
}

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}

export function getUiStrings(locale: Locale): UiStrings {
  return i18nUi[locale];
}

export function getVakalar(locale: Locale): Vaka[] {
  return (locale === "tr" ? vakalarTr : vakalarEn) as Vaka[];
}

export function getVakaById(locale: Locale, id: string): Vaka | undefined {
  return getVakalar(locale).find((v) => v.id === id);
}

export function getNesneler(locale: Locale): NesneKarti[] {
  return (locale === "tr" ? nesnelerTr : nesnelerEn) as NesneKarti[];
}

export function getGolgeArsiv(locale: Locale): GolgeArsivVerisi {
  return (locale === "tr" ? golgeArsivTr : golgeArsivEn) as GolgeArsivVerisi;
}

export function getEtikCizelge(locale: Locale): EtikBelge[] {
  return (locale === "tr" ? etikCizelgeTr : etikCizelgeEn) as EtikBelge[];
}

export function getGelecekRehber(locale: Locale): GelecekRehberVerisi {
  return (locale === "tr" ? gelecekRehberTr : gelecekRehberEn) as GelecekRehberVerisi;
}

export function getEditoryalMetinler(locale: Locale): EditoryalMetinlerVerisi {
  return (
    locale === "tr" ? editoryalMetinlerTr : editoryalMetinlerEn
  ) as EditoryalMetinlerVerisi;
}

export function isSpecialTransparencyCase(vaka: Vaka): boolean {
  const lvl = vaka.kanit_seviyesi;
  return (
    lvl.includes("Söylenti") ||
    lvl.includes("İkincil") ||
    lvl.includes("Myth") ||
    lvl.includes("Secondary")
  );
}

export function getAggregatedBibliography(locale: Locale): AggregatedCitation[] {
  const vakalar = getVakalar(locale);
  const milestones = getEtikCizelge(locale);
  const items: AggregatedCitation[] = [];

  for (const vaka of vakalar) {
    vaka.kaynaklar.forEach((k, idx) => {
      items.push({
        id: `case-${vaka.id}-${idx}`,
        tur: k.tur,
        referans: k.referans,
        sourceKind: "case",
        linkedId: vaka.id,
        linkedTitle: vaka.baslik,
        linkedCaseIds: [vaka.id],
        period: vaka.donem,
      });
    });
  }

  for (const doc of milestones) {
    items.push({
      id: `milestone-${doc.id}`,
      tur: doc.kategori,
      referans: doc.referans,
      sourceKind: "milestone",
      linkedId: doc.id,
      linkedTitle: doc.belge_adi,
      linkedCaseIds: doc.bagli_vaka_idler,
      period: doc.donem_etiketi,
    });
  }

  return items;
}
