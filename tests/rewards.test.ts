import { describe, expect, it } from "vitest";
import { levelForXp, levelProgress, rewardXp, streakMultiplier, xpForLevel } from "@/lib/missions/rewards";

describe("levels", () => {
  it("starts at level 1", () => {
    expect(levelForXp(0)).toBe(1);
    expect(levelForXp(49)).toBe(1);
  });
  it("reaches level 2 at 50xp and level 3 at 200xp", () => {
    expect(levelForXp(50)).toBe(2);
    expect(levelForXp(199)).toBe(2);
    expect(levelForXp(200)).toBe(3);
  });
  it("xpForLevel is the inverse threshold", () => {
    for (let l = 1; l < 12; l++) {
      expect(levelForXp(xpForLevel(l))).toBe(l);
      expect(levelForXp(xpForLevel(l) - 1)).toBe(Math.max(1, l - 1));
    }
  });
  it("progress is 0..1 within a level", () => {
    expect(levelProgress(0)).toBe(0);
    expect(levelProgress(25)).toBeCloseTo(0.5);
    expect(levelProgress(50)).toBe(0);
  });
});

describe("streak multiplier", () => {
  it("is 1x for day 0 and 1", () => {
    expect(streakMultiplier(0)).toBe(1);
    expect(streakMultiplier(1)).toBe(1);
  });
  it("adds 10% per day and caps at 2x", () => {
    expect(streakMultiplier(2)).toBe(1.1);
    expect(streakMultiplier(5)).toBe(1.4);
    expect(streakMultiplier(50)).toBe(2);
  });
  it("applies to reward xp", () => {
    expect(rewardXp("easy", 1)).toBe(10);
    expect(rewardXp("boss", 11)).toBe(200);
    expect(rewardXp("medium", 3)).toBe(30);
  });
});
