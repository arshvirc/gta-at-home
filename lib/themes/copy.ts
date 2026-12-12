import type { Mission } from "@/lib/missions/types";
import type { Theme } from "./types";

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pick<T>(list: T[], seed: string): T {
  return list[hash(seed) % list.length];
}

export function missionBrief(theme: Theme, mission: Mission): string {
  const templates = theme.copy.briefTemplates[mission.difficulty];
  const t = pick(templates, mission.id + theme.id);
  return t.replace(/\{chore\}/g, mission.title.toLowerCase());
}

export function rankName(theme: Theme, level: number): string {
  const names = theme.copy.rankNames;
  return names[Math.min(names.length - 1, Math.max(0, level - 1))];
}
