"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import type { BannerProps } from "../types";
import { arkhamCopy } from "./copy";
import { pick } from "../copy";

export function ArkhamBanner({ mission, reward, onDone }: BannerProps) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setOpen(false), 2600);
    return () => clearTimeout(t);
  }, []);
  const headline = reward.leveledUp ? arkhamCopy.levelUpHeadline : pick(arkhamCopy.completeHeadline, mission.id + reward.xp);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ background: "radial-gradient(circle at center, rgba(0,180,255,.25), rgba(2,6,14,.92) 70%)" }}
          />
          <motion.div
            className="relative mx-6 w-full max-w-sm border px-6 py-6 text-center"
            style={{
              borderColor: "var(--accent)",
              background: "rgba(4,10,20,.85)",
              boxShadow: "0 0 40px rgba(0,180,255,.35), inset 0 0 20px rgba(0,180,255,.15)",
              clipPath: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
            }}
            initial={{ scaleX: 0.05, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
          >
            <div className="text-[10px] uppercase tracking-[0.35em]" style={{ color: "var(--accent)" }}>
              WayneTech // Case Report
            </div>
            <motion.div
              className="mt-2 font-heading text-[clamp(1.75rem,9vw,2.75rem)] leading-tight uppercase tracking-widest"
              style={{ color: "var(--fg)", textShadow: "0 0 12px rgba(0,180,255,.8)" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {headline}
            </motion.div>
            <motion.div
              className="mt-3 font-mono text-lg"
              style={{ color: "var(--warn)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              +{arkhamCopy.formatReward(reward.xp)}
              {reward.multiplier > 1 && <span className="ml-2 text-sm opacity-80">combo ×{reward.multiplier.toFixed(1)}</span>}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
