// Shapes of the Jolpica (Ergast-compatible) API responses we use.
// The API returns numbers as strings, so we keep them as strings
// and convert when displaying.

export interface Driver {
    driverId: string;
    permanentNumber?: string;
    code?: string;
    givenName: string;
    familyName: string;
    nationality: string;
  }
  
  export interface Constructor {
    constructorId: string;
    name: string;
    nationality: string;
  }
  
  export interface Circuit {
    circuitId: string;
    circuitName: string;
    Location: { locality: string; country: string };
  }
  
  export interface Race {
    season: string;
    round: string;
    raceName: string;
    date: string;
    time?: string;
    Circuit: Circuit;
  }
  
  export interface RaceResult {
    position: string;
    points: string;
    grid: string;
    laps: string;
    status: string;
    Driver: Driver;
    Constructor: Constructor;
    Time?: { time: string };
  }
  
  export interface RaceWithResults extends Race {
    Results: RaceResult[];
  }
  
  export interface DriverStanding {
    position: string;
    points: string;
    wins: string;
    Driver: Driver;
    Constructors: Constructor[];
  }
  
  export interface ConstructorStanding {
    position: string;
    points: string;
    wins: string;
    Constructor: Constructor;
  }
  
  export interface Standings<T> {
    season: string;
    round: string;
    entries: T[];
  }