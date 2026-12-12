"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import { useStore, totalXp } from "@/lib/missions/store";
import { currentStreak, missionStatus, STATUS_ORDER } from "@/lib/missions/scheduler";
import { useTheme } from "@/lib/themes/ThemeProvider";
import { MissionCard } from "@/components/missions/MissionCard";
import { XpBar } from "@/components/hud/XpBar";
import { Streak } from "@/components/hud/Streak";
import { PageHeader } from "@/components/hud/PageHeader";

export default function BoardPage() {
  const { theme, play } = useTheme();
  const missions = useStore((s) => s.missions);
  const completions = useStore((s) => s.completions);
  const completeMission = useStore((s) => s.completeMission);

  const now = new Date();
  const rows = missions
    .filter((m) => !m.archived)
    .map((m) => ({ mission: m, status: missionStatus(m, completions, now) }))
    .sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || a.mission.title.localeCompare(b.mission.title));

  const xp = totalXp(completions);
  const streak = currentStreak(completions, now);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        eyebrow={theme.copy.tagline}
        title={theme.copy.missionNounPlural}
        action={
          <Link href="/missions/new" className="btn btn-primary" onClick={() => play("tap")}>
            + {theme.copy.newMissionCta}
          </Link>
        }
      />
      <XpBar xp={xp} />
      <Streak days={streak} />

      {rows.length === 0 ? (
        <div className="panel p-6 text-center text-muted">{theme.copy.emptyBoard}</div>
      ) : (
        <div className="flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {rows.map(({ mission, status }) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                status={status}
                onComplete={() => {
                  const reward = completeMission(mission.id);
                  if (reward) play(reward.leveledUp ? "levelUp" : "complete");
                }}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
