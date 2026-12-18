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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getJson(path: string): Promise<any> {
  if (USE_MOCK) return mockResponse(path);
  const res = await fetch(`${BASE}${path}`, {
    signal: AbortSignal.timeout(8000),
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Jolpica ${res.status} for ${path}`);
  return res.json();
}

/**
 * Every query is cached for a few hours: F1 data only changes on race
 * weekends, and Jolpica is a free, volunteer-run service we shouldn't hammer.
 * If a request fails, the failure is cached for seconds only, so the page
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