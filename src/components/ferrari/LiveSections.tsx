import { TeamSeason, TeamStats, TeamStatsSkeleton } from "@/components/team/TeamSections";
import { CONSTRUCTOR_TITLES, DRIVER_TITLE_COUNT } from "@/lib/ferrari";

// The Ferrari page uses the shared team sections with Ferrari picked,
// plus its title counts from our own content.
export function FerrariStats() {
  return (
    <TeamStats
      team="ferrari"
      extra={[
        { label: "Drivers' titles", value: DRIVER_TITLE_COUNT },
        { label: "Constructors' titles", value: CONSTRUCTOR_TITLES.length },
      ]}
    />
  );
}

export const FerrariStatsSkeleton = TeamStatsSkeleton;

export function FerrariSeason() {
  return <TeamSeason team="ferrari" />;
}
