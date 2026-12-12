import type { Theme } from "./types";
import { gtaTheme } from "./gta";
import { arkhamTheme } from "./arkham";

/** Add a theme: create a folder like ./gta and register it here. */
export const THEMES: Theme[] = [gtaTheme, arkhamTheme];

export const DEFAULT_THEME_ID = gtaTheme.id;

export function getTheme(id: string | undefined): Theme {
  return THEMES.find((t) => t.id === id) ?? gtaTheme;
}

export function listThemes(): Theme[] {
  return THEMES;
}
