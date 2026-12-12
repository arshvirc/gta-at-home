import type { Theme } from "../types";
import { gtaCopy } from "./copy";
import { gtaSounds } from "./sounds";
import { GtaBanner } from "./Banner";

export const gtaTheme: Theme = {
  id: "gta",
  name: "Los Santos",
  description: "Black, white and gold. Mission passed, respect earned.",
  fontClass: "theme-font-gta",
  tokens: {
    "--bg": "#0b0b0b",
    "--bg-elev": "#161616",
    "--bg-elev-2": "#202020",
    "--fg": "#f4f1ea",
    "--fg-muted": "#9d9a92",
    "--accent": "#e8b63c",
    "--accent-fg": "#121212",
    "--success": "#59c25a",
    "--danger": "#d64545",
    "--border": "#2d2d2d",
    "--radius": "4px",
    "--radius-lg": "6px",
    "--panel-shadow": "0 2px 0 #000",
    "--heading-transform": "uppercase",
    "--heading-tracking": "0.02em",
  },
  copy: gtaCopy,
  sounds: gtaSounds,
  components: { MissionBanner: GtaBanner },
};
