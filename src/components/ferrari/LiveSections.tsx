import { TeamSeason, TeamStats, TeamStatsSkeleton } from "@/components/team/TeamSections";

// The Ferrari page uses the shared team sections with Ferrari picked.
export function FerrariStats() {
  return <TeamStats team="ferrari" />;
}

export const FerrariStatsSkeleton = TeamStatsSkeleton;

export function FerrariSeason() {
  return <TeamSeason team="ferrari" />;
}
