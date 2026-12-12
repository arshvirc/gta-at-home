export type Difficulty = "easy" | "medium" | "hard" | "boss";

export type Recurrence =
  | { kind: "once" }
  | { kind: "daily" }
  | { kind: "weekly"; days: number[] }; // 0 = Sunday ... 6 = Saturday

export interface Mission {
  id: string;
  title: string;
  notes?: string;
  difficulty: Difficulty;
  recurrence: Recurrence;
  createdAt: string; // ISO
  archived: boolean;
}

export interface Completion {
  id: string;
  missionId: string;
  completedAt: string; // ISO
  xp: number;
}

export interface Reward {
  xp: number;
  multiplier: number;
  leveledUp: boolean;
  level: number;
}

export type MissionStatus = "due" | "overdue" | "done" | "upcoming" | "retired";

export const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard", "boss"];
