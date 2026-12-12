"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useStore } from "@/lib/missions/store";
import { getTheme } from "./registry";
import type { Theme } from "./types";
import { getAudioContext } from "./audio";

interface ThemeCtx {
  theme: Theme;
  play: (cue: keyof Theme["sounds"]) => void;
}

const Ctx = createContext<ThemeCtx | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const themeId = useStore((s) => s.themeId);
  const soundOn = useStore((s) => s.soundOn);
  const theme = getTheme(themeId);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme.id;
    for (const [k, v] of Object.entries(theme.tokens)) root.style.setProperty(k, v);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme.tokens["--bg"]);
    return () => {
      for (const k of Object.keys(theme.tokens)) root.style.removeProperty(k);
    };
  }, [theme]);

  const value = useMemo<ThemeCtx>(
    () => ({
      theme,
      play: (cue) => {
        if (!soundOn) return;
        const ctx = getAudioContext();
        if (ctx) theme.sounds[cue](ctx);
      },
    }),
    [theme, soundOn],
  );

  const Background = theme.components.Background;
  return (
    <Ctx.Provider value={value}>
      <div className={`${theme.fontClass} min-h-dvh`}>
        {Background && <Background />}
        {children}
      </div>
    </Ctx.Provider>
  );
}

export function useTheme(): ThemeCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useTheme must be used inside ThemeProvider");
  return v;
}
