import type {
  EtikBelge,
  GelecekRehberVerisi,
  GlossaryTerm,
  GolgeArsivVerisi,
  Locale,
  NesneKarti,
  RevisionLogEntry,
  SunumVerisi,
  Vaka,
} from "@/types/archive";

import siteConfig from "@/data/site-config.json";
import i18nUi from "@/data/i18n-ui.json";
import archiveMedia from "@/data/archive-media.json";

import vakalarTr from "@/data/tr/vakalar.json";
import nesnelerTr from "@/data/tr/nesneler.json";
import golgeArsivTr from "@/data/tr/golge-arsiv.json";
import etikCizelgeTr from "@/data/tr/etik-cizelge.json";
import gelecekRehberTr from "@/data/tr/gelecek-rehber.json";
import editoryalMetinlerTr from "@/data/tr/editoryal-metinler.json";
import sunumTr from "@/data/tr/sunum.json";

import vakalarEn from "@/data/en/vakalar.json";
import nesnelerEn from "@/data/en/nesneler.json";
import golgeArsivEn from "@/data/en/golge-arsiv.json";
import etikCizelgeEn from "@/data/en/etik-cizelge.json";
import gelecekRehberEn from "@/data/en/gelecek-rehber.json";
import editoryalMetinlerEn from "@/data/en/editoryal-metinler.json";
import sunumEn from "@/data/en/sunum.json";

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
  kavramlar_sozlugu?: GlossaryTerm[];
  guncelleme_gunlugu?: RevisionLogEntry[];
}

export interface ArchiveMediaEntry {
  src: string;
  year: {
    tr: string;
    en: string;
  };
  source: {
    tr: string;
    en: string;
  };
  license: string;
  caption: {
    tr: string;
    en: string;
  };
}

export interface OpenArchivePortal {
  name: string;
  url: string;
  note: {
    tr: string;
    en: string;
  };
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

export function getSunum(locale: Locale): SunumVerisi {
  return (locale === "tr" ? sunumTr : sunumEn) as SunumVerisi;
}

export function getCaseMedia(caseId: string): ArchiveMediaEntry | null {
  const map = archiveMedia.cases as Record<string, ArchiveMediaEntry>;
  return map[caseId] ?? null;
}

export function getAllCaseMedia(): Record<string, ArchiveMediaEntry> {
  return archiveMedia.cases as Record<string, ArchiveMediaEntry>;
}

export function getShadowMedia(shadowId: string): ArchiveMediaEntry | null {
  const map = archiveMedia.shadows as Record<string, ArchiveMediaEntry>;
  return map[shadowId] ?? null;
}

export function getMilestoneMedia(milestoneId: string): ArchiveMediaEntry | null {
  const map = archiveMedia.milestones as Record<string, ArchiveMediaEntry>;
  return map[milestoneId] ?? null;
}

export function getObjectMedia(objectId: string): ArchiveMediaEntry | null {
  const map = archiveMedia.objects as Record<string, ArchiveMediaEntry>;
  return map[objectId] ?? null;
}

export function getOpenArchiveLinks(vaka: Vaka): OpenArchivePortal[] {
  const portals: OpenArchivePortal[] = [];
  const isOttoman =
    vaka.kapsam.includes("Osmanlı") || vaka.kapsam.includes("Ottoman");

  if (isOttoman) {
    portals.push(
      {
        name: "SALT Araştırma",
        url: "https://archives.saltresearch.org",
        note: {
          tr: "Geç Osmanlı ve erken Cumhuriyet sağlık, hastane ve basın arşivleri",
          en: "Late Ottoman & early Republican medical, hospital, and press archives",
        },
      },
      {
        name: "DergiPark",
        url: "https://dergipark.org.tr",
        note: {
          tr: "Osmanlı Bilimi Araştırmaları, Lokman Hekim ve Türkiye Biyoetik Dergisi",
          en: "Turkish peer-reviewed medical history & bioethics journals",
        },
      },
      {
        name: "TBMM Zabıt Cerideleri",
        url: "https://www.tbmm.gov.tr",
        note: {
          tr: "1921 esir müzakereleri ve sağlık mevzuatı tutanakları",
          en: "1921 parliamentary debates and public health legislative transcripts",
        },
      },
      {
        name: "T.C. Cumhurbaşkanlığı Devlet Arşivleri",
        url: "https://www.devletarsivleri.gov.tr",
        note: {
          tr: "Osmanlı Arşivi (BOA) sıhhiye, bimarhane ve nizamname belgeleri",
          en: "Presidency of State Archives Ottoman sanitary, asylum, and decree catalogs",
        },
      },
      {
        name: "Mevzuat Bilgi Sistemi (Resmî Gazete)",
        url: "https://www.mevzuat.gov.tr",
        note: {
          tr: "1593 Umumi Hıfzıssıhha, 224 Sayılı Kanun, 6111 Sayılı Kanun ve Hasta Hakları Yönetmeliği",
          en: "Official Gazette texts: Law No. 1593, Law No. 224, Law No. 6111, and Patient Rights Regulation",
        },
      }
    );
  } else {
    if (
      vaka.id === "ravensbruck-ve-birim-731" ||
      vaka.id === "kuresel-ojeni-ve-aktion-t4-1927"
    ) {
      portals.push(
        {
          name: "Harvard Nuremberg Trials Project",
          url: "https://nuremberg.law.harvard.edu",
          note: {
            tr: "Doktorlar Davası (Medical Case) birincil tutanak ve kanıt belgeleri",
            en: "Primary transcripts and evidence exhibits from the Nuremberg Medical Case",
          },
        },
        {
          name: "USHMM Collections",
          url: "https://www.ushmm.org",
          note: {
            tr: "Aktion T4 ve Ravensbrück kurban kayıtları ve tanıklık arşivleri",
            en: "Archival records and survivor testimonies on Aktion T4 and Ravensbrück",
          },
        }
      );
    }

    portals.push(
      {
        name: "Wellcome Collection",
        url: "https://wellcomecollection.org",
        note: {
          tr: "Açık lisanslı tıp tarihi gravürleri, el yazmaları ve belgeler",
          en: "Open-access historical medical engravings, manuscripts, and archives",
        },
      },
      {
        name: "PubMed Central (PMC)",
        url: "https://www.ncbi.nlm.nih.gov/pmc/",
        note: {
          tr: "Açık erişimli hakemli tıp etiği, farmakoloji ve klinik eşitlik makaleleri",
          en: "Open-access peer-reviewed bioethics, pharmacology, and health equity studies",
        },
      }
    );
  }

  return portals;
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

export type SourceTier = "primary" | "academic" | "other";

export function classifySourceTier(tur: string): SourceTier {
  const normalized = tur.toLocaleLowerCase("en-US");
  if (
    normalized.includes("birincil") ||
    normalized.includes("primary") ||
    normalized.includes("mevzuat") ||
    normalized.includes("legislation") ||
    normalized.includes("tutanak") ||
    normalized.includes("transcript")
  ) {
    return "primary";
  }
  if (
    normalized.includes("hakemli") ||
    normalized.includes("peer") ||
    normalized.includes("akademik") ||
    normalized.includes("academic")
  ) {
    return "academic";
  }
  return "other";
}

export function getSourceTierBadgeLabel(
  tier: SourceTier,
  locale: Locale
): string {
  switch (tier) {
    case "primary":
      return locale === "tr" ? "Birincil / Mevzuat" : "Primary / Statutory";
    case "academic":
      return locale === "tr" ? "Hakemli / Akademik" : "Peer-Reviewed / Academic";
    case "other":
      return locale === "tr" ? "Belgesel / Rapor" : "Documentary / Record";
  }
}

export function extractPubMedUrl(referans: string): string | null {
  const match = referans.match(/PMID:\s*(\d+)/i);
  return match ? `https://pubmed.ncbi.nlm.nih.gov/${match[1]}/` : null;
}

export function isEditorialPlateSource(source: string): boolean {
  return (
    source.includes("Editoryal Gravür") ||
    source.includes("Müze Gravürü") ||
    source.includes("Editorial Plate") ||
    source.includes("Ed. Plate")
  );
}

export function formatMediaDateLabel(
  year: string,
  source: string,
  locale: Locale
): string {
  if (isEditorialPlateSource(source)) {
    return locale === "tr"
      ? `Temsilî Dönem: ${year}`
      : `Depicted Historical Period: ${year}`;
  }
  return locale === "tr"
    ? `Görsel Tarihi: ${year}`
    : `Visual Date: ${year}`;
}

export function formatMediaCardBadge(
  year: string,
  source: string,
  locale: Locale
): string {
  if (isEditorialPlateSource(source)) {
    return locale === "tr"
      ? `Temsilî Dönem · ${year}`
      : `Depicted Era · ${year}`;
  }
  return locale === "tr" ? `Görsel: ${year}` : `Photo: ${year}`;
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
