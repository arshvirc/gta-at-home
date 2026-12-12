import type { Completion, Mission, MissionStatus } from "./types";

const DAY_MS = 86_400_000;

/** Local-time start of day */
export function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function sameDay(a: Date, b: Date): boolean {
  return startOfDay(a).getTime() === startOfDay(b).getTime();
}

export function dayKey(d: Date): string {
  const s = startOfDay(d);
  return `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, "0")}-${String(s.getDate()).padStart(2, "0")}`;
}

export function isScheduledOn(mission: Mission, day: Date): boolean {
  const r = mission.recurrence;
  if (r.kind === "once") return true;
  if (r.kind === "daily") return true;
  return r.days.includes(day.getDay());
}

export function completionsFor(mission: Mission, completions: Completion[]): Completion[] {
  return completions
    .filter((c) => c.missionId === mission.id)
    .sort((a, b) => a.completedAt.localeCompare(b.completedAt));
}

export function completedOn(mission: Mission, completions: Completion[], day: Date): boolean {
  return completionsFor(mission, completions).some((c) => sameDay(new Date(c.completedAt), day));
}

/** The most recent scheduled day on or before `now` */
export function lastScheduledDay(mission: Mission, now: Date): Date | null {
  for (let i = 0; i < 7; i++) {
    const d = startOfDay(new Date(now.getTime() - i * DAY_MS));
    if (isScheduledOn(mission, d)) return d;
  }
  return null;
}

export function nextScheduledDay(mission: Mission, now: Date): Date | null {
  for (let i = 1; i <= 7; i++) {
    const d = startOfDay(new Date(now.getTime() + i * DAY_MS));
    if (isScheduledOn(mission, d)) return d;
  }
  return null;
}

export function missionStatus(mission: Mission, completions: Completion[], now = new Date()): MissionStatus {
  if (mission.archived) return "retired";
  const mine = completionsFor(mission, completions);

  if (mission.recurrence.kind === "once") {
    if (mine.length > 0) return "done";
    const ageDays = Math.floor((startOfDay(now).getTime() - startOfDay(new Date(mission.createdAt)).getTime()) / DAY_MS);
    return ageDays >= 1 ? "overdue" : "due";
  }

  if (completedOn(mission, completions, now)) return "done";
  if (isScheduledOn(mission, now)) return "due";

  // Not scheduled today: overdue if last scheduled day since creation was missed
  const last = lastScheduledDay(mission, now);
  const created = startOfDay(new Date(mission.createdAt));
  if (last && last.getTime() >= created.getTime() && !completedOn(mission, completions, last)) {
    return "overdue";
  }
  return "upcoming";
}

/**
 * Global streak: number of consecutive calendar days (ending today or yesterday)
 * on which at least one completion happened.
 */
export function currentStreak(completions: Completion[], now = new Date()): number {
  const days = new Set(completions.map((c) => dayKey(new Date(c.completedAt))));
  if (days.size === 0) return 0;
  let cursor = startOfDay(now);
  if (!days.has(dayKey(cursor))) {
    cursor = new Date(cursor.getTime() - DAY_MS);
    if (!days.has(dayKey(cursor))) return 0;
  }
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor = new Date(cursor.getTime() - DAY_MS);
  }
  return streak;
}

/** Streak as it will be *after* completing something right now. */
export function streakAfterCompletion(completions: Completion[], now = new Date()): number {
  const days = new Set(completions.map((c) => dayKey(new Date(c.completedAt))));
  if (days.has(dayKey(now))) return currentStreak(completions, now);
  return currentStreak(completions, now) + 1;
}

export const STATUS_ORDER: Record<MissionStatus, number> = {
  overdue: 0,
  due: 1,
  upcoming: 2,
  done: 3,
  retired: 4,
};
