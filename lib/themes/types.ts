import type { ComponentType } from "react";
import type { Difficulty, Mission, Reward } from "@/lib/missions/types";

export interface ThemeCopy {
  /** Short tagline shown under the app name */
  tagline: string;
  missionNoun: string;
  missionNounPlural: string;
  rewardNoun: string; // label for XP
  /** Format the XP number in the theme's currency voice */
  formatReward: (xp: number) => string;
  rankNames: string[]; // index = level - 1, last repeats
  difficultyLabels: Record<Difficulty, string>;
  statusLabels: {
    due: string;
    overdue: string;
    done: string;
    upcoming: string;
    retired: string;
  };
  /** Templates using {chore}. One is chosen deterministically per mission. */
  briefTemplates: Record<Difficulty, string[]>;
  completeHeadline: string[];
  levelUpHeadline: string;
  failHeadline: string[];
  emptyBoard: string;
  newMissionCta: string;
  completeCta: string;
  streakLabel: string;
  nav: { board: string; stats: string; settings: string };
}

export interface ThemeSounds {
  /** Play a short synthesized cue using the given AudioContext */
  complete: (ctx: AudioContext) => void;
  levelUp: (ctx: AudioContext) => void;
  tap: (ctx: AudioContext) => void;
}

export interface BannerProps {
  mission: Mission;
  reward: Reward;
  onDone: () => void;
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  /** CSS custom properties applied on <html data-theme=id> */
  tokens: Record<string, string>;
  /** CSS class names for fonts (from next/font) */
  fontClass: string;
  copy: ThemeCopy;
  sounds: ThemeSounds;
  components: {
    MissionBanner: ComponentType<BannerProps>;
    Background?: ComponentType;
  };
}
