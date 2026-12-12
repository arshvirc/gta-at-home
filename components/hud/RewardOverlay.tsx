"use client";

import { useStore } from "@/lib/missions/store";
import { useTheme } from "@/lib/themes/ThemeProvider";

export function RewardOverlay() {
  const reward = useStore((s) => s.lastReward);
  const clearReward = useStore((s) => s.clearReward);
  const missions = useStore((s) => s.missions);
  const { theme } = useTheme();
  if (!reward) return null;
  const mission = missions.find((m) => m.id === reward.missionId);
  if (!mission) return null;
  const Banner = theme.components.MissionBanner;
  return <Banner key={reward.at} mission={mission} reward={reward} onDone={clearReward} />;
}
