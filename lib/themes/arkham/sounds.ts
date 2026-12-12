import { noise, tone } from "../audio";
import type { ThemeSounds } from "../types";

export const arkhamSounds: ThemeSounds = {
  // Low electronic swell then a bright detective-mode chirp
  complete: (ctx) => {
    tone(ctx, { freq: 110, duration: 0.7, type: "sawtooth", gain: 0.06, slideTo: 165 });
    noise(ctx, { duration: 0.35, gain: 0.03, lowpass: 600 });
    tone(ctx, { freq: 1200, start: 0.35, duration: 0.12, type: "sine", gain: 0.06 });
    tone(ctx, { freq: 1800, start: 0.47, duration: 0.25, type: "sine", gain: 0.07 });
  },
  levelUp: (ctx) => {
    tone(ctx, { freq: 80, duration: 1.2, type: "sawtooth", gain: 0.07, slideTo: 240 });
    for (let i = 0; i < 4; i++) tone(ctx, { freq: 900 + i * 300, start: 0.3 + i * 0.1, duration: 0.2, type: "sine", gain: 0.06 });
  },
  tap: (ctx) => {
    tone(ctx, { freq: 1400, duration: 0.04, type: "sine", gain: 0.04 });
  },
};
