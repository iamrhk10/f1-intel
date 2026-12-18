// Team accent colours, keyed by the API's constructorId.
// Unknown teams fall back to grey so a new team never breaks the UI.
const TEAM_COLORS: Record<string, string> = {
    ferrari: "#e8002d",
    mercedes: "#27f4d2",
    red_bull: "#3671c6",
    mclaren: "#ff8000",
    aston_martin: "#229971",
    alpine: "#0093cc",
    williams: "#64c4ff",
    rb: "#6692ff",
    haas: "#b6babd",
    sauber: "#52e252",
    audi: "#bb0a30",
    cadillac: "#c9b37e",
  };
  
  export function teamColor(constructorId: string | undefined): string {
    if (!constructorId) return "#6b6b7b";
    return TEAM_COLORS[constructorId] ?? "#6b6b7b";
  }