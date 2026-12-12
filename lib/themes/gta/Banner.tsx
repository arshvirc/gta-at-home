"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import type { BannerProps } from "../types";
import { gtaCopy } from "./copy";
import { pick } from "../copy";

export function GtaBanner({ mission, reward, onDone }: BannerProps) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setOpen(false), 2600);
    return () => clearTimeout(t);
  }, []);
  const headline = reward.leveledUp ? gtaCopy.levelUpHeadline : pick(gtaCopy.completeHeadline, mission.id + reward.xp);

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
            className="absolute inset-0 bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <div className="relative w-full px-6 text-center">
            <motion.div
              className="font-heading text-[clamp(2.75rem,14vw,5rem)] leading-none tracking-wide uppercase"
              style={{ color: "var(--accent)", textShadow: "4px 4px 0 #000, 0 0 30px rgba(0,0,0,.8)" }}
              initial={{ scale: 2.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              {headline}
            </motion.div>
            <motion.div
              className="mt-4 font-heading text-[clamp(1.5rem,7vw,2.5rem)] uppercase"
              style={{ color: "var(--success)", textShadow: "3px 3px 0 #000" }}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              Respect + &nbsp; {gtaCopy.formatReward(reward.xp)}
            </motion.div>
            {reward.multiplier > 1 && (
              <motion.div
                className="mt-2 text-sm uppercase tracking-widest text-white/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Wanted bonus ×{reward.multiplier.toFixed(1)}
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
