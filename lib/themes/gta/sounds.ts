import { noise, tone } from "../audio";
import type { ThemeSounds } from "../types";

export const gtaSounds: ThemeSounds = {
  // Rising brass-ish fanfare
  complete: (ctx) => {
    tone(ctx, { freq: 261.6, duration: 0.18, type: "sawtooth", gain: 0.06 });
    tone(ctx, { freq: 329.6, start: 0.15, duration: 0.18, type: "sawtooth", gain: 0.06 });
    tone(ctx, { freq: 392.0, start: 0.3, duration: 0.18, type: "sawtooth", gain: 0.06 });
    tone(ctx, { freq: 523.3, start: 0.45, duration: 0.5, type: "sawtooth", gain: 0.08 });
    tone(ctx, { freq: 261.6, start: 0.45, duration: 0.5, type: "triangle", gain: 0.05 });
  },
  levelUp: (ctx) => {
    for (let i = 0; i < 6; i++) tone(ctx, { freq: 440 * Math.pow(1.2, i), start: i * 0.08, duration: 0.12, type: "square", gain: 0.05 });
    tone(ctx, { freq: 880, start: 0.5, duration: 0.6, type: "sawtooth", gain: 0.07 });
  },
  tap: (ctx) => {
    noise(ctx, { duration: 0.05, gain: 0.04, lowpass: 3000 });
    tone(ctx, { freq: 180, duration: 0.05, type: "square", gain: 0.04 });
  },
};
