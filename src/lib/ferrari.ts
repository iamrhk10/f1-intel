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
  /** Optional photo in /public/images, e.g. "/images/ferrari-312t.jpg" */
  image?: string;
  credit?: string;
}

export const CARS: IconicCar[] = [
  { year: "1950", name: "125 F1", fact: "Raced in the very first World Championship season." },
  { year: "1951", name: "375 F1", fact: "Gave Ferrari its first championship win, at Silverstone." },
  { year: "1952", name: "500 F2", fact: "Carried Alberto Ascari to back-to-back titles." },
  { year: "1961", name: "156 F1", fact: "The 'Sharknose'. Phil Hill's title car." },
  { year: "1975", name: "312T", fact: "Transverse gearbox, flat-12. Lauda's first title." },
  { year: "2004", name: "F2004", fact: "15 wins from 18 races. Schumacher's fifth title in a row." },
  { year: "2007", name: "F2007", fact: "Räikkönen wins the title by a single point." },
  { year: "2026", name: "SF-26", fact: "Ferrari's 72nd F1 car and the first built for the 2026 rules." },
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
