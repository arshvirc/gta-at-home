"use client";

import { useTheme } from "@/lib/themes/ThemeProvider";
import { streakMultiplier } from "@/lib/missions/rewards";

export function Streak({ days }: { days: number }) {
  const { theme } = useTheme();
  const stars = Math.min(5, days);
  return (
    <div className="panel flex items-center justify-between p-4">
      <div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-muted">{theme.copy.streakLabel}</div>
        <div className="font-heading text-2xl leading-tight">
          {days} day{days === 1 ? "" : "s"}
        </div>
      </div>
      <div className="text-right">
        <div aria-hidden className="text-xl leading-none tracking-[0.15em]" style={{ color: "var(--accent)" }}>
          {"★".repeat(stars)}
          <span style={{ color: "var(--border)" }}>{"★".repeat(5 - stars)}</span>
        </div>
        <div className="mt-1 font-mono text-[11px] text-muted">bonus ×{streakMultiplier(days).toFixed(1)}</div>
      </div>
    </div>
  );
}
