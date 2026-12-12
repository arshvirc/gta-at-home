import type { Difficulty } from "./types";

export const XP_BY_DIFFICULTY: Record<Difficulty, number> = {
  easy: 10,
  medium: 25,
  hard: 50,
  boss: 100,
};

/** Level 1 at 0 XP; level n requires 50 * (n-1)^2 XP. */
export function levelForXp(xp: number): number {
  if (xp <= 0) return 1;
  return Math.floor(Math.sqrt(xp / 50)) + 1;
}

export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return 50 * (level - 1) ** 2;
}

/** Progress within the current level, 0..1 */
export function levelProgress(xp: number): number {
  const level = levelForXp(xp);
  const floor = xpForLevel(level);
  const ceil = xpForLevel(level + 1);
  return Math.min(1, Math.max(0, (xp - floor) / (ceil - floor)));
}

/** Streak multiplier: +10% per consecutive day, capped at 2x. */
export function streakMultiplier(streakDays: number): number {
  const m = 1 + Math.max(0, streakDays - 1) * 0.1;
  return Math.min(2, Math.round(m * 100) / 100);
}

export function rewardXp(difficulty: Difficulty, streakDays: number): number {
  return Math.round(XP_BY_DIFFICULTY[difficulty] * streakMultiplier(streakDays));
}
