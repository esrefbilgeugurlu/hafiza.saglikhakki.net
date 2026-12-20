import type {
  BirincilBelgeKaydi,
  CitationVerification,
  EtikBelge,
  GelecekRehberVerisi,
  GlossaryTerm,
  GolgeArsivVerisi,
  Locale,
  NesneKarti,
  RevisionLogEntry,
  SunumVerisi,
  Vaka,
  VerificationMethod,
} from "@/types/archive";

import siteConfig from "@/data/site-config.json";
import i18nUi from "@/data/i18n-ui.json";
import archiveMedia from "@/data/archive-media.json";
import citationVerification from "@/data/citation-verification.json";

import vakalarTr from "@/data/tr/vakalar.json";
import nesnelerTr from "@/data/tr/nesneler.json";
import golgeArsivTr from "@/data/tr/golge-arsiv.json";
import etikCizelgeTr from "@/data/tr/etik-cizelge.json";
import gelecekRehberTr from "@/data/tr/gelecek-rehber.json";
import editoryalMetinlerTr from "@/data/tr/editoryal-metinler.json";
import sunumTr from "@/data/tr/sunum.json";
import birincilBelgelerTr from "@/data/tr/birincil-belgeler.json";

import vakalarEn from "@/data/en/vakalar.json";
import nesnelerEn from "@/data/en/nesneler.json";
import golgeArsivEn from "@/data/en/golge-arsiv.json";
import etikCizelgeEn from "@/data/en/etik-cizelge.json";
import gelecekRehberEn from "@/data/en/gelecek-rehber.json";
import editoryalMetinlerEn from "@/data/en/editoryal-metinler.json";
import sunumEn from "@/data/en/sunum.json";
import birincilBelgelerEn from "@/data/en/birincil-belgeler.json";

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
  queryLabel: {
    tr: string;
    en: string;
  };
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
  kanit_notu?: string;
  url?: string;
  url_etiketi?: string;
  sourceKind: "case" | "milestone";
  linkedId: string;
  linkedTitle: string;
  linkedCaseIds: string[];
  period: string;
  verification?: CitationVerification;
}

function stripReviewNote<T extends { review_note?: string }>(item: T): T {
  if (!("review_note" in item) || item.review_note === undefined) {
    return item;
  }
  const rest = { ...item };
  delete rest.review_note;
  return rest;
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
  const list = (locale === "tr" ? vakalarTr : vakalarEn) as Vaka[];
  return list.map(stripReviewNote);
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

export function getBirincilBelgeler(locale: Locale): BirincilBelgeKaydi[] {
  const list = (locale === "tr"
    ? birincilBelgelerTr
    : birincilBelgelerEn) as BirincilBelgeKaydi[];
  return list.map(stripReviewNote);
}

export function getBirincilBelgelerByVakaId(
  locale: Locale,
  vakaId: string
): BirincilBelgeKaydi[] {
  return getBirincilBelgeler(locale).filter(
    (doc) => doc.bagli_vaka_id === vakaId
  );
}

export function isRegionalOttomanOrTurkey(kapsam: string): boolean {
  return (
    kapsam.includes("Osmanlı") ||
    kapsam.includes("Ottoman") ||
    kapsam.includes("Türkiye") ||
    kapsam.includes("Turkey")
  );
}

/** Stable in-page anchor for a glossary term (used by Metodoloji and dossier pages). */
export function glossaryAnchor(term: string): string {
  const map: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
  return (
    "kavram-" +
    term
      .toLocaleLowerCase("tr-TR")
      .replace(/[çğıİöşüâîû]/g, (ch) => map[ch] ?? ch)
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
  );
}

/** Stable in-page anchor for a primary document card on the Metodoloji page. */
export function primaryDocAnchor(docId: string): string {
  return `belge-${docId}`;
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

interface CaseArchiveQueryConfig {
  pubmed: string;
  dergipark?: { tr: string; en: string };
  salt?: string;
  tbmm?: string;
  mevzuatNo?: { no: string; tertip: string; labelTr: string; labelEn: string };
  wellcome?: string;
  nuremberg?: string;
  ushmm?: string;
  nara?: string;
  whoIris?: string;
  internetArchive?: string;
}

const CASE_ARCHIVE_QUERIES: Record<string, CaseArchiveQueryConfig> = {
  "antik-cag-beden-hiyerarsisi": {
    pubmed: "Hammurabi medicine OR Herophilus dissection",
    wellcome: "Hammurabi medicine",
    internetArchive: "Celsus De Medicina",
  },
  "osmanli-cerrahi-riza-senetleri-1524": {
    pubmed: "25827701 OR (Bursa consent Sharia 1524)",
    dergipark: { tr: "cerrahi rıza senedi şeriyye sicili", en: "Ottoman surgical consent deed Sharia court" },
    salt: "şeriyye sicili tabip cerrah",
  },
  "ingiltere-anatomi-yasasi-1832": {
    pubmed: "Anatomy Act 1832 workhouse dissection",
    wellcome: "Anatomy Act 1832",
    internetArchive: "Anatomy Act 1832 2 & 3 Will IV c 75",
  },
  "osmanli-ebelik-ve-frengi-denetimi": {
    pubmed: "Ottoman syphilis OR Ottoman midwifery",
    dergipark: { tr: "Osmanlı ebelik frengi nizamnamesi", en: "Ottoman midwifery syphilis regulation" },
    tbmm: "Frengi",
    salt: "frengi hastanesi ebelik",
  },
  "anarcha-betsey-lucy-1845": {
    pubmed: "\"Marion Sims\" fistula",
    wellcome: "vesicovaginal fistula Marion Sims",
    internetArchive: "J. Marion Sims Story of My Life",
  },
  "itaatsizligin-tibbilesmesi-1851": {
    pubmed: "drapetomania OR Cartwright slavery medicine",
    wellcome: "Salpetriere Charcot hysteria",
    internetArchive: "New Orleans medical and surgical journal 1851",
  },
  "toptasi-bimarhanesi-1873": {
    pubmed: "Toptasi mental hospital Ottoman psychiatry",
    dergipark: { tr: "Toptaşı Bimarhanesi Bakırköy", en: "Toptasi mental asylum Ottoman psychiatry" },
    salt: "Toptaşı Bimarhanesi Mazhar Osman",
  },
  "osmanli-cumhuriyet-asi-hafizasi-telkihhane-1892": {
    pubmed: "Ottoman smallpox vaccination",
    dergipark: { tr: "Telkihhane çiçek aşısı nizamnamesi", en: "Telkihhane Ottoman smallpox vaccination" },
    salt: "Telkihhane çiçek aşısı Hıfzıssıhha",
    tbmm: "Hıfzıssıhha",
  },
  "somurge-afrikasi-uyku-hastaligi-ve-lomidine-1906": {
    pubmed: "atoxyl sleeping sickness Koch OR Lomidine Cameroon",
    wellcome: "sleeping sickness trypanosomiasis",
    whoIris: "trypanosomiasis pentamidine Cameroon",
  },
  "osmanli-savas-esirleri-seydibesir-1914": {
    pubmed: "Ottoman prisoners of war",
    dergipark: { tr: "Seydibeşir esir kampı trahom", en: "Sidi Bishr Ottoman POW trachoma" },
    tbmm: "Seydibeşir",
    salt: "Mısır esir kampı Seydibeşir",
  },
  "erzurum-tifus-etigi-tartismasi-1915": {
    pubmed: "18697428 OR (typhus experiment Ottoman 1915)",
    dergipark: { tr: "Erzurum tifüs Tevfik Sağlam Hamdi Suat", en: "Erzurum typhus vaccine experiment 1915" },
    salt: "Tevfik Sağlam tifüs aşısı",
  },
  "dr-safiye-ali-direnis-1923": {
    pubmed: "\"Safiye Ali\" OR (female physicians Turkey)",
    dergipark: { tr: "Safiye Ali Zaruhi Kavalcıyan kadın hekim", en: "Safiye Ali Kavalciyan pioneer women physicians" },
    salt: "Safiye Ali Süt Damlası",
    tbmm: "kadın tabip Darülfünun",
  },
  "kuresel-ojeni-ve-aktion-t4-1927": {
    pubmed: "\"Buck v. Bell\" OR \"Aktion T4\" eugenics",
    nuremberg: "euthanasia T4 Karl Brandt",
    ushmm: "Aktion T4 euthanasia program",
  },
  "erken-cumhuriyet-ojeni-tartismasi-1930": {
    pubmed: "eugenics Turkey OR Turkish Republic eugenics",
    dergipark: { tr: "erken Cumhuriyet öjeni Umumi Hıfzıssıhha", en: "early Republican Turkey eugenics" },
    mevzuatNo: {
      no: "1593",
      tertip: "3",
      labelTr: "1593 Sayılı Umumi Hıfzıssıhha Kanunu",
      labelEn: "Law No. 1593 on Public Hygiene",
    },
    tbmm: "Umumi Hıfzıssıhha",
  },
  "lubeck-bcg-ve-elixir-sulfanilamide-1930": {
    pubmed: "35768133 OR 8973233 OR (Elixir Sulfanilamide 1937)",
    wellcome: "Lubeck BCG disaster 1930",
    internetArchive: "Sulfanilamide 1937 FDA",
  },
  "tuskegee-frengi-deneyi-1932": {
    pubmed: "Tuskegee syphilis study Belmont Report ethics",
    nara: "Tuskegee Syphilis Study",
    internetArchive: "The Belmont report ethical principles",
  },
  "lobotomi-ve-vipeholm-engellilik-1935": {
    pubmed: "Vipeholm dental caries study OR Rosemary Kennedy lobotomy ethics",
    wellcome: "lobotomy",
    internetArchive: "Vipeholm",
  },
  "ravensbruck-ve-birim-731": {
    pubmed: "Ravensbruck sulfonamide experiments OR Unit 731 Harbin ethics",
    nuremberg: "Ravensbruck Jadwiga Dzido sulfanilamide",
    ushmm: "Ravensbruck medical experiments",
  },
  "kanada-yerli-yatili-okul-beslenme-deneyleri-1942": {
    pubmed: "residential schools nutrition Canada",
    internetArchive: "Truth Reconciliation Commission Canada residential",
    whoIris: "Indigenous nutrition child health inequality",
  },
  "insan-radyasyon-deneyleri-achre-1945": {
    pubmed: "\"Human Radiation Experiments\"",
    nara: "Advisory Committee Human Radiation Experiments",
    internetArchive: "ACHRE Final Report 1995",
  },
  "guatemala-frengi-deneyleri-1946": {
    pubmed: "Guatemala syphilis study Reverby",
    nara: "Guatemala STD Inoculation Study 1946",
    internetArchive: "Ethically Impossible STD Research Guatemala 2011",
  },
  "henrietta-lacks-hela-1951": {
    pubmed: "Henrietta Lacks HeLa consent NIH",
    internetArchive: "Henrietta Lacks HeLa",
  },
  "porto-riko-enovid-denemeleri-1956": {
    pubmed: "13545267 OR (Puerto Rico Enovid Pincus)",
    nara: "Nelson Pill Hearings 1970 oral contraceptives",
    internetArchive: "oral contraceptives 1970 Senate",
  },
  "holmesburg-hapishanesi-deneyleri-1951": {
    pubmed: "Holmesburg Prison Kligman",
    nara: "prisoner research 45 CFR 46 Subpart C",
    internetArchive: "Holmesburg Prison medical experiments",
  },
  "des-ve-dalkon-shield-kadin-sagligi-1953": {
    pubmed: "1172860 OR Herbst clear-cell adenocarcinoma DES OR Dalkon Shield MMWR 1983",
    nara: "Medical Device Amendments 1976 Dalkon Shield",
    internetArchive: "Dalkon Shield",
  },
  "willowbrook-ve-beecher-ifsasi-1956": {
    pubmed: "Henry Beecher Ethics and Clinical Research 1966 OR Willowbrook hepatitis Krugman",
    nara: "Willowbrook State School consent decree",
    internetArchive: "Willowbrook hepatitis OR Beecher ethics",
  },
  "talidomid-ve-frances-kelsey-1957": {
    pubmed: "Kelsey thalidomide",
    nara: "Frances Oldham Kelsey FDA thalidomide",
    wellcome: "thalidomide tragedy congenital",
  },
  "nusret-fisek-sagligin-sosyallestirilmesi-1961": {
    pubmed: "\"Nusret Fisek\" OR (\"socialization of health\" Turkey)",
    dergipark: { tr: "Nusret Fişek 224 sayılı kanun sosyalleştirme", en: "Nusret Fisek Law 224 socialization Turkey" },
    mevzuatNo: {
      no: "224",
      tertip: "4",
      labelTr: "224 Sayılı Sosyalleştirme Kanunu",
      labelEn: "Law No. 224 (Socialization of Health Services)",
    },
    tbmm: "Sağlık Hizmetlerinin Sosyalleştirilmesi",
  },
  "jewish-chronic-disease-hospital-kanser-deneyi-1963": {
    pubmed: "\"Jewish Chronic Disease Hospital\"",
    nara: "Hyman v Jewish Chronic Disease Hospital 1965",
    internetArchive: "Experimentation with human beings Katz",
  },
  "interseks-cerrahileri-ve-david-reimer-1967": {
    pubmed: "9080940 OR (David Reimer Diamond Sigmundson)",
    whoIris: "intersex human rights medical interventions",
    internetArchive: "Malta Gender Identity Sex Characteristics Act 2015",
  },
  "yerli-ve-gocmen-kadinlarin-zorla-kisirlastirilmasi-1973": {
    pubmed: "forced sterilization Indian Health Service OR Madrigal Quilligan",
    nara: "GAO Investigation Indian Health Service sterilization 1976",
    internetArchive: "Peru anticoncepcion quirurgica Defensoria del Pueblo",
  },
  "cuzzam-damgalamasi-ve-turkan-saylan-1976": {
    pubmed: "3264376 OR (Turkan Saylan leprosy)",
    dergipark: { tr: "Türkan Saylan cüzzam Bakırköy miskinler", en: "Turkan Saylan leprosy Turkey stigma" },
    salt: "Bakırköy cüzzam Türkan Saylan",
  },
  "hiv-aids-act-up-ve-hasta-devrimi-1987": {
    pubmed: "ACT UP FDA AIDS clinical trials",
    whoIris: "Doha Declaration TRIPS public health medicines access",
    internetArchive: "ACT UP AIDS FDA",
  },
  "havasupai-kabilesi-genetik-onam-davasi-1990": {
    pubmed: "20538622 OR (Havasupai biobank genetic consent)",
    nara: "Havasupai Tribe Arizona Board of Regents genetic",
    internetArchive: "Havasupai genetic research",
  },
  "silikozis-ve-kot-taslama-iscileri-2005": {
    pubmed: "Akgun silicosis denim sandblasters European Respiratory Journal 2008",
    dergipark: { tr: "kot taşlama silikozis işçileri", en: "denim sandblasting silicosis Turkey" },
    mevzuatNo: {
      no: "6111",
      tertip: "5",
      labelTr: "6111 Sayılı Kanun (Silikozis Aylığı Düzenlemesi)",
      labelEn: "Law No. 6111 (Silicosis Disability Pension Provisions)",
    },
    tbmm: "kot kumlama silikozis",
  },
  "obstetrik-siddet-ve-anne-olumu-esitsizligi-2014": {
    pubmed: "Semmelweis childbed fever OR maternal mortality disparities WHO disrespectful childbirth",
    whoIris: "prevention elimination disrespect abuse facility-based childbirth",
    wellcome: "Ignaz Semmelweis childbed fever Vienna",
  },
  "ilac-dozlari-genetik-ve-klinik-formuller": {
    pubmed: "Zucker Prendergast sex differences pharmacokinetics OR eGFR spirometry race",
    whoIris: "sex gender representation clinical trials",
    internetArchive: "sex differences clinical trials pharmacology",
  },
  "bugunun-karanlik-odalari-veri-onyargisi": {
    pubmed: "Sjoding pulse oximetry racial bias NEJM OR Obermeyer healthcare algorithm Science",
    whoIris: "artificial intelligence ethics equity health",
    internetArchive: "Invisible Women data bias",
  },
  "faz-1-profesyonel-gonulluler-ve-etik-ihraci": {
    pubmed: "Fisher Adverse Events Phase I healthy volunteers OR TRUST code ethics dumping",
    whoIris: "Surveillance System Attacks on Health Care clinical trial ethics",
    internetArchive: "TRUST Global Code of Conduct equitable research partnerships",
  },
  "10-90-acigi-ve-asi-adaletsizligi": {
    pubmed: "Pedrique neglected diseases Lancet Global Health OR 10/90 gap vaccine equity",
    whoIris: "neglected tropical diseases R&D gap TRIPS vaccine equity",
    internetArchive: "Global Forum for Health Research",
  },
  "nadir-hastaliklar-yetim-ilac-paradoksu": {
    pubmed: "Farooq sickle cell cystic fibrosis funding JAMA Network Open OR Cleary NIH orphan drugs",
    whoIris: "orphan drugs rare diseases pricing transparency",
    internetArchive: "Orphan Drug Act 1983 rare disease access",
  },
  "osmanli-karantina-ve-tahaffuzhaneler-1838": {
    pubmed: "Ottoman quarantine plague cholera",
    dergipark: { tr: "Osmanlı karantina tahaffuzhane Klazomen", en: "Ottoman quarantine lazaretto Urla" },
    salt: "karantina tahaffuzhane Urla Kamaran",
  },
  "britanya-hindistani-veba-kamplari-1897": {
    pubmed: "Bombay plague 1897 Haffkine OR Epidemic Diseases Act 1897",
    wellcome: "Bombay plague 1897 hospital Haffkine",
    internetArchive: "Indian Plague Commission Report 1898",
  },
  "erken-cumhuriyet-sitma-ve-trahom-mucadelesi-1926": {
    pubmed: "malaria control Turkey history",
    dergipark: { tr: "sıtma mücadelesi trahom Refik Saydam 839", en: "malaria trachoma early Republican Turkey" },
    salt: "sıtma mücadelesi trahom Refik Saydam",
    tbmm: "Sıtma Mücadelesi",
  },
  "universite-reformu-tip-bilimi-1933": {
    pubmed: "30778883 OR 35724542 OR (Philipp Schwartz Istanbul 1933)",
    dergipark: { tr: "1933 üniversite reformu tıp fakültesi", en: "1933 university reform Istanbul medicine" },
    salt: "1933 üniversite reformu İstanbul Darülfünun",
    tbmm: "İstanbul Darülfünununun İlgasına",
  },
  "sovyet-cezalandirici-psikiyatrisi-1960": {
    pubmed: "19892821 OR (Soviet political abuse psychiatry sluggish schizophrenia)",
    wellcome: "Soviet psychiatry",
    internetArchive: "Soviet psychiatry political",
  },
  "asbest-mezotelyoma-ve-dilovasi-1978": {
    pubmed: "663877 OR 29068368 OR 32282287 OR (Dilovasi heavy metal)",
    dergipark: { tr: "asbest mezotelyoma erionit Dilovası", en: "Turkey asbestos erionite mesothelioma Dilovası" },
    tbmm: "Dilovası Araştırma Komisyonu",
  },
  "walter-reed-sari-humma-onam-sozlesmeleri-1900": {
    pubmed: "12053781 OR (Walter Reed Yellow Fever informed consent 1900)",
    wellcome: "Walter Reed yellow fever Cuba",
    internetArchive: "Yellow Fever Commission 1900 Walter Reed",
  },
  "heybeliada-sanatoryumu-ve-verem-damgasi-1924": {
    pubmed: "13023340 OR (Heybeliada Sanatorium tuberculosis)",
    dergipark: { tr: "Heybeliada Sanatoryumu verem Tevfik İsmail Gökçe", en: "Heybeliada Sanatorium tuberculosis Turkey" },
    salt: "Heybeliada Sanatoryumu",
  },
  "birlesik-krallik-kontamine-kan-skandali-1970": {
    pubmed: "Infected Blood Inquiry Treloar haemophilia",
    wellcome: "haemophilia factor VIII HIV UK",
    internetArchive: "Infected Blood Inquiry HC 569",
  },
  "alder-hey-organ-saklama-ve-insan-dokusu-yasasi-1988": {
    pubmed: "15467079 OR 12796433 OR (Alder Hey Human Tissue Act 2004)",
    wellcome: "Alder Hey Redfern Inquiry organ retention",
    internetArchive: "Royal Liverpool Children's Inquiry Redfern 2001",
  },
  "bekaret-muayeneleri-ve-tck-287-1994": {
    pubmed: "10442667 OR 11657236",
    dergipark: { tr: "bekaret muayenesi genital muayene TCK 287", en: "virginity examination forensic medicine Turkey" },
    mevzuatNo: {
      no: "5237",
      tertip: "5",
      labelTr: "5237 Sayılı TCK (m. 287)",
      labelEn: "Turkish Penal Code No. 5237 (Art. 287)",
    },
  },
};

export function getOpenArchiveLinks(
  vaka: Vaka,
  locale: Locale = "tr"
): OpenArchivePortal[] {
  const portals: OpenArchivePortal[] = [];
  const q = CASE_ARCHIVE_QUERIES[vaka.id] ?? {
    pubmed: `${vaka.baslik} ethics consent`,
  };
  const regional = isRegionalOttomanOrTurkey(vaka.kapsam);

  if (regional) {
    if (q.dergipark) {
      const term = q.dergipark[locale];
      portals.push({
        name: "DergiPark",
        url: `https://dergipark.org.tr/${locale}/search?q=${encodeURIComponent(term)}&section=articles`,
        queryLabel: { tr: term, en: term },
        note: {
          tr: "Türkçe ve İngilizce hakemli tıp tarihi ve biyoetik makalelerinde otomatik arama",
          en: "Pre-filtered search in Turkish & international medical history journals",
        },
      });
    }

    if (q.salt) {
      portals.push({
        name: "SALT Araştırma",
        url: `https://archives.saltresearch.org/simple-search?query=${encodeURIComponent(q.salt)}`,
        queryLabel: { tr: q.salt, en: q.salt },
        note: {
          tr: "Geç Osmanlı ve Cumhuriyet dönemi sağlık, hastane ve basın arşivlerinde sorgu",
          en: "Query late Ottoman & Republican medical, hospital, and press collections",
        },
      });
    }

    if (q.tbmm) {
      portals.push({
        name:
          locale === "tr"
            ? "TBMM Açık Erişim & Zabıtlar"
            : "TBMM Open Access & Proceedings",
        url: `https://acikerisim.tbmm.gov.tr/simple-search?query=${encodeURIComponent(q.tbmm)}`,
        queryLabel: { tr: q.tbmm, en: q.tbmm },
        note: {
          tr: "Meclis tutanakları, sağlık yasama raporları ve tarihî zabıtlarda doğrudan arama",
          en: "Direct repository query across Turkish Parliamentary transcripts & reports",
        },
      });
    }

    if (q.mevzuatNo) {
      portals.push({
        name:
          locale === "tr"
            ? "Mevzuat Bilgi Sistemi (Resmî Gazete)"
            : "Turkish Legislation System (Official Gazette)",
        url: `https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=${q.mevzuatNo.no}&MevzuatTur=1&MevzuatTertip=${q.mevzuatNo.tertip}`,
        queryLabel: { tr: q.mevzuatNo.labelTr, en: q.mevzuatNo.labelEn },
        note: {
          tr: "İlgili kanunun yürürlükteki Resmî Gazete metnine doğrudan bağlantı",
          en: "Direct Official Gazette link to the consolidated statutory text",
        },
      });
    }

    portals.push({
      name: "PubMed Central (PMC)",
      url: `https://pmc.ncbi.nlm.nih.gov/search/?term=${encodeURIComponent(q.pubmed)}`,
      queryLabel: { tr: q.pubmed, en: q.pubmed },
      note: {
        tr: "Uluslararası açık erişimli tıp tarihi ve halk sağlığı literatüründe otomatik sorgu",
        en: "Pre-filled search across open-access full-text medical history studies",
      },
    });
  } else {
    if (q.nuremberg) {
      portals.push({
        name: "Harvard Nuremberg Trials Project",
        url: `https://nuremberg.law.harvard.edu/search?q=${encodeURIComponent(q.nuremberg)}`,
        queryLabel: { tr: q.nuremberg, en: q.nuremberg },
        note: {
          tr: "Doktorlar Davası birincil tutanak ve delil belgelerinde dosya odaklı arama",
          en: "Case-specific query inside Nuremberg Medical Case trial transcripts & exhibits",
        },
      });
    }

    if (q.ushmm) {
      portals.push({
        name: "USHMM Collections",
        url: `https://collections.ushmm.org/search/?q=${encodeURIComponent(q.ushmm)}`,
        queryLabel: { tr: q.ushmm, en: q.ushmm },
        note: {
          tr: "Aktion T4 ve kamp deneylerine dair arşiv kayıtlarında otomatik sorgu",
          en: "Targeted archive query for Aktion T4 and camp experiment records",
        },
      });
    }

    if (q.nara) {
      portals.push({
        name: "U.S. National Archives (NARA)",
        url: `https://catalog.archives.gov/search?q=${encodeURIComponent(q.nara)}`,
        queryLabel: { tr: q.nara, en: q.nara },
        note: {
          tr: "ABD federal komisyon raporları, mahkeme kayıtları ve kamu sağlığı belgeleri",
          en: "Pre-filled federal commission, court docket, and agency catalog search",
        },
      });
    }

    if (q.whoIris) {
      portals.push({
        name: "WHO IRIS Document Repository",
        url: `https://iris.who.int/discover?query=${encodeURIComponent(q.whoIris)}`,
        queryLabel: { tr: q.whoIris, en: q.whoIris },
        note: {
          tr: "Dünya Sağlık Örgütü politika belgeleri ve bildirgelerinde otomatik arama",
          en: "Pre-filled search across official World Health Organization archives",
        },
      });
    }

    if (q.wellcome) {
      portals.push({
        name: "Wellcome Collection",
        url: `https://wellcomecollection.org/search/works?query=${encodeURIComponent(q.wellcome)}`,
        queryLabel: { tr: q.wellcome, en: q.wellcome },
        note: {
          tr: "Açık lisanslı tıp tarihi gravürleri, el yazmaları ve belgelerinde arama",
          en: "Targeted query across open-access historical medical works & manuscripts",
        },
      });
    }

    if (q.internetArchive && !q.nara && !q.ushmm) {
      portals.push({
        name: "Internet Archive",
        url: `https://archive.org/search?query=${encodeURIComponent(q.internetArchive)}`,
        queryLabel: { tr: q.internetArchive, en: q.internetArchive },
        note: {
          tr: "Tarihî raporlar, meclis tutanakları ve açık dijital kitaplarda arama",
          en: "Pre-filled search across historical reports and digitized sourcebooks",
        },
      });
    }

    portals.push({
      name: "PubMed (NIH / NLM)",
      url: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q.pubmed)}`,
      queryLabel: { tr: q.pubmed, en: q.pubmed },
      note: {
        tr: "Bu vaka dosyasıyla eşleşen hakemli makalelerde ve PMID kayıtlarında otomatik arama",
        en: "Pre-filled search for peer-reviewed literature & PMIDs linked to this dossier",
      },
    });

    portals.push({
      name: "PubMed Central (PMC)",
      url: `https://pmc.ncbi.nlm.nih.gov/search/?term=${encodeURIComponent(q.pubmed)}`,
      queryLabel: { tr: q.pubmed, en: q.pubmed },
      note: {
        tr: "Tam metin açık erişimli biyomedikal tarih ve etik makalelerinde sorgu",
        en: "Full-text open-access bioethics and clinical history article search",
      },
    });
  }

  return portals;
}

export function isSpecialTransparencyCase(vaka: Pick<Vaka, "kanit_seviyesi">): boolean {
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
    normalized.includes("yönlendirme") ||
    normalized.includes("pointer") ||
    normalized.includes("otobiyografi") ||
    normalized.includes("autobiography") ||
    normalized.includes("anma") ||
    normalized.includes("obituary") ||
    normalized.includes("görüş yazısı") ||
    normalized.includes("commentary")
  ) {
    return "other";
  }
  if (
    normalized.includes("birincil") ||
    normalized.includes("primary") ||
    normalized.includes("mevzuat") ||
    normalized.includes("legislation") ||
    normalized.includes("national law") ||
    normalized.includes("tutanak") ||
    normalized.includes("transcript") ||
    normalized.includes("mahkeme") ||
    normalized.includes("court") ||
    normalized.includes("komisyon") ||
    normalized.includes("commission") ||
    normalized.includes("kurum") ||
    normalized.includes("agency") ||
    normalized.includes("institutional") ||
    normalized.includes("statute") ||
    normalized.includes("declaration") ||
    normalized.includes("bildirge") ||
    normalized.includes("etik kod") ||
    normalized.includes("ethics code") ||
    normalized.includes("araştırma etiği") ||
    normalized.includes("research ethics") ||
    normalized.includes("biyoetik raporu") ||
    normalized.includes("bioethics report") ||
    normalized.includes("klinik standart") ||
    normalized.includes("clinical standard")
  ) {
    return "primary";
  }
  if (
    normalized.includes("hakemli") ||
    normalized.includes("peer") ||
    normalized.includes("akademik") ||
    normalized.includes("academic") ||
    normalized.includes("dergi yorumu") ||
    normalized.includes("journal comment") ||
    normalized.includes("nature comment")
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
      return locale === "tr" ? "Birincil / Mevzuat / Kurum" : "Primary / Statutory / Official";
    case "academic":
      return locale === "tr" ? "Hakemli / Akademik" : "Peer-Reviewed / Academic";
    case "other":
      return locale === "tr" ? "Tanıklık / Gazetecilik / Belgesel" : "Memoir / Journalism / Documentary";
  }
}

export function extractPubMedUrl(referans: string): string | null {
  const match = referans.match(/PMID:\s*(\d+)/i);
  return match ? `https://pubmed.ncbi.nlm.nih.gov/${match[1]}/` : null;
}

export function resolveCitationLink(
  src: { referans: string; url?: string; url_etiketi?: string },
  locale: Locale
): { url: string; label: string } | null {
  if (src.url && /^https?:\/\//i.test(src.url)) {
    return {
      url: src.url,
      label:
        src.url_etiketi?.trim() ||
        (src.url.includes("pubmed.ncbi.nlm.nih.gov")
          ? "PubMed"
          : src.url.includes("doi.org")
            ? "DOI"
            : locale === "tr"
              ? "Kaynak Linki"
              : "Source Record"),
    };
  }
  const pm = extractPubMedUrl(src.referans);
  if (pm) {
    return { url: pm, label: "PubMed" };
  }
  return null;
}

export function isEditorialPlateSource(source: string): boolean {
  return (
    source.includes("Editoryal Gravür") ||
    source.includes("Editoryal İllüstrasyon") ||
    source.includes("Müze Gravürü") ||
    source.includes("Editorial Plate") ||
    source.includes("Editorial Illustration") ||
    source.includes("Ed. Plate")
  );
}

export function formatMediaLicense(license: string, locale: Locale): string {
  if (locale === "tr") {
    return license
      .replace(/^Public Domain\s*\/\s*No Restrictions$/i, "Kamu Malı / Kısıtlama Yok")
      .replace(/\bPublic Domain\b/g, "Kamu Malı");
  }
  return license
    .replace(/^Kamu Malı\s*\/\s*Kısıtlama Yok$/i, "Public Domain / No Restrictions")
    .replace(/\bKamu Malı\b/g, "Public Domain");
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

export function getVerificationMethodLabel(
  method: VerificationMethod,
  locale: Locale
): string {
  switch (method) {
    case "pubmed_doi":
      return locale === "tr" ? "PubMed / DOI Doğrulaması" : "PubMed / DOI Verification";
    case "primary_archive":
      return locale === "tr"
        ? "Resmî Arşiv / Mevzuat / Kurum Kaydı"
        : "Official Archive / Statute / Agency Record";
    case "digital_library":
      return locale === "tr"
        ? "Dijital Kütüphane / Tarihî Tarama"
        : "Digital Library / Historical Scan";
    case "institutional":
      return locale === "tr"
        ? "Doğrudan Kurum / Yayınevi Kaydı"
        : "Direct Institutional / Publisher Record";
    case "search_pointer":
      return locale === "tr"
        ? "Katalog Arama Yönlendirmesi"
        : "Catalog Search Pointer";
    case "bibliographic_ref":
      return locale === "tr"
        ? "Basılı / Arşiv Künye Kaydı"
        : "Print / Archival Bibliographic Record";
  }
}

export function getAggregatedBibliography(locale: Locale): AggregatedCitation[] {
  const vakalar = getVakalar(locale);
  const milestones = getEtikCizelge(locale);
  const verificationMap = citationVerification as Record<string, CitationVerification>;
  const items: AggregatedCitation[] = [];

  for (const vaka of vakalar) {
    vaka.kaynaklar.forEach((k, idx) => {
      const id = `case-${vaka.id}-${idx}`;
      items.push({
        id,
        tur: k.tur,
        referans: k.referans,
        kanit_notu: k.kanit_notu,
        url: k.url,
        url_etiketi: k.url_etiketi,
        sourceKind: "case",
        linkedId: vaka.id,
        linkedTitle: vaka.baslik,
        linkedCaseIds: [vaka.id],
        period: vaka.donem,
        verification: verificationMap[id],
      });
    });
  }

  for (const doc of milestones) {
    const id = `milestone-${doc.id}`;
    items.push({
      id,
      tur: doc.kategori,
      referans: doc.referans,
      url: doc.url,
      url_etiketi: doc.url_etiketi,
      sourceKind: "milestone",
      linkedId: doc.id,
      linkedTitle: doc.belge_adi,
      linkedCaseIds: doc.bagli_vaka_idler,
      period: doc.donem_etiketi,
      verification: verificationMap[id],
    });
  }

  return items;
}
