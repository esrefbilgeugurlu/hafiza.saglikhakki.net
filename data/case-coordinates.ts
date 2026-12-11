export interface CaseCoordinate {
  lat: number;
  lng: number;
  site: {
    tr: string;
    en: string;
  };
  regionHighlight?: boolean;
}

export interface RegionalHeritageSite {
  id: string;
  lat: number;
  lng: number;
  name: {
    tr: string;
    en: string;
  };
  category: {
    tr: string;
    en: string;
  };
  note: {
    tr: string;
    en: string;
  };
  linkedCaseId: string;
}

export const CASE_COORDINATES: Record<string, CaseCoordinate> = {
  "antik-cag-beden-hiyerarsisi": {
    lat: 32.5,
    lng: 44.4,
    site: {
      tr: "Babil & İskenderiye (Mezopotamya / Doğu Akdeniz)",
      en: "Babylon & Alexandria (Mesopotamia / Eastern Mediterranean)",
    },
  },
  "osmanli-cerrahi-riza-senetleri-1524": {
    lat: 40.18,
    lng: 29.06,
    site: {
      tr: "Bursa Şer'iyye Sicili & Anadolu Mahkemeleri",
      en: "Bursa Sharia Court & Anatolian Kadı Registers",
    },
    regionHighlight: true,
  },
  "ingiltere-anatomi-yasasi-1832": {
    lat: 51.51,
    lng: -0.13,
    site: {
      tr: "Londra Parlamento & Düşkünler Evleri (İngiltere)",
      en: "London Workhouses & Parliament (United Kingdom)",
    },
  },
  "osmanli-ebelik-ve-frengi-denetimi": {
    lat: 41.38,
    lng: 33.78,
    site: {
      tr: "Kastamonu & İstanbul (Osmanlı Vilayetleri)",
      en: "Kastamonu & Istanbul (Ottoman Provinces)",
    },
    regionHighlight: true,
  },
  "anarcha-betsey-lucy-1845": {
    lat: 32.37,
    lng: -86.3,
    site: {
      tr: "Montgomery, Alabama (ABD)",
      en: "Montgomery, Alabama (USA)",
    },
  },
  "itaatsizligin-tibbilesmesi-1851": {
    lat: 29.95,
    lng: -90.07,
    site: {
      tr: "New Orleans (ABD Güneyi) & Paris Salpêtrière",
      en: "New Orleans (U.S. South) & Paris Salpêtrière",
    },
  },
  "toptasi-bimarhanesi-1873": {
    lat: 41.02,
    lng: 29.03,
    site: {
      tr: "Toptaşı Bimarhanesi · Üsküdar, İstanbul",
      en: "Toptaşı Asylum · Üsküdar, Istanbul",
    },
    regionHighlight: true,
  },
  "osmanli-cumhuriyet-asi-hafizasi-telkihhane-1892": {
    lat: 41.18,
    lng: 28.88,
    site: {
      tr: "Telkihhâne-i Şâhâne · İstanbul / Edirne / Ankara",
      en: "Telkihhâne-i Şâhâne · Istanbul / Edirne / Ankara",
    },
    regionHighlight: true,
  },
  "somurge-afrikasi-uyku-hastaligi-ve-lomidine-1906": {
    lat: 3.85,
    lng: 11.5,
    site: {
      tr: "Kamerun (Gribi) & Sese Adaları (Orta/Doğu Afrika)",
      en: "Cameroon (Gribi) & Ssese Islands (Central/East Africa)",
    },
  },
  "osmanli-savas-esirleri-seydibesir-1914": {
    lat: 31.26,
    lng: 30.0,
    site: {
      tr: "Seydibeşir / Sidi Bişr (İskenderiye) & Krasnoyarsk",
      en: "Sidi Bishr (Alexandria) & Krasnoyarsk",
    },
    regionHighlight: true,
  },
  "erzurum-tifus-etigi-tartismasi-1915": {
    lat: 39.9,
    lng: 41.27,
    site: {
      tr: "Erzurum & Erzincan Doğu Cephesi Hastaneleri",
      en: "Erzurum & Erzincan Eastern Front Hospitals",
    },
    regionHighlight: true,
  },
  "dr-safiye-ali-direnis-1923": {
    lat: 40.82,
    lng: 29.35,
    site: {
      tr: "İstanbul Süt Damlası & Adapazarı / İzmit",
      en: "Istanbul Süt Damlası Clinic & Adapazarı / İzmit",
    },
    regionHighlight: true,
  },
  "kuresel-ojeni-ve-aktion-t4-1927": {
    lat: 52.52,
    lng: 13.4,
    site: {
      tr: "Berlin (Tiergartenstraße 4) & Virginia (Buck v. Bell)",
      en: "Berlin (Tiergartenstraße 4) & Virginia (Buck v. Bell)",
    },
  },
  "erken-cumhuriyet-ojeni-tartismasi-1930": {
    lat: 39.93,
    lng: 32.85,
    site: {
      tr: "Ankara (Hıfzıssıhha) & İstanbul Tıp Kongreleri",
      en: "Ankara (Public Hygiene) & Istanbul Medical Congresses",
    },
    regionHighlight: true,
  },
  "lubeck-bcg-ve-elixir-sulfanilamide-1930": {
    lat: 53.87,
    lng: 10.69,
    site: {
      tr: "Lübeck (Almanya) & 1937 ABD İlaç Faciası",
      en: "Lübeck (Germany) & 1937 U.S. Elixir Crisis",
    },
  },
  "tuskegee-frengi-deneyi-1932": {
    lat: 32.42,
    lng: -85.69,
    site: {
      tr: "Macon County / Tuskegee, Alabama (ABD)",
      en: "Macon County / Tuskegee, Alabama (USA)",
    },
  },
  "lobotomi-ve-vipeholm-engellilik-1935": {
    lat: 55.7,
    lng: 13.21,
    site: {
      tr: "Vipeholm Hastanesi (Lund, İsveç) & Lizbon / ABD",
      en: "Vipeholm Hospital (Lund, Sweden) & Lisbon / USA",
    },
  },
  "ravensbruck-ve-birim-731": {
    lat: 53.19,
    lng: 13.16,
    site: {
      tr: "Ravensbrück (Almanya) & Pingfang / Harbin (Mançurya)",
      en: "Ravensbrück (Germany) & Pingfang / Harbin (Manchuria)",
    },
  },
  "kanada-yerli-yatili-okul-beslenme-deneyleri-1942": {
    lat: 55.8,
    lng: -98.8,
    site: {
      tr: "Kuzey Manitoba & Kanada Yerli Yatılı Okulları",
      en: "Northern Manitoba & Canadian Residential Schools",
    },
  },
  "insan-radyasyon-deneyleri-achre-1945": {
    lat: 36.16,
    lng: -86.78,
    site: {
      tr: "Vanderbilt / Oak Ridge (Tennessee) & Fernald (MA)",
      en: "Vanderbilt / Oak Ridge (Tennessee) & Fernald (MA)",
    },
  },
  "guatemala-frengi-deneyleri-1946": {
    lat: 14.63,
    lng: -90.51,
    site: {
      tr: "Guatemala City (Guatemala Cumhuriyeti)",
      en: "Guatemala City (Republic of Guatemala)",
    },
  },
  "henrietta-lacks-ve-porto-riko-hapi": {
    lat: 39.29,
    lng: -76.59,
    site: {
      tr: "Baltimore, Maryland (ABD) & Río Piedras (Porto Riko)",
      en: "Baltimore, Maryland (USA) & Río Piedras (Puerto Rico)",
    },
  },
  "holmesburg-hapishanesi-deneyleri-1951": {
    lat: 40.04,
    lng: -75.02,
    site: {
      tr: "Holmesburg Hapishanesi · Philadelphia (ABD)",
      en: "Holmesburg Prison · Philadelphia, PA (USA)",
    },
  },
  "des-ve-dalkon-shield-kadin-sagligi-1953": {
    lat: 41.88,
    lng: -87.63,
    site: {
      tr: "Chicago / Boston / Washington D.C. (ABD Düzenleme Merkezi)",
      en: "Chicago / Boston / Washington, D.C. (U.S. Clinical & FDA Hub)",
    },
  },
  "willowbrook-ve-beecher-ifsasi-1956": {
    lat: 40.6,
    lng: -74.15,
    site: {
      tr: "Willowbrook · Staten Island, New York & Boston (ABD)",
      en: "Willowbrook · Staten Island, NY & Boston (USA)",
    },
  },
  "talidomid-ve-frances-kelsey-1957": {
    lat: 38.9,
    lng: -77.04,
    site: {
      tr: "Washington D.C. (FDA) & Avrupa / Küresel İlaç Pazarı",
      en: "Washington, D.C. (FDA) & Europe / Global Markets",
    },
  },
  "nusret-fisek-sagligin-sosyallestirilmesi-1961": {
    lat: 38.75,
    lng: 41.49,
    site: {
      tr: "Muş Pilot Bölgesi & Ankara (Sosyalleştirilmiş Sağlık Ocakları)",
      en: "Muş Pilot Province & Ankara (Socialized Primary Care)",
    },
    regionHighlight: true,
  },
  "jewish-chronic-disease-hospital-kanser-deneyi-1963": {
    lat: 40.66,
    lng: -73.94,
    site: {
      tr: "Brooklyn, New York (ABD)",
      en: "Brooklyn, New York (USA)",
    },
  },
  "interseks-cerrahileri-ve-david-reimer-1967": {
    lat: 49.9,
    lng: -97.14,
    site: {
      tr: "Winnipeg (Kanada) / Baltimore & Malta (2015 Yasası)",
      en: "Winnipeg (Canada) / Baltimore & Malta (2015 Act)",
    },
  },
  "yerli-ve-gocmen-kadinlarin-zorla-kisirlastirilmasi-1973": {
    lat: -12.05,
    lng: -77.04,
    site: {
      tr: "Peru And Bölgesi & ABD (Los Angeles / Yerli Bölgeleri)",
      en: "Andean Peru & U.S. (Los Angeles / IHS Regions)",
    },
  },
  "cuzzam-damgalamasi-ve-turkan-saylan-1976": {
    lat: 40.98,
    lng: 28.86,
    site: {
      tr: "Bakırköy Cüzzam Merkezi (İstanbul) & Anadolu Saha Taramaları",
      en: "Bakırköy Leprosy Center (Istanbul) & Anatolian Field Surveys",
    },
    regionHighlight: true,
  },
  "hiv-aids-act-up-ve-hasta-devrimi-1987": {
    lat: 40.73,
    lng: -74.0,
    site: {
      tr: "New York (ACT UP / FDA Eylemi) & Güney Afrika (TAC)",
      en: "New York (ACT UP / FDA Protest) & South Africa (TAC)",
    },
  },
  "havasupai-kabilesi-genetik-onam-davasi-1990": {
    lat: 36.24,
    lng: -112.69,
    site: {
      tr: "Supai Köyü & Tempe (Arizona), ABD",
      en: "Supai Village & Tempe (Arizona), USA",
    },
  },
  "silikozis-ve-kot-taslama-iscileri-2005": {
    lat: 39.25,
    lng: 40.5,
    site: {
      tr: "Bingöl (Karlıova), Erzurum & İstanbul Merdivenaltı Atölyeler",
      en: "Bingöl (Karlıova), Erzurum & Istanbul Informal Workshops",
    },
    regionHighlight: true,
  },
  "obstetrik-siddet-ve-anne-olumu-esitsizligi-2014": {
    lat: 48.21,
    lng: 16.37,
    site: {
      tr: "Viyana Tarihsel Kökeni · Küresel DSÖ & Doğum Klinikleri",
      en: "Historical Vienna Roots · Global WHO & Maternity Wards",
    },
  },
  "ilac-dozlari-genetik-ve-klinik-formuller": {
    lat: 46.2,
    lng: 6.14,
    site: {
      tr: "Cenevre / Küresel Klinik Standartlar & Farmakoloji",
      en: "Geneva / Global Pharmacokinetics & Diagnostic Consensus",
    },
  },
  "bugunun-karanlik-odalari-veri-onyargisi": {
    lat: 42.28,
    lng: -83.74,
    site: {
      tr: "Ann Arbor / Küresel Yapay Zekâ & Nabız Oksimetresi Denetimi",
      en: "Ann Arbor / Global Clinical AI & Oximetry Audits",
    },
  },
  "faz-1-profesyonel-gonulluler-ve-etik-ihraci": {
    lat: 12.0,
    lng: 8.52,
    site: {
      tr: "Kano (Nijerya) · Doğu Avrupa & Küresel Faz I Klinikleri",
      en: "Kano (Nigeria) · Eastern Europe & Global Trial Corridors",
    },
  },
  "10-90-acigi-ve-asi-adaletsizligi": {
    lat: -26.2,
    lng: 28.04,
    site: {
      tr: "Küresel Kuzey–Güney Ekseni & DTÖ TRIPS Müzakereleri",
      en: "Global North–South Axis & WTO TRIPS Vaccine Equity",
    },
  },
  "nadir-hastaliklar-yetim-ilac-paradoksu": {
    lat: 50.85,
    lng: 4.35,
    site: {
      tr: "Brüksel (AB 141/2000), ABD & Türkiye Nadir Hastalık Erişimi",
      en: "Brussels (EC 141/2000), U.S. & Turkey Rare Disease Access",
    },
  },
};

export const REGIONAL_HEALTH_LANDMARKS: RegionalHeritageSite[] = [
  {
    id: "landmark-bursa",
    lat: 40.18,
    lng: 29.06,
    name: {
      tr: "Bursa Şer'iyye Mahkemesi & Yıldırım Darüşşifası",
      en: "Bursa Sharia Court & Yıldırım Darüşşifa",
    },
    category: {
      tr: "Darüşşifa & Hukuki Rıza",
      en: "Darüşşifa & Legal Consent",
    },
    note: {
      tr: "1524 tarihli en eski Osmanlı cerrahi rıza senedinin (A-40/221a) tescil edildiği merkez.",
      en: "Site where the 1524 Ottoman written surgical consent deed (A-40/221a) was notarized.",
    },
    linkedCaseId: "osmanli-cerrahi-riza-senetleri-1524",
  },
  {
    id: "landmark-urla-tahaffuzhane",
    lat: 38.36,
    lng: 26.79,
    name: {
      tr: "Urla (Klazomen) Tahaffuzhanesi Mirası",
      en: "Urla (Klazomenai) Quarantine Station",
    },
    category: {
      tr: "Karantina & Tahaffuzhane",
      en: "Quarantine & Lazaretto Heritage",
    },
    note: {
      tr: "Osmanlı Meclis-i Tahaffuz dönemi uluslararası karantina, kolera dezenfeksiyonu ve liman sağlığı mirası.",
      en: "Historic Ottoman quarantine complex anchoring maritime epidemic control and vaccine statutes.",
    },
    linkedCaseId: "osmanli-cumhuriyet-asi-hafizasi-telkihhane-1892",
  },
  {
    id: "landmark-haydarpasa",
    lat: 40.99,
    lng: 29.03,
    name: {
      tr: "Mekteb-i Tıbbiye-i Şâhâne & Darülfünun Tıp",
      en: "Imperial School of Medicine (Haydarpaşa)",
    },
    category: {
      tr: "Tıp Fakültesi & Kurumsal Mücadele",
      en: "Medical Faculty Heritage",
    },
    note: {
      tr: "1922'de ilk kız öğrencileri kabul eden modern tıp eğitimi ve tıbbi etik tartışmalarının merkezi.",
      en: "Historic medical faculty that voted to admit women students in September 1922.",
    },
    linkedCaseId: "dr-safiye-ali-direnis-1923",
  },
  {
    id: "landmark-bakirkoy-heybeliada",
    lat: 40.98,
    lng: 28.86,
    name: {
      tr: "Bakırköy Ruh & Sinir / Cüzzam Merkezi & Heybeliada Geleneği",
      en: "Bakırköy Psychiatric & Leprosy Center",
    },
    category: {
      tr: "Sanatoryum & Toplum Temelli Tedavi",
      en: "Asylum & Anti-Stigma Care",
    },
    note: {
      tr: "Toptaşı'ndan nakledilen psikiyatri mirası ile Türkan Saylan'ın tecrit kırıcı Cüzzam Merkezi'ne ev sahipliği yaptı.",
      en: "Housed psychiatric reform after Toptaşı alongside Türkan Saylan's community-based leprosy unit.",
    },
    linkedCaseId: "cuzzam-damgalamasi-ve-turkan-saylan-1976",
  },
  {
    id: "landmark-ankara-hifzissihha",
    lat: 39.93,
    lng: 32.85,
    name: {
      tr: "Ankara Refik Saydam Merkez Hıfzıssıhha Enstitüsü",
      en: "Refik Saydam Central Hygiene Institute (Ankara)",
    },
    category: {
      tr: "Aşı & Halk Sağlığı Kurumu",
      en: "Vaccine & Public Health Institute",
    },
    note: {
      tr: "1928 tarihli 1267 Sayılı Kanunla kurulan ulusal serum/aşı üretim ve halk sağlığı üssü.",
      en: "National vaccine production and public-health laboratory established by Law No. 1267 (1928).",
    },
    linkedCaseId: "osmanli-cumhuriyet-asi-hafizasi-telkihhane-1892",
  },
  {
    id: "landmark-mus",
    lat: 38.75,
    lng: 41.49,
    name: {
      tr: "Muş Sağlık Hizmetleri Sosyalleştirme Pilotu (1963)",
      en: "Muş Primary Care Socialization Pilot (1963)",
    },
    category: {
      tr: "Birinci Basamak Kamusallığı",
      en: "Socialized Primary Care",
    },
    note: {
      tr: "224 Sayılı Kanun'un kırsal sağlık ocağı sisteminin ilk uygulamaya alındığı pilot il.",
      en: "First province implementing Turkey's Law No. 224 rural health-clinic socialization model.",
    },
    linkedCaseId: "nusret-fisek-sagligin-sosyallestirilmesi-1961",
  },
];
