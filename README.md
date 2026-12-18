# RBOX

**Live F1 data, how the cars work, and the full story of Scuderia Ferrari.**

RBOX is a Formula 1 fan site built with Next.js. It pulls live results and standings from a public F1 API, explains what changed with the 2026 cars, and has a dedicated section on Ferrari's history and current season. The name comes from "box, box", the radio call that brings a driver into the pits.

**Live site:** https://r-box-three.vercel.app

![RBOX home page](docs/screenshots/home.png)

---

## What's in it

| Page | What it shows |
|---|---|
| **Home** | Next-race countdown in the visitor's own timezone, the latest podium, drivers' and constructors' standings |
| **Races** | The full season calendar with every winner, plus a result page for each round: grid vs finish, places gained, biggest climber |
| **Teams & Drivers** | Every team ranked by points with both drivers, the full drivers' table, and a page per team in that team's colours |
| **Cars & Tech** | An interactive top-down car diagram (click a part to see what it does and what changed in 2026), plus the 2026 rules in numbers |
| **Ferrari** | Seven decades of eras, eight iconic cars, every world champion, and this season race by race (teammate battle, points chart, results table) |

| Ferrari | Races | Cars & Tech |
|---|---|---|
| ![Ferrari page](docs/screenshots/ferrari.png) | ![Races page](docs/screenshots/races.png) | ![Cars & Tech page](docs/screenshots/cars.png) |

## Tech stack

- **Next.js 16** (App Router, Server Components, Cache Components, Partial Prerendering)
- **TypeScript** throughout, with typed API responses
- **Tailwind CSS v4**, using a small design-token theme (`@theme` in `globals.css`)
- **Jolpica-F1 API**, the community successor to the retired Ergast API
- **Vercel** for hosting, with a deploy on every push to `main`
- Self-hosted fonts (Titillium Web, JetBrains Mono) via Fontsource, so there are no third-party font requests

## Engineering decisions

These are the parts I'd point to if you're reading the code.

### 1. Caching built around how often F1 data actually changes
Results only change on race weekends, so every API query is wrapped in Next.js `"use cache"` with an explicit lifetime: **hours** for standings and results, **days** for all-time team totals. A thousand visitors cost the API a handful of requests, not a thousand.

Failures are treated differently. If a request fails, that result is cached for **seconds**, not hours, so a brief API outage fixes itself on the next visit instead of leaving an error on the page for the rest of the day. See `src/lib/f1.ts`.

### 2. A request queue to respect the API's rate limit
Jolpica is free and volunteer-run, and it allows roughly 4 requests a second and a few hundred an hour. Early on, a page that fired several queries at once got my IP temporarily blocked. Every request now goes through a small promise queue that spaces calls 350 ms apart, so no page can burst past the limit however many sections it has. Requests also send an identifying `User-Agent`, and a refused request logs a clear `[f1] Jolpica answered 403 …` line instead of failing silently.

### 3. Streaming with Suspense, so one slow query never blocks the page
Each data section (countdown, podium, standings, team stats, season chart) is its own async Server Component inside a `<Suspense>` boundary. The page shell and static content render instantly, skeletons pulse where data is loading, and each section streams in on its own. With Cache Components this gives Partial Prerendering: a static HTML shell plus streamed dynamic parts.

Dynamic routes (`/races/[round]`, `/teams/[team]`) read their URL params inside a Suspense boundary too, because in Next.js 16 params are runtime data.

### 4. Pages never crash on bad data
API functions return a `Result<T>` (`{ ok: true, data }` or `{ ok: false, error }`) rather than throwing. Each section decides what to show on failure (a short message, or "—" for one missing number) and the rest of the page carries on. Requests also time out after 8 seconds with `AbortSignal.timeout`.

### 5. Live data where it's reliable, curated data where it isn't
The API is excellent for results, standings and win counts, but its qualifying data only goes back a few decades and it can't answer some title queries. So Ferrari's championship counts come from a checked, hand-maintained list (`src/lib/ferrari.ts`) and pole positions aren't shown at all, rather than a number that looks authoritative but is wrong.

### 6. Client JavaScript only where it earns its place
Almost everything is a Server Component. Only three things run in the browser:
- the **header**, which needs the current URL to highlight the active link
- the **countdown**, which needs the visitor's clock and timezone (the server can't know either)
- the **car diagram**, which is interactive

### 7. Offline development mode
`F1_MOCK=1` swaps the API for clearly labelled sample data. It's useful offline, and it stops development reloads from eating into the rate limit.

## Run it locally

```bash
git clone https://github.com/iamrhk10/f1-intel.git
cd f1-intel
npm install
npm run dev              # live data at http://localhost:3000
F1_MOCK=1 npm run dev    # sample data, no API calls
```

## Project structure

```
src/
  app/                  Routes: home, races, races/[round], teams, teams/[team], cars, ferrari
  components/
    home/               Home page data sections
    team/               Team stats + season view, shared by team pages and the Ferrari page
    cars/               Interactive car anatomy diagram
    SiteHeader.tsx      Navigation (client component)
    NextRace.tsx        Live countdown (client component)
  lib/
    f1.ts               API client: caching, request queue, typed results
    types.ts            API response types
    teams.ts            Team colours
    ferrari.ts          Curated Ferrari content (eras, cars, champions, titles)
    cars.ts             Car parts and 2026 rules content
  mocks/                Offline sample data
```

## Credits

- Race data: [Jolpica-F1](https://github.com/jolpica/jolpica-f1)
- Home page photo: Enrico Miglioranza on [Unsplash](https://unsplash.com)
- 2026 regulation facts: Formula 1, the FIA, and team regulation explainers

## Disclaimer

RBOX is an unofficial fan project. It is not affiliated with, endorsed by, or connected to Formula 1, the FIA, Scuderia Ferrari or any team. F1 and FORMULA ONE are trademarks of Formula One Licensing B.V. Ferrari is a trademark of Ferrari S.p.A.

---

Built by **Raza Hussain Khan** · [GitHub](https://github.com/iamrhk10)
