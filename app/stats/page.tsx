"use client";

import { useStore, totalXp } from "@/lib/missions/store";
import { currentStreak, dayKey, startOfDay } from "@/lib/missions/scheduler";
import { useTheme } from "@/lib/themes/ThemeProvider";
import { XpBar } from "@/components/hud/XpBar";
import { Streak } from "@/components/hud/Streak";
import { PageHeader } from "@/components/hud/PageHeader";

export default function StatsPage() {
  const { theme } = useTheme();
  const missions = useStore((s) => s.missions);
  const completions = useStore((s) => s.completions);
  const now = new Date();
  const xp = totalXp(completions);
  const streak = currentStreak(completions, now);

  // Last 28 days activity grid
  const counts = new Map<string, number>();
  for (const c of completions) {
    const k = dayKey(new Date(c.completedAt));
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const days = Array.from({ length: 28 }, (_, i) => {
    const d = new Date(startOfDay(now).getTime() - (27 - i) * 86_400_000);
    return { key: dayKey(d), count: counts.get(dayKey(d)) ?? 0 };
  });
  const max = Math.max(1, ...days.map((d) => d.count));

  const byMission = missions
    .map((m) => ({ m, n: completions.filter((c) => c.missionId === m.id).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-4">
      <PageHeader eyebrow="Player profile" title={theme.copy.nav.stats} />
      <XpBar xp={xp} />
      <Streak days={streak} />

      <section className="panel p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-muted">Last 28 days</div>
        <div className="mt-3 grid grid-cols-7 gap-1">
          {days.map((d) => (
            <div
              key={d.key}
              title={`${d.key}: ${d.count}`}
              className="aspect-square rounded-panel border border-line"
              style={{
                background: d.count ? "var(--accent)" : "var(--bg-elev-2)",
                opacity: d.count ? 0.35 + 0.65 * (d.count / max) : 1,
              }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[11px] text-muted">
          <span>{completions.length} total completions</span>
          <span>{missions.filter((m) => !m.archived).length} active</span>
        </div>
      </section>

      {byMission.length > 0 && (
        <section className="panel p-4">
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted">Most completed</div>
          <ul className="mt-2 flex flex-col gap-2">
            {byMission.map(({ m, n }) => (
              <li key={m.id} className="flex items-center justify-between">
                <span className="font-heading text-lg">{m.title}</span>
                <span className="font-mono text-sm text-muted">×{n}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
