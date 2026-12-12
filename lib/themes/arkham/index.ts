import type { Theme } from "../types";
import { arkhamCopy } from "./copy";
import { arkhamSounds } from "./sounds";
import { ArkhamBanner } from "./Banner";
import { ArkhamBackground } from "./Background";

export const arkhamTheme: Theme = {
  id: "arkham",
  name: "Gotham Protocol",
  description: "Rain-slicked navy, detective-vision cyan, WayneTech HUD.",
  fontClass: "theme-font-arkham",
  tokens: {
    "--bg": "#05080f",
    "--bg-elev": "#0b1220",
    "--bg-elev-2": "#111b2d",
    "--fg": "#dbe9f7",
    "--fg-muted": "#7f93ab",
    "--accent": "#17b4ff",
    "--accent-fg": "#031018",
    "--success": "#17b4ff",
    "--warn": "#ff8a2a",
    "--danger": "#ff4d3d",
    "--border": "#1a2a44",
    "--radius": "2px",
    "--radius-lg": "2px",
    "--panel-shadow": "inset 0 0 0 1px rgba(23,180,255,.25), 0 0 18px rgba(23,180,255,.08)",
    "--heading-transform": "uppercase",
    "--heading-tracking": "0.18em",
  },
  copy: arkhamCopy,
  sounds: arkhamSounds,
  components: { MissionBanner: ArkhamBanner, Background: ArkhamBackground },
};
