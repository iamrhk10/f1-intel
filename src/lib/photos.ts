// Hero photos for each page, from Wikimedia Commons (free licences).
// Each one is credited on the page, as its licence requires.
// 3840px wide = 4K.

export interface Photo {
  src: string;
  alt: string;
  /** CSS object-position: which part of the photo stays in view when cropped */
  position?: string;
  credit: { author: string; license: string; url: string };
}

const WM = "https://upload.wikimedia.org/wikipedia/commons/thumb/";

export const PHOTOS = {
  races: {
    src: WM + "5/5e/F1_2026%2C_Aston_Martin_F1_Team%2C_Aston_Martin_AMR26%2C_Fernando_Alonso%2C_Spa_Francorchamps_%2855425688703%29.jpg/3840px-F1_2026%2C_Aston_Martin_F1_Team%2C_Aston_Martin_AMR26%2C_Fernando_Alonso%2C_Spa_Francorchamps_%2855425688703%29.jpg",
    alt: "An Aston Martin AMR26 at speed at Spa-Francorchamps, 2026",
    position: "50% 55%",
    credit: { author: "Der Alf", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:F1_2026,_Aston_Martin_F1_Team,_Aston_Martin_AMR26,_Fernando_Alonso,_Spa_Francorchamps_(55425688703).jpg" },
  },
  teams: {
    src: WM + "9/93/F1_2026%2C_TGR_Haas_F1_Team%2C_Haas_VF-26%2C_Oliver_Bearman%2C_Esteban_Ocon%2C_Spa_Francorchamps_%2855425688103%29.jpg/3840px-F1_2026%2C_TGR_Haas_F1_Team%2C_Haas_VF-26%2C_Oliver_Bearman%2C_Esteban_Ocon%2C_Spa_Francorchamps_%2855425688103%29.jpg",
    alt: "Two Haas VF-26 teammates side by side at Spa-Francorchamps, 2026",
    position: "62% 55%",
    credit: { author: "Der Alf", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:F1_2026,_TGR_Haas_F1_Team,_Haas_VF-26,_Oliver_Bearman,_Esteban_Ocon,_Spa_Francorchamps_(55425688103).jpg" },
  },
  cars: {
    src: WM + "a/a9/Honda_Racing_Gallery_-_Honda_RA621H.jpg/3840px-Honda_Racing_Gallery_-_Honda_RA621H.jpg",
    alt: "A Formula 1 hybrid power unit: V6 turbo engine and energy store",
    position: "75% 60%",
    credit: { author: "Liauzh", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Honda_Racing_Gallery_-_Honda_RA621H.jpg" },
  },
  ferrari: {
    src: WM + "a/a6/F1_2026%2C_Ferrari_F1_Team%2C_Ferrari_SF-26%2C_Charles_Leclerc%2C_Spa_Francorchamps_%2855425736109%29.jpg/3840px-F1_2026%2C_Ferrari_F1_Team%2C_Ferrari_SF-26%2C_Charles_Leclerc%2C_Spa_Francorchamps_%2855425736109%29.jpg",
    alt: "The Ferrari SF-26 at speed at Spa-Francorchamps, 2026",
    position: "46% 45%",
    credit: { author: "Der Alf", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:F1_2026,_Ferrari_F1_Team,_Ferrari_SF-26,_Charles_Leclerc,_Spa_Francorchamps_(55425736109).jpg" },
  },
} satisfies Record<string, Photo>;
