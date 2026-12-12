"use client";

import { create } from "zustand";
import { persist, createJSONStorage, type StateStorage } from "zustand/middleware";
import { get as idbGet, set as idbSet, del as idbDel } from "idb-keyval";
import type { Completion, Difficulty, Mission, Recurrence, Reward } from "./types";
import { levelForXp, rewardXp, streakMultiplier } from "./rewards";
import { streakAfterCompletion } from "./scheduler";
import { newId } from "./id";
import { seedMissions } from "./seed";

const isBrowser = typeof window !== "undefined" && typeof indexedDB !== "undefined";

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const idbStorage: StateStorage = {
  getItem: async (name) => (await idbGet<string>(name)) ?? null,
  setItem: async (name, value) => {
    await idbSet(name, value);
  },
  removeItem: async (name) => {
    await idbDel(name);
  },
};

export interface MissionInput {
  title: string;
  notes?: string;
  difficulty: Difficulty;
  recurrence: Recurrence;
}

export interface ExportBundle {
  version: 1;
  exportedAt: string;
  missions: Mission[];
  completions: Completion[];
  themeId: string;
  soundOn: boolean;
}

interface State {
  hydrated: boolean;
  seeded: boolean;
  missions: Mission[];
  completions: Completion[];
  themeId: string;
  soundOn: boolean;
  lastReward: (Reward & { missionId: string; at: number }) | null;

  addMission: (input: MissionInput) => Mission;
  updateMission: (id: string, patch: Partial<MissionInput>) => void;
  archiveMission: (id: string, archived?: boolean) => void;
  deleteMission: (id: string) => void;
  completeMission: (id: string, now?: Date) => Reward | null;
  undoCompletion: (completionId: string) => void;
  setTheme: (themeId: string) => void;
  setSoundOn: (on: boolean) => void;
  clearReward: () => void;
  exportData: () => ExportBundle;
  importData: (bundle: ExportBundle) => void;
  resetAll: () => void;
  ensureSeeded: () => void;
}

export const totalXp = (completions: Completion[]) => completions.reduce((s, c) => s + c.xp, 0);

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      hydrated: false,
      seeded: false,
      missions: [],
      completions: [],
      themeId: "gta",
      soundOn: true,
      lastReward: null,

      addMission: (input) => {
        const mission: Mission = {
          id: newId(),
          title: input.title.trim(),
          notes: input.notes?.trim() || undefined,
          difficulty: input.difficulty,
          recurrence: input.recurrence,
          createdAt: new Date().toISOString(),
          archived: false,
        };
        set((s) => ({ missions: [...s.missions, mission] }));
        return mission;
      },

      updateMission: (id, patch) =>
        set((s) => ({
          missions: s.missions.map((m) => (m.id === id ? { ...m, ...patch, title: (patch.title ?? m.title).trim() } : m)),
        })),

      archiveMission: (id, archived = true) =>
        set((s) => ({ missions: s.missions.map((m) => (m.id === id ? { ...m, archived } : m)) })),

      deleteMission: (id) =>
        set((s) => ({
          missions: s.missions.filter((m) => m.id !== id),
          completions: s.completions.filter((c) => c.missionId !== id),
        })),

      completeMission: (id, now = new Date()) => {
        const s = get();
        const mission = s.missions.find((m) => m.id === id);
        if (!mission) return null;
        const streak = streakAfterCompletion(s.completions, now);
        const xp = rewardXp(mission.difficulty, streak);
        const before = levelForXp(totalXp(s.completions));
        const completion: Completion = { id: newId(), missionId: id, completedAt: now.toISOString(), xp };
        const after = levelForXp(totalXp(s.completions) + xp);
        const reward: Reward = { xp, multiplier: streakMultiplier(streak), leveledUp: after > before, level: after };
        set({ completions: [...s.completions, completion], lastReward: { ...reward, missionId: id, at: Date.now() } });
        return reward;
      },

      undoCompletion: (completionId) =>
        set((s) => ({ completions: s.completions.filter((c) => c.id !== completionId) })),

      setTheme: (themeId) => set({ themeId }),
      setSoundOn: (soundOn) => set({ soundOn }),
      clearReward: () => set({ lastReward: null }),

      exportData: () => {
        const s = get();
        return {
          version: 1,
          exportedAt: new Date().toISOString(),
          missions: s.missions,
          completions: s.completions,
          themeId: s.themeId,
          soundOn: s.soundOn,
        };
      },

      importData: (bundle) => {
        if (!bundle || bundle.version !== 1 || !Array.isArray(bundle.missions) || !Array.isArray(bundle.completions)) {
          throw new Error("Unrecognised save file");
        }
        set({
          missions: bundle.missions,
          completions: bundle.completions,
          themeId: bundle.themeId ?? get().themeId,
          soundOn: bundle.soundOn ?? get().soundOn,
          seeded: true,
        });
      },

      resetAll: () => set({ missions: [], completions: [], lastReward: null, seeded: true }),

      ensureSeeded: () => {
        const s = get();
        if (s.seeded) return;
        set({ seeded: true, missions: s.missions.length ? s.missions : seedMissions() });
      },
    }),
    {
      name: "gta-at-home",
      storage: createJSONStorage(() => (isBrowser ? idbStorage : noopStorage)),
      skipHydration: !isBrowser,
      partialize: (s) => ({
        seeded: s.seeded,
        missions: s.missions,
        completions: s.completions,
        themeId: s.themeId,
        soundOn: s.soundOn,
      }),
      onRehydrateStorage: () => (state) => {
        state?.ensureSeeded();
        useStore.setState({ hydrated: true });
      },
    },
  ),
);
