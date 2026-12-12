import { describe, expect, it } from "vitest";
import { THEMES } from "@/lib/themes/registry";
import { missionBrief, rankName } from "@/lib/themes/copy";
import { DIFFICULTIES, type Mission } from "@/lib/missions/types";

const REQUIRED_TOKENS = ["--bg", "--bg-elev", "--bg-elev-2", "--fg", "--fg-muted", "--accent", "--accent-fg", "--success", "--danger", "--border", "--radius"];

describe.each(THEMES.map((t) => [t.id, t] as const))("theme %s", (_id, theme) => {
  it("defines every required token", () => {
    for (const k of REQUIRED_TOKENS) expect(theme.tokens[k], k).toBeTruthy();
  });
  it("has {chore} in every brief template", () => {
    for (const d of DIFFICULTIES) {
      expect(theme.copy.briefTemplates[d].length).toBeGreaterThan(0);
      for (const t of theme.copy.briefTemplates[d]) expect(t).toContain("{chore}");
    }
  });
  it("renders a brief deterministically", () => {
    const m: Mission = { id: "x", title: "Mop the Floor", difficulty: "hard", recurrence: { kind: "daily" }, createdAt: "", archived: false };
    const a = missionBrief(theme, m);
    expect(a).toContain("mop the floor");
    expect(missionBrief(theme, m)).toBe(a);
  });
  it("clamps rank names", () => {
    expect(rankName(theme, 1)).toBe(theme.copy.rankNames[0]);
    expect(rankName(theme, 999)).toBe(theme.copy.rankNames.at(-1));
  });
});
