// Tıbbın Hafızası / Memory of Medicine (hafiza.saglikhakki.net)
// Bilingual (TR / EN) Single Source of Truth TypeScript Schema

export type Locale = "tr" | "en";

export type VerificationMethod =
  | "pubmed_doi"
  | "primary_archive"
  | "digital_library"
  | "institutional"
  | "search_pointer"
  | "bibliographic_ref";

export interface CitationVerification {
  verified_by: string;
  verified_at: string;
  method: VerificationMethod;
}

export interface Kaynak {
  tur: string;
  referans: string;
  kanit_notu?: string;
  url?: string;
  url_etiketi?: string;
}

export interface BirincilBelgeKaydi {
  id: string;
  baslik: string;
  tarih: string;
  arsiv_kunyesi: string;
  belge_turu: string;
  ozgun_hukum_veya_ozet: string;
  destekledigi_iddia: string;
  acik_erisim_url: string;
  acik_erisim_etiketi: string;
  bagli_vaka_id: string;
  review_note?: string;
  faksimile?: {
    src: string;
    alt: string;
    sayfa_etiketi: string;
    kaynak: string;
    lisans: string;
    buton_etiketi?: string;
    /** "editoryal_kart": typographic document card used when the original cannot be reproduced; not a facsimile. */
    tur?: "editoryal_kart";
  };
}

export interface Vaka {
  id: string;
  review_note?: string;
  baslik: string;
  donem: string;
  yil_siralama: number;
  cografya: string;
  kapsam: string; // "Küresel" | "Osmanlı / Türkiye" (TR) or "Global" | "Ottoman / Turkey" (EN)
  eksenler: string[];
  ozet: string;
  iktidar_faili_ve_mekanizma: string;
  silinen_isimler: string[];
  arastirma_notu_adsizlik?: string;
  direnis_ve_karsi_bellek: string;
  bugunku_izi: string;
  kanit_seviyesi: string;
  kanit_alt_notu?: string;
  belirsizlik_ve_sinir: string;
  duzeltmeler?: {
    tarih: string;
    ozet: string;
  }[];
  inclusion?: {
    k1: boolean;
    k2: boolean;
    k3: boolean;
    k4: boolean;
    k5: boolean;
  };
  sensitivity?: "low" | "medium" | "high";
  boardApproval?: string | null;
  pairMechanism?: string | null;
  kaynaklar: Kaynak[];
}

export interface NesneKarti {
  id: string;
  nesne_adi: string;
  donem: string;
  cografya: string;
  gorunen_yuz: string;
  gizli_fatura: string;
  bagli_vaka_id: string;
}

export interface IsmiGeriVerilenKayit {
  id: string;
  isim: string;
  rol_etiketi: string;
  donem: string;
  cografya: string;
  resmi_tarihin_golgesi: string;
  geri_kazanilan_hafiza: string;
  bagli_vaka_id: string;
}

export interface ArsivselSessizlikKarti {
  id: string;
  cerceve_etiketi: string;
  donem_ve_yer: string;
  baslik: string;
  adini_neden_bilmiyoruz: string;
  kayit_turu: string;
  bagli_vaka_id: string;
}

export interface GolgeArsivVerisi {
  ismi_geri_verilenler: IsmiGeriVerilenKayit[];
  arsivsel_sessizlik: ArsivselSessizlikKarti[];
}

export interface EtikBelge {
  id: string;
  yil: number;
  donem_etiketi: string;
  belge_adi: string;
  kurum_veya_kaynak: string;
  kategori: string;
  tetikleyen_tarihsel_baglam: string;
  temel_kazanim: string;
  sinirlilik_ve_guncel_gerilim: string;
  bagli_vaka_idler: string[];
  referans: string;
  url?: string;
  url_etiketi?: string;
  /** Matching record in the primary document selection (Metodoloji), when one exists. */
  birincil_belge_id?: string;
}

export interface KavramsalKopruMaddesi {
  baslik: string;
  aciklama: string;
  tarihsel_ornek: string;
  guncel_cozum_ilkesi: string;
  bagli_vaka_idler?: string[];
}

export interface PaydasSorumlulugu {
  paydas: string;
  temel_sorumluluk: string;
  somut_iyi_ornek: string;
}

export interface OnamSorusu {
  sira: number;
  soru: string;
  neden_onemli: string;
  bagli_vaka_idler?: string[];
}

export interface GelecekRehberVerisi {
  manifesto_ozet: string;
  dislanma_vs_somuru_koprusu: KavramsalKopruMaddesi[];
  cok_paydasli_gundem: PaydasSorumlulugu[];
  gencler_icin_onam_rehberi: OnamSorusu[];
}

export interface GlossaryTerm {
  terim: string;
  donem_veya_baglam: string;
  aciklama: string;
  bagli_vaka_id: string;
}

export interface RevisionLogEntry {
  tarih: string;
  surum: string;
  baslik: string;
  aciklama: string;
  bagli_vaka_id?: string;
}

export interface SunumMadde {
  baslik: string;
  aciklama: string;
}

export interface SunumSlayti {
  sira: number;
  bolum_etiketi: string;
  baslik: string;
  alt_baslik: string;
  tema: "acik" | "koyu";
  vurgulu_metrikler?: string[];
  maddeler: SunumMadde[];
  alt_not: string;
  gorsel?: {
    src: string;
    alt: string;
  };
  bagli_vaka_idler: string[];
}

export interface AtolyeModulu {
  kod: "A" | "B" | "C" | "D";
  baslik: string;
  vaka_idler: string[];
  sorular: string;
}

export interface SunumVerisi {
  baslik: string;
  alt_baslik: string;
  pdf_url: string;
  slaytlar: SunumSlayti[];
  atolye_modulleri?: AtolyeModulu[];
}
