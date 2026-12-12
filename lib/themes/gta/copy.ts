import type { ThemeCopy } from "../types";

export const gtaCopy: ThemeCopy = {
  tagline: "Welcome to the household. Earn your respect.",
  missionNoun: "Mission",
  missionNounPlural: "Missions",
  rewardNoun: "Cash",
  formatReward: (xp) => `$${(xp * 10).toLocaleString()}`,
  rankNames: ["Nobody", "Runner", "Hustler", "Soldier", "Enforcer", "Lieutenant", "Underboss", "Boss", "Kingpin", "Legend"],
  difficultyLabels: { easy: "Odd Job", medium: "Side Mission", hard: "Heist", boss: "Final Mission" },
  statusLabels: { due: "Available", overdue: "Wanted", done: "Passed", upcoming: "Locked", retired: "Retired" },
  briefTemplates: {
    easy: [
      "Quick job: {chore}. In and out, no heat.",
      "Somebody's gotta {chore}. Today that's you.",
      "Easy money. Go {chore} and don't make a scene.",
    ],
    medium: [
      "Word on the street is nobody's done the {chore}. Handle it.",
      "The crew's counting on you to {chore}. Don't blow it.",
      "Mission: {chore}. Expect resistance from your own laziness.",
    ],
    hard: [
      "This one's big. {chore}. Bring everything you've got.",
      "The whole block's talking about the {chore} situation. End it.",
      "High stakes. {chore}. Fail and the respect is gone.",
    ],
    boss: [
      "This is it. The final job: {chore}. Everything's been leading here.",
      "{chore}. No backup. No second chances. Make it legendary.",
      "The city won't forget the day you {chore}. Go.",
    ],
  },
  completeHeadline: ["MISSION PASSED!", "RESPECT +", "JOB DONE"],
  levelUpHeadline: "RANK UP",
  failHeadline: ["WASTED", "BUSTED", "MISSION FAILED"],
  emptyBoard: "No missions on the map. Hit the phone and pick up a job.",
  newMissionCta: "New Mission",
  completeCta: "Complete",
  streakLabel: "Wanted Level",
  nav: { board: "Map", stats: "Stats", settings: "Options" },
};
