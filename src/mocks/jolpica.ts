// SAMPLE DATA for offline development only (enabled with F1_MOCK=1).
// Points and results here are made up. They are NOT real race results.
// The site shows a "Sample data" badge whenever this is active.

const C = {
  ferrari: { constructorId: "ferrari", name: "Ferrari", nationality: "Italian" },
  mclaren: { constructorId: "mclaren", name: "McLaren", nationality: "British" },
  mercedes: { constructorId: "mercedes", name: "Mercedes", nationality: "German" },
  red_bull: { constructorId: "red_bull", name: "Red Bull", nationality: "Austrian" },
  williams: { constructorId: "williams", name: "Williams", nationality: "British" },
  aston_martin: { constructorId: "aston_martin", name: "Aston Martin", nationality: "British" },
};

const D = [
  ["leclerc", "16", "LEC", "Charles", "Leclerc", "Monegasque", C.ferrari],
  ["norris", "4", "NOR", "Lando", "Norris", "British", C.mclaren],
  ["russell", "63", "RUS", "George", "Russell", "British", C.mercedes],
  ["hamilton", "44", "HAM", "Lewis", "Hamilton", "British", C.ferrari],
  ["max_verstappen", "1", "VER", "Max", "Verstappen", "Dutch", C.red_bull],
  ["piastri", "81", "PIA", "Oscar", "Piastri", "Australian", C.mclaren],
  ["antonelli", "12", "ANT", "Andrea Kimi", "Antonelli", "Italian", C.mercedes],
  ["sainz", "55", "SAI", "Carlos", "Sainz", "Spanish", C.williams],
  ["alonso", "14", "ALO", "Fernando", "Alonso", "Spanish", C.aston_martin],
  ["albon", "23", "ALB", "Alexander", "Albon", "Thai", C.williams],
] as const;

const driver = (d: (typeof D)[number]) => ({
  driverId: d[0], permanentNumber: d[1], code: d[2],
  givenName: d[3], familyName: d[4], nationality: d[5],
});

const points = [312, 298, 251, 230, 214, 188, 120, 74, 61, 40];

const circuit = (id: string, name: string, locality: string, country: string) => ({
  circuitId: id, circuitName: name, Location: { locality, country },
});

const calendar = [
  { season: "2027", round: "1", raceName: "Australian Grand Prix", date: "2027-03-14", time: "04:00:00Z", Circuit: circuit("albert_park", "Albert Park Grand Prix Circuit", "Melbourne", "Australia") },
  { season: "2027", round: "2", raceName: "Chinese Grand Prix", date: "2027-03-28", time: "07:00:00Z", Circuit: circuit("shanghai", "Shanghai International Circuit", "Shanghai", "China") },
  { season: "2027", round: "3", raceName: "Japanese Grand Prix", date: "2027-04-11", time: "05:00:00Z", Circuit: circuit("suzuka", "Suzuka Circuit", "Suzuka", "Japan") },
];

const lastRace = {
  season: "2026", round: "24", raceName: "Abu Dhabi Grand Prix", date: "2026-12-06", time: "13:00:00Z",
  Circuit: circuit("yas_marina", "Yas Marina Circuit", "Abu Dhabi", "UAE"),
  Results: D.slice(0, 10).map((d, i) => ({
    position: String(i + 1), points: String([25, 18, 15, 12, 10, 8, 6, 4, 2, 1][i]),
    grid: String(((i * 3) % 10) + 1), laps: "58", status: "Finished",
    Driver: driver(d), Constructor: d[6],
    Time: i === 0 ? { time: "1:26:07.469" } : { time: `+${(i * 2.381).toFixed(3)}` },
  })),
};

// Sample season for any team: 6 rounds with both of its drivers
function teamSeason(teamId: string) {
  const drivers = D.filter((d) => d[6].constructorId === teamId);
  return calendar.concat(calendar).map((race, i) => ({
    ...race,
    season: "2026",
    round: String(i + 1),
    Results: drivers.map((d, j) => {
      const pos = ((i + j * 3) % 8) + 1;
      return {
        position: String(pos), points: String([25, 18, 15, 12, 10, 8, 6, 4][pos - 1]),
        grid: String(((pos + i) % 10) + 1), laps: "57", status: "Finished",
        Driver: driver(d), Constructor: d[6],
      };
    }),
  }));
}

export function mockResponse(path: string) {
  // Team totals (wins, poles, titles): sample numbers only
  if (path.includes("/constructors/") && path.endsWith("limit=1")) {
    const total =
      path.includes("results/1") ? 248 :
      path.includes("qualifying/1") ? 254 :
      path.includes("constructorStandings/1") ? 16 :
      path.includes("driverStandings/1") ? 15 : 1120;
    return { MRData: { total: String(total) } };
  }
  const team = path.match(/\/constructors\/([a-z_]+)\/results\.json/)?.[1];
  if (team) return { MRData: { RaceTable: { Races: teamSeason(team) } } };
  if (path.includes("driverStandings")) {
    return { MRData: { StandingsTable: { StandingsLists: [{
      season: "2026", round: "24",
      DriverStandings: D.map((d, i) => ({
        position: String(i + 1), points: String(points[i]), wins: String(Math.max(0, 6 - i)),
        Driver: driver(d), Constructors: [d[6]],
      })),
    }] } } };
  }
  if (path.includes("constructorStandings")) {
    const totals = new Map<string, number>();
    D.forEach((d, i) => totals.set(d[6].constructorId, (totals.get(d[6].constructorId) ?? 0) + points[i]));
    const rows = Object.values(C)
      .map((c) => ({ c, pts: totals.get(c.constructorId) ?? 0 }))
      .sort((a, b) => b.pts - a.pts);
    return { MRData: { StandingsTable: { StandingsLists: [{
      season: "2026", round: "24",
      ConstructorStandings: rows.map((r, i) => ({
        position: String(i + 1), points: String(r.pts), wins: String(Math.max(0, 5 - i)), Constructor: r.c,
      })),
    }] } } };
  }
  if (path.includes("last/results")) return { MRData: { RaceTable: { Races: [lastRace] } } };
  // Season races: rounds 1-2 finished, round 3 next
  const season = calendar.map((r) => ({ ...r, season: "2026" }));
  if (path.includes("/current/results/1.json")) {
    return { MRData: { RaceTable: { Races: season.slice(0, 2).map((r) => ({ ...r, Results: lastRace.Results.slice(0, 1) })) } } };
  }
  const round = path.match(/^\/current\/(\d+)\/results/)?.[1];
  if (round) {
    const race = season.find((r) => r.round === round);
    return { MRData: { RaceTable: { Races: race && Number(round) <= 2 ? [{ ...race, Results: lastRace.Results }] : [] } } };
  }
  if (path === "/current.json") return { MRData: { RaceTable: { Races: season } } };
  return { MRData: { RaceTable: { Races: calendar } } };
}

export const IS_MOCK = process.env.F1_MOCK === "1";
