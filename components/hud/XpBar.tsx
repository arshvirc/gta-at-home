"use client";

import { motion } from "motion/react";
import { levelForXp, levelProgress, xpForLevel } from "@/lib/missions/rewards";
import { useTheme } from "@/lib/themes/ThemeProvider";
import { rankName } from "@/lib/themes/copy";

export function XpBar({ xp }: { xp: number }) {
  const { theme } = useTheme();
  const level = levelForXp(xp);
  const progress = levelProgress(xp);
  const next = xpForLevel(level + 1);
  return (
    <div className="panel p-4">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted">Rank {level}</div>
          <div className="font-heading text-2xl leading-tight">{rankName(theme, level)}</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted">{theme.copy.rewardNoun}</div>
          <div className="font-mono text-lg">{theme.copy.formatReward(xp)}</div>
        </div>
      </div>
      <div className="mt-3 h-3 w-full overflow-hidden rounded-panel bg-elev-2 border border-line">
        <motion.div
          className="h-full"
          style={{ background: "var(--accent)" }}
          initial={false}
          animate={{ width: `${Math.round(progress * 100)}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
      <div className="mt-1 flex justify-between font-mono text-[11px] text-muted">
        <span>{xp} xp</span>
        <span>next rank at {next} xp</span>
      </div>
    </div>
  );
}
