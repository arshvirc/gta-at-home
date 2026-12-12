import type { ThemeCopy } from "../types";

export const arkhamCopy: ThemeCopy = {
  tagline: "The house is quiet tonight. Too quiet.",
  missionNoun: "Case",
  missionNounPlural: "Case Files",
  rewardNoun: "WayneTech XP",
  formatReward: (xp) => `${xp.toLocaleString()} XP`,
  rankNames: ["Rookie", "Vigilante", "Detective", "Dark Knight", "Protector", "World's Greatest Detective", "Legend of the Night"],
  difficultyLabels: { easy: "Patrol", medium: "Side Case", hard: "Most Wanted", boss: "Knightfall" },
  statusLabels: { due: "Active", overdue: "Critical", done: "Closed", upcoming: "Pending", retired: "Archived" },
  briefTemplates: {
    easy: [
      "Routine patrol. {chore}. Keep the city clean.",
      "Minor disturbance reported: {chore}. Resolve quietly.",
      "Oracle flagged a small job: {chore}. Handle it.",
    ],
    medium: [
      "Detective mode shows evidence everywhere. {chore} before it spreads.",
      "A side case has opened: {chore}. Gotham doesn't sleep, neither do you.",
      "Alfred insists you {chore}. He is rarely wrong.",
    ],
    hard: [
      "Most Wanted: {chore}. This one has been running loose for too long.",
      "The trail leads here. {chore}. Fear is the enemy's weapon, not yours.",
      "Critical case. {chore}. Use every gadget you've got.",
    ],
    boss: [
      "Knightfall protocol. {chore}. The night ends when this is done.",
      "Everything leads to this. {chore}. Be the hero this house needs.",
      "Final case file: {chore}. Close it, and the city breathes.",
    ],
  },
  completeHeadline: ["CASE CLOSED", "THREAT NEUTRALIZED", "CITY SECURED"],
  levelUpHeadline: "UPGRADE UNLOCKED",
  failHeadline: ["COMPROMISED", "CRITICAL", "PROTOCOL BREACHED"],
  emptyBoard: "No active cases. Gotham is safe for now.",
  newMissionCta: "Open Case",
  completeCta: "Close Case",
  streakLabel: "Combo",
  nav: { board: "Cases", stats: "WayneTech", settings: "Protocols" },
};
