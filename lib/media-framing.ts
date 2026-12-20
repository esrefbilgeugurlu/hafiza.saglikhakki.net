export interface MediaFraming {
  focalPoint: string;
  cardFit: "cover" | "contain";
}

const MEDIA_FRAMING_MAP: Record<string, MediaFraming> = {
  // Contain on warm archival mat so captions, covers, bottles, and devices are never sliced
  "/archive-media/safiye-ali-sut-damlasi.webp": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/guatemala-ethically-impossible-2011.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/enovid-1960-bottle.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/maternal-mortality-ratio-2020-owid.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/pulse-oximeter-clinical.webp": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/elixir-sulfanilamide-fda-1937.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/sabuncuoglu-cerrahiyyet-1465.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/tuskegee-nara-blood-draw.jpg": {
    focalPoint: "55% 24%",
    cardFit: "cover",
  },
  "/archive-media/nusret-fisek-archive.jpg": {
    focalPoint: "48% 24%",
    cardFit: "cover",
  },
  "/archive-media/refik-saydam-1920s.jpg": {
    focalPoint: "50% 18%",
    cardFit: "contain",
  },
  "/archive-media/istanbul-universitesi-1933.jpg": {
    focalPoint: "55% 22%",
    cardFit: "cover",
  },
  "/archive-media/el-tor-quarantine-loc.jpg": {
    focalPoint: "50% 38%",
    cardFit: "cover",
  },
  "/archive-media/ottoman-red-crescent-ww1-loc.jpg": {
    focalPoint: "45% 48%",
    cardFit: "cover",
  },
  "/archive-media/bombay-plague-hospital-1897.jpg": {
    focalPoint: "48% 42%",
    cardFit: "cover",
  },
  "/archive-media/serbsky-institute-moscow.jpg": {
    focalPoint: "50% 42%",
    cardFit: "cover",
  },
  "/archive-media/sickle-cell-smear-micrograph.jpg": {
    focalPoint: "50% 50%",
    cardFit: "cover",
  },
  "/archive-media/jcdh-kingsbrook-1954.jpg": {
    focalPoint: "52% 48%",
    cardFit: "cover",
  },
  "/archive-media/semyon-gluzman.jpg": {
    focalPoint: "50% 20%",
    cardFit: "cover",
  },
  "/archive-media/zackie-achmat-2013.jpg": {
    focalPoint: "50% 22%",
    cardFit: "cover",
  },
  "/archive-media/oak-ridge-hospital-1945.jpg": {
    focalPoint: "55% 42%",
    cardFit: "cover",
  },
  "/archive-media/mgh-ether-dome.jpg": {
    focalPoint: "50% 50%",
    cardFit: "cover",
  },
  "/archive-media/st-georges-hospital-tooting.jpg": {
    focalPoint: "50% 52%",
    cardFit: "cover",
  },
  "/archive-media/cdc-roybal-atlanta-loc.jpg": {
    focalPoint: "50% 55%",
    cardFit: "cover",
  },

  // Cover thumbnails with curated focal coordinates so faces, monuments, and focal subjects stay centered
  "/archive-media/frances-kelsey-fda-1962.jpg": {
    focalPoint: "50% 20%",
    cardFit: "cover",
  },
  "/archive-media/turkan-saylan-portrait.jpg": {
    focalPoint: "50% 24%",
    cardFit: "cover",
  },
  "/archive-media/carrie-buck-1924.jpg": {
    focalPoint: "50% 18%",
    cardFit: "cover",
  },
  "/archive-media/ignaz-semmelweis-1860.jpg": {
    focalPoint: "50% 26%",
    cardFit: "cover",
  },
  "/archive-media/hammurabi-louvre.jpg": {
    focalPoint: "50% 30%",
    cardFit: "cover",
  },
  "/archive-media/nuremberg-doctors-trial-judges.jpg": {
    focalPoint: "56% 28%",
    cardFit: "cover",
  },
  "/archive-media/ankara-hifzissihha-1930s.jpg": {
    focalPoint: "55% 68%",
    cardFit: "cover",
  },
  "/archive-media/mektebi-tibbiye-haydarpasa.jpg": {
    focalPoint: "50% 30%",
    cardFit: "cover",
  },
  "/archive-media/holmesburg-prison.jpg": {
    focalPoint: "42% 38%",
    cardFit: "cover",
  },
  "/archive-media/salpetriere-brouillet-1887.jpg": {
    focalPoint: "62% 40%",
    cardFit: "cover",
  },
  "/archive-media/willowbrook-nypl.jpg": {
    focalPoint: "50% 35%",
    cardFit: "cover",
  },
  "/archive-media/london-workhouse-wellcome.jpg": {
    focalPoint: "50% 45%",
    cardFit: "cover",
  },
  "/archive-media/act-up-fda-1988.jpg": {
    focalPoint: "50% 38%",
    cardFit: "cover",
  },
  "/archive-media/atik-valide-toptasi.jpg": {
    focalPoint: "50% 48%",
    cardFit: "cover",
  },
  "/archive-media/fernald-state-school.jpg": {
    focalPoint: "48% 45%",
    cardFit: "cover",
  },
  "/archive-media/sidi-bishr-archive.jpg": {
    focalPoint: "50% 52%",
    cardFit: "cover",
  },
  "/archive-media/sims-empty-pedestal-cp.jpg": {
    focalPoint: "50% 48%",
    cardFit: "cover",
  },
  "/archive-media/amos-residential-school-canada.webp": {
    focalPoint: "50% 45%",
    cardFit: "cover",
  },
  "/archive-media/silicosis-ilo-radiograph.jpg": {
    focalPoint: "50% 50%",
    cardFit: "cover",
  },
  "/archive-media/hela-cells-fluorescence.jpg": {
    focalPoint: "50% 50%",
    cardFit: "cover",
  },
  "/archive-media/trypanosoma-brucei-sem.jpg": {
    focalPoint: "50% 50%",
    cardFit: "cover",
  },
  "/archive-media/hippocratic-oath-papyrus-wellcome.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/josephine-butler-1876.jpg": {
    focalPoint: "50% 20%",
    cardFit: "contain",
  },
  "/archive-media/ema-amsterdam-2020.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/spirometry-nih-2013.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/facsimiles/hammurabi-sb8-louvre.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/facsimiles/uk-anatomy-act-1832-p1.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/facsimiles/kanun-6111-rg-27857-silikozis.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/rosemary-kennedy-1938.jpg": {
    focalPoint: "50% 20%",
    cardFit: "cover",
  },
  "/archive-media/pittsburgh-cathedral-of-learning-2020.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/aleksandr-bogdanov-1904.jpg": {
    focalPoint: "50% 20%",
    cardFit: "contain",
  },
  "/archive-media/alice-stewart-wellcome-1990.jpg": {
    focalPoint: "50% 20%",
    cardFit: "contain",
  },
  "/archive-media/walter-reed-nmhm.jpg": {
    focalPoint: "50% 20%",
    cardFit: "contain",
  },
  "/archive-media/werner-forssmann-wellcome.jpg": {
    focalPoint: "50% 20%",
    cardFit: "contain",
  },
  "/archive-media/clara-maass.webp": {
    focalPoint: "50% 20%",
    cardFit: "contain",
  },
  "/archive-media/medieval-female-healer-wellcome.jpg": {
    focalPoint: "50% 30%",
    cardFit: "contain",
  },
  "/archive-media/li-wenliang-kinama-belgesi-2020.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/facsimiles/belmont-report-1979-fr23192.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/facsimiles/kanun-224-rg-10705.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/facsimiles/prusya-yonergesi-1900-p188-189.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/facsimiles/reich-richtlinien-1931-zaf-p300.jpg": {
    focalPoint: "50% 50%",
    cardFit: "contain",
  },
  "/archive-media/joseph-goldberger-1914.jpg": {
    focalPoint: "50% 22%",
    cardFit: "cover",
  },
  "/archive-media/jenner-wellcome-1796.jpg": {
    focalPoint: "50% 28%",
    cardFit: "cover",
  },
};

export function getMediaFraming(src: string): MediaFraming {
  return (
    MEDIA_FRAMING_MAP[src] ?? {
      focalPoint: "50% 50%",
      cardFit: "cover",
    }
  );
}
