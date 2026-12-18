// Hand-written content for the Ferrari page.
// Live numbers (wins, poles, titles, this season's results) come from the API.
// If Ferrari wins a new title, add it to CHAMPIONS below.

export const ERAS = [
  {
    years: "1950–59",
    title: "The founding years",
    body: "Enzo Ferrari's team lines up for the very first World Championship in 1950 and takes its first win a year later at Silverstone. Alberto Ascari then wins back-to-back titles, followed by Fangio in 1956 and Hawthorn in 1958.",
  },
  {
    years: "1960–69",
    title: "Sharknose and Surtees",
    body: "Phil Hill takes the 1961 title in the 156 'Sharknose'. In 1964 John Surtees wins with Ferrari and becomes the only world champion on both two wheels and four.",
  },
  {
    years: "1970–79",
    title: "The Lauda years",
    body: "The 312T arrives with its transverse gearbox and flat-12 engine. Niki Lauda wins in 1975 and 1977, Jody Scheckter in 1979, and the team takes three straight constructors' titles.",
  },
  {
    years: "1980–99",
    title: "The long wait",
    body: "Constructors' titles in 1982 and 1983, then two decades without a drivers' crown. Michael Schumacher arrives in 1996 and starts rebuilding the team around him.",
  },
  {
    years: "2000–08",
    title: "The dynasty",
    body: "Schumacher wins five titles in a row from 2000 to 2004, the most dominant run in the team's history. Kimi Räikkönen adds the 2007 title by a single point.",
  },
  {
    years: "2009–now",
    title: "Chasing the next title",
    body: "Alonso, Vettel and Leclerc all come close without the crown. Lewis Hamilton joins in 2025, and the SF-26 opens a new chapter under the 2026 rules.",
  },
];

export interface IconicCar {
  year: string;
  name: string;
  fact: string;
  /** Photo URL (Wikimedia Commons, free licence) */
  image?: string;
  /** Photographer and licence, shown on the card as the licence requires */
  credit?: { author: string; license: string; url: string };
}

// Photos: Wikimedia Commons contributors, used under their Creative Commons licences.
export const CARS: IconicCar[] = [
  {
    year: "1950", name: "125 F1", fact: "Raced in the very first World Championship season.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Ferrari_125_166_%2834880052384%29_%28cropped%29.jpg/1280px-Ferrari_125_166_%2834880052384%29_%28cropped%29.jpg",
    credit: { author: "Neil", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Ferrari_125_166_(34880052384)_(cropped).jpg" },
  },
  {
    year: "1951", name: "375 F1", fact: "Gave Ferrari its first championship win, at Silverstone.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/1951_Ferrari_375F1.jpg/1280px-1951_Ferrari_375F1.jpg",
    credit: { author: "Pedro Simões", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:1951_Ferrari_375F1.jpg" },
  },
  {
    year: "1952", name: "500 F2", fact: "Carried Alberto Ascari to back-to-back titles.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Ferrari_500_F2_front-left_Donington_Grand_Prix_Collection.jpg/1280px-Ferrari_500_F2_front-left_Donington_Grand_Prix_Collection.jpg",
    credit: { author: "Morio", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Ferrari_500_F2_front-left_Donington_Grand_Prix_Collection.jpg" },
  },
  {
    year: "1961", name: "156 F1", fact: "The 'Sharknose'. Phil Hill's title car.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Ferrari_156_at_Formula_1_Exhibition%2C_London_01.jpg/1280px-Ferrari_156_at_Formula_1_Exhibition%2C_London_01.jpg",
    credit: { author: "Hullian111", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Ferrari_156_at_Formula_1_Exhibition,_London_01.jpg" },
  },
  {
    year: "1975", name: "312T", fact: "Transverse gearbox, flat-12. Lauda's first title.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Ferrari_312T_%2819817663389%29.jpg/1280px-Ferrari_312T_%2819817663389%29.jpg",
    credit: { author: "Neil", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Ferrari_312T_(19817663389).jpg" },
  },
  {
    year: "2004", name: "F2004", fact: "15 wins from 18 races. Schumacher's fifth title in a row.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Ferrari_F2004_front-right_Museo_Ferrari.jpg/1280px-Ferrari_F2004_front-right_Museo_Ferrari.jpg",
    credit: { author: "Morio", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Ferrari_F2004_front-right_Museo_Ferrari.jpg" },
  },
  {
    year: "2007", name: "F2007", fact: "Räikkönen wins the title by a single point.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Ferrari_F2007_%288924696709%29.jpg/1280px-Ferrari_F2007_%288924696709%29.jpg",
    credit: { author: "emperornie", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Ferrari_F2007_(8924696709).jpg" },
  },
  {
    year: "2026", name: "SF-26", fact: "Ferrari's 72nd F1 car and the first built for the 2026 rules.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Ferrari_SF-26_-_Charles_Leclerc_approaches_Spoon_Curve_at_Suzuka_during_the_2026_Japanese_GP_%2855194289242%29_%28cropped%29.jpg/1280px-Ferrari_SF-26_-_Charles_Leclerc_approaches_Spoon_Curve_at_Suzuka_during_the_2026_Japanese_GP_%2855194289242%29_%28cropped%29.jpg",
    credit: { author: "Martin Lee", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Ferrari_SF-26_-_Charles_Leclerc_approaches_Spoon_Curve_at_Suzuka_during_the_2026_Japanese_GP_(55194289242)_(cropped).jpg" },
  },
];

export const CHAMPIONS = [
  { name: "Alberto Ascari", years: ["1952", "1953"] },
  { name: "Juan Manuel Fangio", years: ["1956"] },
  { name: "Mike Hawthorn", years: ["1958"] },
  { name: "Phil Hill", years: ["1961"] },
  { name: "John Surtees", years: ["1964"] },
  { name: "Niki Lauda", years: ["1975", "1977"] },
  { name: "Jody Scheckter", years: ["1979"] },
  { name: "Michael Schumacher", years: ["2000", "2001", "2002", "2003", "2004"] },
  { name: "Kimi Räikkönen", years: ["2007"] },
];

export const CONSTRUCTOR_TITLES = [
  "1961", "1964", "1975", "1976", "1977", "1979", "1982", "1983",
  "1999", "2000", "2001", "2002", "2003", "2004", "2007", "2008",
];

/** Drivers' titles: one per season listed in CHAMPIONS. */
export const DRIVER_TITLE_COUNT = CHAMPIONS.reduce((n, c) => n + c.years.length, 0);
