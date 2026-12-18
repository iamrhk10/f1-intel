import { cacheLife, cacheTag } from "next/cache";
import type {
  ConstructorStanding,
  DriverStanding,
  Race,
  RaceWithResults,
  Standings,
} from "./types";
import { mockResponse } from "@/mocks/jolpica";

// Jolpica is the community successor to the retired Ergast API.
// Same URL structure and JSON format, just a new host.
const BASE = "https://api.jolpi.ca/ergast/f1";

/** Result wrapper so pages can show a friendly message instead of crashing. */
export type Result<T> = { ok: true; data: T } | { ok: false; error: string };

// Set F1_MOCK=1 in .env.local to develop offline with sample data.
const USE_MOCK = process.env.F1_MOCK === "1";

/**
 * Jolpica allows about 4 requests per second and a few hundred per hour.
 * Every request waits for its turn in this queue, spaced 350 ms apart,
 * so a page that needs several queries never bursts past the limit.
 */
let queue: Promise<void> = Promise.resolve();
function nextSlot(): Promise<void> {
  const slot = queue;
  queue = queue.then(() => new Promise((r) => setTimeout(r, 350)));
  return slot;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getJson(path: string): Promise<any> {
  if (USE_MOCK) return mockResponse(path);
  await nextSlot();
  const res = await fetch(`${BASE}${path}`, {
    signal: AbortSignal.timeout(8000),
    headers: {
      Accept: "application/json",
      "User-Agent": "RBOX F1 fan site (github.com/iamrhk10/f1-intel)",
    },
  });
  if (!res.ok) {
    // Shows up in the terminal running `npm run dev`, so failures are easy to spot
    console.error(`[f1] Jolpica answered ${res.status} for ${path}`);
    throw new Error(`Jolpica ${res.status} for ${path}`);
  }
  return res.json();
}

/**
 * Every query below is cached for a few hours: F1 data only changes on race
 * weekends, and Jolpica is a free, volunteer-run service we shouldn't hammer.
 * If the request fails, we cache the failure for seconds only, so the page
 * retries on the next visit instead of showing an error for hours.
 */

export async function getDriverStandings(
  season = "current",
): Promise<Result<Standings<DriverStanding>>> {
  "use cache";
  cacheTag("standings");
  try {
    const json = await getJson(`/${season}/driverStandings.json`);
    const list = json.MRData.StandingsTable.StandingsLists[0];
    cacheLife("hours");
    if (!list) return { ok: true, data: { season, round: "0", entries: [] } };
    return {
      ok: true,
      data: { season: list.season, round: list.round, entries: list.DriverStandings },
    };
  } catch (e) {
    cacheLife("seconds");
    return { ok: false, error: (e as Error).message };
  }
}

export async function getConstructorStandings(
  season = "current",
): Promise<Result<Standings<ConstructorStanding>>> {
  "use cache";
  cacheTag("standings");
  try {
    const json = await getJson(`/${season}/constructorStandings.json`);
    const list = json.MRData.StandingsTable.StandingsLists[0];
    cacheLife("hours");
    if (!list) return { ok: true, data: { season, round: "0", entries: [] } };
    return {
      ok: true,
      data: { season: list.season, round: list.round, entries: list.ConstructorStandings },
    };
  } catch (e) {
    cacheLife("seconds");
    return { ok: false, error: (e as Error).message };
  }
}

export async function getLastRace(): Promise<Result<RaceWithResults | null>> {
  "use cache";
  cacheTag("results");
  try {
    const json = await getJson(`/current/last/results.json`);
    cacheLife("hours");
    return { ok: true, data: json.MRData.RaceTable.Races[0] ?? null };
  } catch (e) {
    cacheLife("seconds");
    return { ok: false, error: (e as Error).message };
  }
}

export async function getSeasonCalendar(
  season = "current",
): Promise<Result<Race[]>> {
  "use cache";
  cacheTag("calendar");
  try {
    const json = await getJson(`/${season}.json`);
    cacheLife("hours");
    return { ok: true, data: json.MRData.RaceTable.Races ?? [] };
  } catch (e) {
    cacheLife("seconds");
    return { ok: false, error: (e as Error).message };
  }
}

/** Combine a race's date + time fields into one ISO timestamp. */
export function raceStart(race: Race): string {
  return `${race.date}T${race.time ?? "14:00:00Z"}`;
}

/* ── Team-level queries (used by the Ferrari page) ───────────── */

/** Reads only the `total` count from a query, e.g. how many wins a team has. */
async function getTotal(path: string): Promise<number> {
  const json = await getJson(`${path}?limit=1`);
  return Number(json.MRData.total);
}

export interface TeamStats {
  races: number;
  wins: number;
}

/**
 * All-time Grands Prix and wins for one team, counted live from the API.
 * (Titles and poles aren't reliable from this API: its qualifying data
 * only goes back a few decades, so those numbers live in our own content.)
 */
export async function getTeamStats(team: string): Promise<Result<TeamStats>> {
  "use cache";
  cacheTag("team-stats");
  try {
    const races = await getTotal(`/constructors/${team}/races.json`);
    const wins = await getTotal(`/constructors/${team}/results/1.json`);
    cacheLife("days");
    return { ok: true, data: { races, wins } };
  } catch (e) {
    cacheLife("seconds");
    return { ok: false, error: (e as Error).message };
  }
}

/** Every race this season with both of the team's drivers' results. */
export async function getTeamSeasonResults(
  team: string,
): Promise<Result<RaceWithResults[]>> {
  "use cache";
  cacheTag("results");
  try {
    const json = await getJson(`/current/constructors/${team}/results.json?limit=100`);
    cacheLife("hours");
    return { ok: true, data: json.MRData.RaceTable.Races ?? [] };
  } catch (e) {
    cacheLife("seconds");
    return { ok: false, error: (e as Error).message };
  }
}

/* ── Season-wide queries (used by the Races pages) ───────────── */

/** The winner of every finished round this season, keyed by round number. */
export async function getSeasonWinners(): Promise<Result<RaceWithResults[]>> {
  "use cache";
  cacheTag("results");
  try {
    const json = await getJson(`/current/results/1.json?limit=100`);
    cacheLife("hours");
    return { ok: true, data: json.MRData.RaceTable.Races ?? [] };
  } catch (e) {
    cacheLife("seconds");
    return { ok: false, error: (e as Error).message };
  }
}

/** Full classification for one round of this season. */
export async function getRaceResults(round: string): Promise<Result<RaceWithResults | null>> {
  "use cache";
  cacheTag("results");
  try {
    const json = await getJson(`/current/${round}/results.json?limit=100`);
    cacheLife("hours");
    return { ok: true, data: json.MRData.RaceTable.Races[0] ?? null };
  } catch (e) {
    cacheLife("seconds");
    return { ok: false, error: (e as Error).message };
  }
}
