export interface MediaFraming {
  focalPoint: string;
  cardFit: "cover" | "contain";
}

const MEDIA_FRAMING_MAP: Record<string, MediaFraming> = {
  // Contain on warm archival mat so captions, covers, bottles, and devices are never sliced
  "/archive-media/safiye-ali-sut-damlasi.png": {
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
  "/archive-media/pulse-oximeter-clinical.png": {
    focalPoint: "50% 50%",
    cardFit: "contain",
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
  "/archive-media/rosemary-kennedy-portrait.png": {
    focalPoint: "50% 25%",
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
  "/archive-media/dalkon-shield-1971.jpg": {
    focalPoint: "48% 52%",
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
  "/archive-media/amos-residential-school-canada.png": {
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
};

export function getMediaFraming(src: string): MediaFraming {
  return (
    MEDIA_FRAMING_MAP[src] ?? {
      focalPoint: "50% 50%",
      cardFit: "cover",
    }
  );
}
