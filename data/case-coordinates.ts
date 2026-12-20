export interface CoordinatePin {
  lat: number;
  lng: number;
  site: {
    tr: string;
    en: string;
  };
}

export interface CaseCoordinate extends CoordinatePin {
  regionHighlight?: boolean;
  secondary?: CoordinatePin[];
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
      tr: "Babil & Mezopotamya (Hammurabi Kanunları)",
      en: "Babylon & Mesopotamia (Code of Hammurabi)",
    },
    secondary: [
      {
        lat: 31.2,
        lng: 29.92,
        site: {
          tr: "İskenderiye Okulu, Mısır (Herophilos / Erasistratos)",
          en: "Alexandria, Egypt (Herophilus / Erasistratus)",
        },
      },
    ],
  },
  "osmanli-cerrahi-riza-senetleri-1524": {
    lat: 40.18,
    lng: 29.06,
    site: {
      tr: "Bursa Şer'iyye Sicili & Anadolu Mahkemeleri",
      en: "Bursa Sharia Court & Anatolian Kadı Registers",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 37.87,
        lng: 32.49,
        site: {
          tr: "Konya & Üsküdar Şer'iyye Rıza Senetleri",
          en: "Konya & Üsküdar Sharia Consent Registers",
        },
      },
    ],
  },
  "ingiltere-anatomi-yasasi-1832": {
    lat: 51.51,
    lng: -0.13,
    site: {
      tr: "Londra Parlamento & Düşkünler Evleri (İngiltere)",
      en: "London Workhouses & Parliament (United Kingdom)",
    },
  },
  "olumden-sonra-irkcilik-ve-anatomi-1852": {
    lat: 37.54,
    lng: -77.43,
    site: {
      tr: "Virginia Tıp Koleji, Doğu Marshall Caddesi (Richmond, ABD)",
      en: "Medical College of Virginia, East Marshall Street (Richmond, USA)",
    },
  },
  "gillick-karari-ergen-onami-1985": {
    lat: 51.4995,
    lng: -0.1248,
    site: {
      tr: "Westminster / Londra, Birleşik Krallık (Lordlar Kamarası)",
      en: "Westminster / London, United Kingdom (House of Lords)",
    },
  },
  "jacoba-felicie-ve-ebe-cadi-efsanesi-1322": {
    lat: 48.8566,
    lng: 2.3522,
    site: {
      tr: "Paris Üniversitesi Tıp Fakültesi, Fransa",
      en: "University of Paris Faculty of Medicine, France",
    },
  },
  "cicek-asisinin-bedenleri-1721": {
    lat: 51.5155,
    lng: -0.1018,
    site: {
      tr: "Newgate Cezaevi, Londra, Birleşik Krallık",
      en: "Newgate Prison, London, United Kingdom",
    },
    secondary: [
      {
        lat: 42.3601,
        lng: -71.0589,
        site: {
          tr: "Boston, Massachusetts (Onesimus & Boylston, 1721)",
          en: "Boston, Massachusetts (Onesimus & Boylston, 1721)",
        },
      },
      {
        lat: 51.6908,
        lng: -2.4567,
        site: {
          tr: "Berkeley, Gloucestershire (Jenner & James Phipps, 1796)",
          en: "Berkeley, Gloucestershire (Jenner & James Phipps, 1796)",
        },
      },
    ],
  },
  "gluck-forssmann-yenilik-ve-hiyerarsi-1890": {
    lat: 52.525,
    lng: 13.377,
    site: {
      tr: "Berlin, Almanya (Gluck, 1890)",
      en: "Berlin, Germany (Gluck, 1890)",
    },
    secondary: [
      {
        lat: 52.8322,
        lng: 13.8229,
        site: {
          tr: "Eberswalde, Almanya (Forssmann, 1929)",
          en: "Eberswalde, Germany (Forssmann, 1929)",
        },
      },
    ],
  },
  "goldberger-pelagra-ve-mahkum-bedenleri-1915": {
    lat: 32.2732,
    lng: -90.0884,
    site: {
      tr: "Rankin Cezaevi Çiftliği, Mississippi, ABD",
      en: "Rankin Prison Farm, Mississippi, USA",
    },
  },
  "alice-stewart-gebelikte-rontgen-1956": {
    lat: 51.752,
    lng: -1.2577,
    site: {
      tr: "Oxford, Birleşik Krallık",
      en: "Oxford, United Kingdom",
    },
  },
  "minamata-ve-kursun-susturulan-bulgu-1956": {
    lat: 32.2122,
    lng: 130.4058,
    site: {
      tr: "Minamata Körfezi, Kumamoto, Japonya",
      en: "Minamata Bay, Kumamoto, Japan",
    },
    secondary: [
      {
        lat: 42.3601,
        lng: -71.0589,
        site: {
          tr: "Boston, ABD (Needleman 1979)",
          en: "Boston, USA (Needleman 1979)",
        },
      },
    ],
  },
  "steve-biko-ve-biko-doktorlari-1977": {
    lat: -33.9608,
    lng: 25.6022,
    site: {
      tr: "Port Elizabeth, Güney Afrika",
      en: "Port Elizabeth, South Africa",
    },
    secondary: [
      {
        lat: -25.7479,
        lng: 28.2293,
        site: {
          tr: "Pretoria, Güney Afrika (1985 Yüksek Mahkeme)",
          en: "Pretoria, South Africa (1985 Supreme Court)",
        },
      },
    ],
  },
  "gizli-dogumhaneler-ve-abuelas-1977": {
    lat: -34.535,
    lng: -58.65,
    site: {
      tr: "Campo de Mayo & Buenos Aires, Arjantin",
      en: "Campo de Mayo & Buenos Aires, Argentina",
    },
  },
  "osmanli-karantina-ve-tahaffuzhaneler-1838": {
    lat: 38.36,
    lng: 26.79,
    site: {
      tr: "Urla (Klazomen) Tahaffuzhanesi, İzmir",
      en: "Urla (Klazomenai) Maritime Lazaretto, Izmir",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 28.24,
        lng: 33.62,
        site: {
          tr: "El-Tor & Kamaran Kızıldeniz Hac Karantina İstasyonları",
          en: "El-Tor & Kamaran Red Sea Pilgrimage Quarantine Stations",
        },
      },
      {
        lat: 42.02,
        lng: 35.15,
        site: {
          tr: "Sinop Karadeniz Tahaffuzhanesi",
          en: "Sinop Black Sea Quarantine Station",
        },
      },
    ],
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
      tr: "New Orleans (ABD Güneyi)",
      en: "New Orleans (U.S. South)",
    },
    secondary: [
      {
        lat: 48.84,
        lng: 2.36,
        site: {
          tr: "Paris Salpêtrière Hastanesi (Fransa)",
          en: "Salpêtrière Hospital, Paris (France)",
        },
      },
    ],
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
    lat: 41.03,
    lng: 28.98,
    site: {
      tr: "Telkihhâne-i Şâhâne · İstanbul",
      en: "Telkihhâne-i Şâhâne · Istanbul",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 39.93,
        lng: 32.85,
        site: {
          tr: "Ankara Refik Saydam Hıfzıssıhha Müessesesi (1928)",
          en: "Ankara Refik Saydam Hygiene Institute (1928)",
        },
      },
    ],
  },
  "britanya-hindistani-veba-kamplari-1897": {
    lat: 19.07,
    lng: 72.88,
    site: {
      tr: "Bombay (Mumbai) & Poona, Britanya Hindistanı",
      en: "Bombay (Mumbai) & Poona, British India",
    },
    secondary: [
      {
        lat: 31.1,
        lng: 75.15,
        site: {
          tr: "Mulkowal / Pencap (1902 Aşı Faciası)",
          en: "Mulkowal / Punjab (1902 Contamination Tragedy)",
        },
      },
    ],
  },
  "somurge-afrikasi-uyku-hastaligi-ve-lomidine-1906": {
    lat: 3.85,
    lng: 11.5,
    site: {
      tr: "Kamerun (Gribi 1954 Lomidine Kampanyası)",
      en: "Cameroon (Gribi 1954 Lomidine Campaign)",
    },
    secondary: [
      {
        lat: -0.32,
        lng: 32.29,
        site: {
          tr: "Victoria Gölü Sese Adaları (1906–1907 Atoxyl Seferi)",
          en: "Ssese Islands, Lake Victoria (1906–1907 Atoxyl Expedition)",
        },
      },
    ],
  },
  "osmanli-savas-esirleri-seydibesir-1914": {
    lat: 31.26,
    lng: 30.0,
    site: {
      tr: "Seydibeşir / Sidi Bişr, İskenderiye (Mısır)",
      en: "Sidi Bishr, Alexandria (Egypt)",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 56.01,
        lng: 92.85,
        site: {
          tr: "Krasnoyarsk Esir Kampı, Sibirya",
          en: "Krasnoyarsk POW Camp, Siberia",
        },
      },
    ],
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
    lat: 40.99,
    lng: 28.94,
    site: {
      tr: "İstanbul Süt Damlası & Darülfünun Tıp Fakültesi",
      en: "Istanbul Süt Damlası Clinic & Medical Faculty",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 40.77,
        lng: 30.4,
        site: {
          tr: "Adapazarı (Dr. Zaruhi Kavalcıyan)",
          en: "Adapazarı (Dr. Zaruhi Kavalcıyan)",
        },
      },
    ],
  },
  "erken-cumhuriyet-sitma-ve-trahom-mucadelesi-1926": {
    lat: 37.0,
    lng: 35.32,
    site: {
      tr: "Adana (Çukurova Sıtma Mücadelesi Enstitüsü)",
      en: "Adana (Çukurova Malaria Control Institute)",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 37.76,
        lng: 38.28,
        site: {
          tr: "Adıyaman & Malatya Trahom Dispanserleri",
          en: "Adıyaman & Malatya Trachoma Dispensaries",
        },
      },
    ],
  },
  "universite-reformu-tip-bilimi-1933": {
    lat: 41.01,
    lng: 28.96,
    site: {
      tr: "İstanbul Üniversitesi (1933 Reformu / Tıp Fakültesi)",
      en: "Istanbul University (1933 Reform / Medical Faculty)",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 39.93,
        lng: 32.85,
        site: {
          tr: "Ankara (Hıfzıssıhha Enstitüsü & Numune Hastanesi)",
          en: "Ankara (Hygiene Institute & Numune Hospital)",
        },
      },
    ],
  },
  "kuresel-ojeni-ve-aktion-t4-1927": {
    lat: 52.52,
    lng: 13.4,
    site: {
      tr: "Berlin (Tiergartenstraße 4, Aktion T4)",
      en: "Berlin (Tiergartenstraße 4, Aktion T4)",
    },
    secondary: [
      {
        lat: 37.54,
        lng: -77.44,
        site: {
          tr: "Virginia / ABD (Buck v. Bell, 1927)",
          en: "Virginia / USA (Buck v. Bell, 1927)",
        },
      },
    ],
  },
  "erken-cumhuriyet-ojeni-tartismasi-1930": {
    lat: 39.93,
    lng: 32.85,
    site: {
      tr: "Ankara (1593 Umumi Hıfzıssıhha) & İstanbul Kongreleri",
      en: "Ankara (Public Hygiene Law) & Istanbul Congresses",
    },
    regionHighlight: true,
  },
  "lubeck-bcg-ve-elixir-sulfanilamide-1930": {
    lat: 53.87,
    lng: 10.69,
    site: {
      tr: "Lübeck, Almanya (1930 BCG Faciası)",
      en: "Lübeck, Germany (1930 BCG Disaster)",
    },
    secondary: [
      {
        lat: 36.6,
        lng: -82.19,
        site: {
          tr: "Bristol, Tennessee / ABD (1937 Elixir Sulfanilamide)",
          en: "Bristol, Tennessee / USA (1937 Elixir Sulfanilamide)",
        },
      },
    ],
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
      tr: "Vipeholm Hastanesi (Lund, İsveç)",
      en: "Vipeholm Hospital (Lund, Sweden)",
    },
    secondary: [
      {
        lat: 38.9,
        lng: -77.04,
        site: {
          tr: "Washington D.C. & Lizbon (Prefrontal Lobotomi)",
          en: "Washington, D.C. & Lisbon (Prefrontal Lobotomy)",
        },
      },
    ],
  },
  "ravensbruck-ve-birim-731": {
    lat: 53.19,
    lng: 13.16,
    site: {
      tr: "Ravensbrück Kampı, Almanya",
      en: "Ravensbrück Camp, Germany",
    },
    secondary: [
      {
        lat: 45.61,
        lng: 126.63,
        site: {
          tr: "Pingfang / Harbin, Mançurya (Birim 731)",
          en: "Pingfang / Harbin, Manchuria (Unit 731)",
        },
      },
    ],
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
  "henrietta-lacks-hela-1951": {
    lat: 39.29,
    lng: -76.59,
    site: {
      tr: "Baltimore, Maryland, ABD (HeLa / Johns Hopkins)",
      en: "Baltimore, Maryland, USA (HeLa / Johns Hopkins)",
    },
  },
  "porto-riko-enovid-denemeleri-1956": {
    lat: 18.4,
    lng: -66.05,
    site: {
      tr: "Río Piedras, Porto Riko (1956 Enovid Deneyi)",
      en: "Río Piedras, Puerto Rico (1956 Enovid Trial)",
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
      tr: "Chicago (Dieckmann DES) & Boston / Washington D.C. (Dalkon Shield)",
      en: "Chicago (Dieckmann DES) & Boston / Washington, D.C. (Dalkon Shield)",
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
      tr: "Washington D.C. (FDA)",
      en: "Washington, D.C. (FDA)",
    },
    secondary: [
      {
        lat: 50.77,
        lng: 6.23,
        site: {
          tr: "Stolberg / Almanya & Avrupa Talidomid Krizi",
          en: "Stolberg / Germany & European Thalidomide Crisis",
        },
      },
    ],
  },
  "sovyet-cezalandirici-psikiyatrisi-1960": {
    lat: 55.74,
    lng: 37.6,
    site: {
      tr: "Moskova (Serbsky Enstitüsü), SSCB",
      en: "Moscow (Serbsky Institute), USSR",
    },
    secondary: [
      {
        lat: 50.45,
        lng: 30.52,
        site: {
          tr: "Kiev (Dr. Semyon Gluzman & Psikhushka İfşası)",
          en: "Kyiv (Dr. Semyon Gluzman & Counter-Diagnosis)",
        },
      },
    ],
  },
  "nusret-fisek-sagligin-sosyallestirilmesi-1961": {
    lat: 38.75,
    lng: 41.49,
    site: {
      tr: "Muş Pilot Bölgesi & Ankara (224 Sayılı Kanun)",
      en: "Muş Pilot Province & Ankara (Law No. 224)",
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
  "yeni-zelanda-talihsiz-deney-ve-cartwright-1966": {
    lat: -36.87,
    lng: 174.77,
    site: {
      tr: "Auckland, Yeni Zelanda (Ulusal Kadın Hastanesi)",
      en: "Auckland, New Zealand (National Women's Hospital)",
    },
  },
  "interseks-cerrahileri-ve-david-reimer-1967": {
    lat: 49.9,
    lng: -97.14,
    site: {
      tr: "Winnipeg (Kanada) & Baltimore (ABD)",
      en: "Winnipeg (Canada) & Baltimore (USA)",
    },
    secondary: [
      {
        lat: 35.9,
        lng: 14.51,
        site: {
          tr: "Valletta, Malta (2015 Çocuk Koruma Yasası)",
          en: "Valletta, Malta (2015 Bodily Integrity Act)",
        },
      },
    ],
  },
  "yerli-ve-gocmen-kadinlarin-zorla-kisirlastirilmasi-1973": {
    lat: -12.05,
    lng: -77.04,
    site: {
      tr: "And Bölgesi, Peru (1996–2000)",
      en: "Andean Peru (1996–2000)",
    },
    secondary: [
      {
        lat: 34.06,
        lng: -118.21,
        site: {
          tr: "Los Angeles (Madrigal v. Quilligan) & ABD IHS Bölgeleri",
          en: "Los Angeles (Madrigal v. Quilligan) & U.S. IHS Regions",
        },
      },
    ],
  },
  "cuzzam-damgalamasi-ve-turkan-saylan-1976": {
    lat: 40.98,
    lng: 28.86,
    site: {
      tr: "Bakırköy Cüzzam Merkezi (İstanbul) & Van / Anadolu",
      en: "Bakırköy Leprosy Center (Istanbul) & Van / Anatolia",
    },
    regionHighlight: true,
  },
  "asbest-mezotelyoma-ve-dilovasi-1978": {
    lat: 38.58,
    lng: 34.97,
    site: {
      tr: "Karain (Ürgüp) · Kapadokya Erionit/Mezotelyoma Sahası",
      en: "Karain (Ürgüp) · Cappadocia Erionite/Mesothelioma Field",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 40.79,
        lng: 29.53,
        site: {
          tr: "Dilovası (Kocaeli) Çevre Sağlığı Araştırma Sahası",
          en: "Dilovası (Kocaeli) Environmental Health Study Area",
        },
      },
      {
        lat: 39.77,
        lng: 30.52,
        site: {
          tr: "Eskişehir & Orta Anadolu 'Ak Toprak' Köyleri",
          en: "Eskişehir & Central Anatolian 'White Soil' Villages",
        },
      },
    ],
  },
  "walter-reed-sari-humma-onam-sozlesmeleri-1900": {
    lat: 23.09,
    lng: -82.43,
    site: {
      tr: "Havana & Marianao (Camp Lazear), Küba",
      en: "Havana & Marianao (Camp Lazear), Cuba",
    },
  },
  "heybeliada-sanatoryumu-ve-verem-damgasi-1924": {
    lat: 40.87,
    lng: 29.09,
    site: {
      tr: "Heybeliada Sanatoryumu, İstanbul",
      en: "Heybeliada Sanatorium, Istanbul",
    },
    regionHighlight: true,
  },
  "birlesik-krallik-kontamine-kan-skandali-1970": {
    lat: 51.15,
    lng: -0.98,
    site: {
      tr: "Alton, Hampshire (Treloar's), Birleşik Krallık",
      en: "Alton, Hampshire (Treloar's), United Kingdom",
    },
    secondary: [
      {
        lat: 51.5,
        lng: -0.13,
        site: {
          tr: "Londra (Infected Blood Inquiry, HC 569)",
          en: "London (Infected Blood Inquiry, HC 569)",
        },
      },
    ],
  },
  "alder-hey-organ-saklama-ve-insan-dokusu-yasasi-1988": {
    lat: 53.42,
    lng: -2.9,
    site: {
      tr: "Liverpool (Alder Hey / Redfern Soruşturması), İngiltere",
      en: "Liverpool (Alder Hey / Redfern Inquiry), England",
    },
    secondary: [
      {
        lat: 51.46,
        lng: -2.6,
        site: {
          tr: "Bristol Kraliyet Hastanesi Soruşturması",
          en: "Bristol Royal Infirmary Inquiry",
        },
      },
    ],
  },
  "bekaret-muayeneleri-ve-tck-287-1994": {
    lat: 39.93,
    lng: 32.85,
    site: {
      tr: "Türkiye (Adli Tıp & 5237 sayılı TCK m. 287 Çerçevesi)",
      en: "Türkiye (Forensic Medicine & Penal Code Art. 287)",
    },
    regionHighlight: true,
  },
  "hiv-aids-act-up-ve-hasta-devrimi-1987": {
    lat: 40.73,
    lng: -74.0,
    site: {
      tr: "New York (ACT UP / FDA Eylemi)",
      en: "New York (ACT UP / FDA Protest)",
    },
    secondary: [
      {
        lat: -33.92,
        lng: 18.42,
        site: {
          tr: "Cape Town, Güney Afrika (TAC Erişim Davaları)",
          en: "Cape Town, South Africa (TAC Access Litigation)",
        },
      },
    ],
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
    lat: 46.23,
    lng: 6.13,
    site: {
      tr: "Cenevre (DSÖ 2014 bildirgesi) & küresel doğum bakımı standartları",
      en: "Geneva (WHO 2014 statement) & global maternity care standards",
    },
  },
  "semmelweis-ve-viyana-birinci-klinigi-1847": {
    lat: 48.22,
    lng: 16.35,
    site: {
      tr: "Viyana Genel Hastanesi Birinci Doğum Kliniği",
      en: "Vienna General Hospital, First Obstetric Clinic",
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
      tr: "Kano (Nijerya) · Küresel Güney & Faz I Klinikleri",
      en: "Kano (Nigeria) · Global South & Phase I Clinics",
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
      en: "Brussels (EC 141/2000), U.S. & Türkiye Rare Disease Access",
    },
  },
  "nufus-planlamasi-kanunu-ve-es-rizasi-1983": {
    lat: 39.93,
    lng: 32.86,
    site: {
      tr: "Ankara (2827 Sayılı Kanun · Kamu Hastaneleri)",
      en: "Ankara (Law No. 2827 · Public Hospitals)",
    },
    regionHighlight: true,
  },
  "istanbul-protokolu-1999": {
    lat: 41.01,
    lng: 28.98,
    site: {
      tr: "İstanbul (TTB, TİHV & Adli Tıp Çalışma Grubu)",
      en: "Istanbul (TTB, TİHV & Forensic Medicine Working Group)",
    },
    regionHighlight: true,
    secondary: [
      {
        lat: 46.2,
        lng: 6.14,
        site: {
          tr: "Cenevre (BM OHCHR HR/P/PT/8 & A/RES/55/89)",
          en: "Geneva (UN OHCHR HR/P/PT/8 & A/RES/55/89)",
        },
      },
    ],
  },
  "bogdanov-kan-degisimi-ve-genclestirme-vaadi-1926": {
    lat: 55.75,
    lng: 37.62,
    site: {
      tr: "Kan Nakli Enstitüsü, Moskova (bugün Ulusal Hematoloji Araştırma Merkezi)",
      en: "Institute of Blood Transfusion, Moscow (today National Medical Research Center for Hematology)",
    },
  },
  "pernkopf-atlasi-ve-viyana-protokolu-1938": {
    lat: 48.22,
    lng: 16.36,
    site: {
      tr: "Viyana Üniversitesi Anatomi Enstitüsü ve Josephinum, Viyana",
      en: "University of Vienna Institute of Anatomy and the Josephinum, Vienna",
    },
  },
  "porton-down-ve-montreal-guvenlik-deneyleri-1953": {
    lat: 51.13,
    lng: -1.7,
    site: {
      tr: "Porton Down Kimyasal Savaş Araştırma Tesisi, Wiltshire (Birleşik Krallık)",
      en: "Porton Down Chemical Defence Establishment, Wiltshire (United Kingdom)",
    },
    secondary: [
      {
        lat: 45.51,
        lng: -73.58,
        site: {
          tr: "Allan Memorial Enstitüsü, Montreal (Kanada)",
          en: "Allan Memorial Institute, Montreal (Canada)",
        },
      },
    ],
  },
  "hwang-ve-he-embriyo-arastirmasi-2004": {
    lat: 37.46,
    lng: 126.95,
    site: {
      tr: "Seul Ulusal Üniversitesi, Seul (Güney Kore)",
      en: "Seoul National University, Seoul (South Korea)",
    },
    secondary: [
      {
        lat: 22.54,
        lng: 114.06,
        site: {
          tr: "Shenzhen (Çin)",
          en: "Shenzhen (China)",
        },
      },
    ],
  },
  "organ-ticareti-ve-istanbul-bildirgesi-2008": {
    lat: 42.66,
    lng: 21.16,
    site: {
      tr: "Medicus Kliniği, Priştine (Kosova)",
      en: "Medicus Clinic, Pristina (Kosovo)",
    },
    secondary: [
      {
        lat: 41.01,
        lng: 28.98,
        site: {
          tr: "İstanbul Zirvesi ve İstanbul Bildirgesi (2008)",
          en: "Istanbul Summit and the Declaration of Istanbul (2008)",
        },
      },
    ],
  },
  "li-wenliang-salgin-ve-bildirim-yukumlulugu-2020": {
    lat: 30.58,
    lng: 114.27,
    site: {
      tr: "Wuhan Merkez Hastanesi, Wuhan (Çin)",
      en: "Wuhan Central Hospital, Wuhan (China)",
    },
    secondary: [
      {
        lat: 46.23,
        lng: 6.13,
        site: {
          tr: "Dünya Sağlık Örgütü, Cenevre",
          en: "World Health Organization, Geneva",
        },
      },
    ],
  },
  "misir-sistozomiyaz-kampanyalari-ve-hepatit-c-1955": {
    lat: 30.04,
    lng: 31.24,
    site: {
      tr: "Nil Deltası ve Kahire (Mısır)",
      en: "Nile Delta and Cairo (Egypt)",
    },
  },
  "quinlan-cruzan-ve-tedaviyi-reddetme-hakki-1976": {
    lat: 38.89,
    lng: -77.0,
    site: {
      tr: "ABD Yüksek Mahkemesi, Washington, D.C. (Cruzan, 1990)",
      en: "U.S. Supreme Court, Washington, D.C. (Cruzan, 1990)",
    },
    secondary: [
      {
        lat: 40.22,
        lng: -74.76,
        site: {
          tr: "New Jersey Yüksek Mahkemesi, Trenton (Quinlan, 1976)",
          en: "New Jersey Supreme Court, Trenton (Quinlan, 1976)",
        },
      },
    ],
  },
  "izlanda-saglik-veritabani-ve-genetik-mahremiyet-1998": {
    lat: 64.15,
    lng: -21.93,
    site: {
      tr: "İzlanda Yüksek Mahkemesi (Hæstiréttur), Reykjavík",
      en: "Supreme Court of Iceland (Hæstiréttur), Reykjavík",
    },
  },
  "jesse-gelsinger-ve-gen-tedavisi-cikar-catismasi-1999": {
    lat: 39.95,
    lng: -75.19,
    site: {
      tr: "Pennsylvania Üniversitesi Hastanesi, Philadelphia (ABD)",
      en: "Hospital of the University of Pennsylvania, Philadelphia (USA)",
    },
  },
  "calisma-329-vioxx-ve-klinik-kanit-seffafligi-2001": {
    lat: 39.0,
    lng: -77.1,
    site: {
      tr: "NIH Ulusal Tıp Kütüphanesi / ClinicalTrials.gov, Bethesda (ABD)",
      en: "NIH National Library of Medicine / ClinicalTrials.gov, Bethesda (USA)",
    },
    secondary: [
      {
        lat: 38.9,
        lng: -77.03,
        site: {
          tr: "ABD Adalet Bakanlığı, Washington, D.C.",
          en: "U.S. Department of Justice, Washington, D.C.",
        },
      },
    ],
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
    linkedCaseId: "osmanli-karantina-ve-tahaffuzhaneler-1838",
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
    id: "landmark-adana-sitma",
    lat: 37.0,
    lng: 35.32,
    name: {
      tr: "Adana Sıtma Mücadelesi Enstitüsü (1926)",
      en: "Adana Malaria Control Institute (1926)",
    },
    category: {
      tr: "Cumhuriyet Halk Sağlığı",
      en: "Republican Public Health",
    },
    note: {
      tr: "839 Sayılı Sıtma Mücadelesi Kanunu sonrası Çukurova saha teşkilatı ve ücretsiz kinin dağıtım merkezi.",
      en: "Regional anti-malaria headquarters operating under Türkiye's 1926 Law No. 839.",
    },
    linkedCaseId: "erken-cumhuriyet-sitma-ve-trahom-mucadelesi-1926",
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
      en: "First province implementing Türkiye's Law No. 224 rural health-clinic socialization model.",
    },
    linkedCaseId: "nusret-fisek-sagligin-sosyallestirilmesi-1961",
  },
  {
    id: "landmark-karain-dilovasi",
    lat: 38.58,
    lng: 34.97,
    name: {
      tr: "Karain (Ürgüp) & Dilovası Çevre Sağlığı Hafızası",
      en: "Karain (Ürgüp) & Dilovası Environmental Health Memory",
    },
    category: {
      tr: "Çevresel Karsinojenler & Bilme Hakkı",
      en: "Environmental Carcinogens & Right to Know",
    },
    note: {
      tr: "Kapadokya/Orta Anadolu'daki asbest-erionit mezotelyoma taramaları ile Dilovası araştırmalarında bilimsel paylaşım özgürlüğü.",
      en: "Anatolian asbestos/erionite mesothelioma surveys paired with public disclosure freedom in Dilovası environmental health studies.",
    },
    linkedCaseId: "asbest-mezotelyoma-ve-dilovasi-1978",
  },
];
