"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Mission, MissionStatus } from "@/lib/missions/types";
import { XP_BY_DIFFICULTY } from "@/lib/missions/rewards";
import { useTheme } from "@/lib/themes/ThemeProvider";
import { missionBrief } from "@/lib/themes/copy";

const STATUS_COLOR: Record<MissionStatus, string> = {
  due: "var(--accent)",
  overdue: "var(--danger)",
  done: "var(--success)",
  upcoming: "var(--fg-muted)",
  retired: "var(--fg-muted)",
};

export function MissionCard({
  mission,
  status,
  onComplete,
}: {
  mission: Mission;
  status: MissionStatus;
  onComplete?: () => void;
}) {
  const { theme } = useTheme();
  const canComplete = status === "due" || status === "overdue";
  const statusLabel = theme.copy.statusLabels[status];
  const difficulty = theme.copy.difficultyLabels[mission.difficulty];
  const recurrence =
    mission.recurrence.kind === "once"
      ? "One-off"
      : mission.recurrence.kind === "daily"
        ? "Daily"
        : mission.recurrence.days.map((d) => ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][d]).join(" ");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="panel relative overflow-hidden p-4"
      style={{ opacity: status === "done" || status === "retired" ? 0.65 : 1 }}
    >
      <div className="absolute inset-y-0 left-0 w-1" style={{ background: STATUS_COLOR[status] }} />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em]">
            <span style={{ color: STATUS_COLOR[status] }}>{statusLabel}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{difficulty}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{recurrence}</span>
          </div>
          <Link href={`/missions/${mission.id}`} className="mt-1 block font-heading text-2xl leading-tight">
            {mission.title}
          </Link>
          <p className="mt-1 text-sm text-muted">{missionBrief(theme, mission)}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-[10px] uppercase tracking-[0.2em] text-muted">Reward</div>
          <div className="font-mono text-base">{theme.copy.formatReward(XP_BY_DIFFICULTY[mission.difficulty])}</div>
        </div>
      </div>
      {canComplete && onComplete && (
        <button type="button" className="btn btn-primary mt-3 w-full" onClick={onComplete}>
          {theme.copy.completeCta}
        </button>
      )}
    </motion.article>
  );
}
