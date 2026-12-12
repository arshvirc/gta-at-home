import { describe, expect, it } from "vitest";
import { currentStreak, missionStatus, streakAfterCompletion } from "@/lib/missions/scheduler";
import type { Completion, Mission } from "@/lib/missions/types";

// Wednesday 2026-12-09 at noon local time
const NOW = new Date(2026, 11, 9, 12, 0, 0);
const daysAgo = (n: number, hour = 10) => new Date(2026, 11, 9 - n, hour, 0, 0);

function mission(over: Partial<Mission> = {}): Mission {
  return {
    id: "m1",
    title: "Dishes",
    difficulty: "easy",
    recurrence: { kind: "daily" },
    createdAt: daysAgo(10).toISOString(),
    archived: false,
    ...over,
  };
}
function done(missionId: string, at: Date, xp = 10): Completion {
  return { id: `${missionId}-${at.getTime()}`, missionId, completedAt: at.toISOString(), xp };
}

describe("missionStatus", () => {
  it("daily: due today, done once completed today", () => {
    const m = mission();
    expect(missionStatus(m, [], NOW)).toBe("due");
    expect(missionStatus(m, [done("m1", daysAgo(0))], NOW)).toBe("done");
  });
  it("daily: yesterday's completion does not count for today", () => {
    expect(missionStatus(mission(), [done("m1", daysAgo(1))], NOW)).toBe("due");
  });
  it("once: due on creation day, overdue after, done when completed", () => {
    const fresh = mission({ recurrence: { kind: "once" }, createdAt: daysAgo(0, 8).toISOString() });
    expect(missionStatus(fresh, [], NOW)).toBe("due");
    const old = mission({ recurrence: { kind: "once" }, createdAt: daysAgo(3).toISOString() });
    expect(missionStatus(old, [], NOW)).toBe("overdue");
    expect(missionStatus(old, [done("m1", daysAgo(1))], NOW)).toBe("done");
  });
  it("weekly: due on scheduled day, upcoming otherwise, overdue if last slot missed", () => {
    const wed = mission({ recurrence: { kind: "weekly", days: [3] } });
    expect(missionStatus(wed, [], NOW)).toBe("due");
    const mon = mission({ recurrence: { kind: "weekly", days: [1] } });
    expect(missionStatus(mon, [], NOW)).toBe("overdue"); // Monday was missed
    expect(missionStatus(mon, [done("m1", daysAgo(2))], NOW)).toBe("upcoming"); // Monday done
    const fri = mission({ recurrence: { kind: "weekly", days: [5] } });
    expect(missionStatus(fri, [], NOW)).toBe("overdue"); // created Nov 29, Fri Dec 4 was missed
  });
  it("weekly: missed slot before creation is not overdue", () => {
    const mon = mission({ recurrence: { kind: "weekly", days: [1] }, createdAt: daysAgo(1).toISOString() });
    expect(missionStatus(mon, [], NOW)).toBe("upcoming");
  });
  it("archived is retired", () => {
    expect(missionStatus(mission({ archived: true }), [], NOW)).toBe("retired");
  });
});

describe("streaks", () => {
  it("is 0 with no completions", () => {
    expect(currentStreak([], NOW)).toBe(0);
  });
  it("counts consecutive days ending today", () => {
    const cs = [done("a", daysAgo(0)), done("b", daysAgo(1)), done("a", daysAgo(2))];
    expect(currentStreak(cs, NOW)).toBe(3);
  });
  it("survives when today is not done yet (ending yesterday)", () => {
    const cs = [done("a", daysAgo(1)), done("a", daysAgo(2))];
    expect(currentStreak(cs, NOW)).toBe(2);
    expect(streakAfterCompletion(cs, NOW)).toBe(3);
  });
  it("breaks on a gap", () => {
    const cs = [done("a", daysAgo(0)), done("a", daysAgo(2))];
    expect(currentStreak(cs, NOW)).toBe(1);
  });
  it("is 0 if last completion was 2+ days ago", () => {
    expect(currentStreak([done("a", daysAgo(2))], NOW)).toBe(0);
    expect(streakAfterCompletion([done("a", daysAgo(2))], NOW)).toBe(1);
  });
  it("multiple completions on one day count once", () => {
    const cs = [done("a", daysAgo(0, 9)), done("b", daysAgo(0, 18))];
    expect(currentStreak(cs, NOW)).toBe(1);
    expect(streakAfterCompletion(cs, NOW)).toBe(1);
  });
});
