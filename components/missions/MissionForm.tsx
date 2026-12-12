"use client";

import { useState } from "react";
import type { Difficulty, Recurrence } from "@/lib/missions/types";
import { DIFFICULTIES } from "@/lib/missions/types";
import { XP_BY_DIFFICULTY } from "@/lib/missions/rewards";
import type { MissionInput } from "@/lib/missions/store";
import { useTheme } from "@/lib/themes/ThemeProvider";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MissionForm({
  initial,
  onSubmit,
  submitLabel,
}: {
  initial?: MissionInput;
  onSubmit: (input: MissionInput) => void;
  submitLabel: string;
}) {
  const { theme, play } = useTheme();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [difficulty, setDifficulty] = useState<Difficulty>(initial?.difficulty ?? "easy");
  const [kind, setKind] = useState<Recurrence["kind"]>(initial?.recurrence.kind ?? "daily");
  const [days, setDays] = useState<number[]>(initial?.recurrence.kind === "weekly" ? initial.recurrence.days : [1]);

  const recurrence: Recurrence = kind === "weekly" ? { kind, days: [...days].sort() } : { kind };
  const valid = title.trim().length > 0 && (kind !== "weekly" || days.length > 0);

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!valid) return;
        play("tap");
        onSubmit({ title, notes: notes || undefined, difficulty, recurrence });
      }}
    >
      <label className="flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted">{theme.copy.missionNoun} name</span>
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Do the dishes" autoFocus required />
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-[10px] uppercase tracking-[0.3em] text-muted">Difficulty</legend>
        <div className="grid grid-cols-2 gap-2">
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              type="button"
              className="chip justify-between"
              data-on={difficulty === d}
              onClick={() => {
                setDifficulty(d);
                play("tap");
              }}
            >
              <span>{theme.copy.difficultyLabels[d]}</span>
              <span className="font-mono normal-case tracking-normal opacity-80">{theme.copy.formatReward(XP_BY_DIFFICULTY[d])}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-[10px] uppercase tracking-[0.3em] text-muted">Repeats</legend>
        <div className="grid grid-cols-3 gap-2">
          {(["once", "daily", "weekly"] as const).map((k) => (
            <button key={k} type="button" className="chip justify-center" data-on={kind === k} onClick={() => setKind(k)}>
              {k}
            </button>
          ))}
        </div>
        {kind === "weekly" && (
          <div className="mt-1 grid grid-cols-7 gap-1">
            {DAYS.map((label, i) => (
              <button
                key={label}
                type="button"
                className="chip justify-center px-0 text-[11px]"
                data-on={days.includes(i)}
                onClick={() => setDays((ds) => (ds.includes(i) ? ds.filter((x) => x !== i) : [...ds, i]))}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </fieldset>

      <label className="flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted">Notes (optional)</span>
        <textarea className="input min-h-20" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Where the supplies are, what counts as done…" />
      </label>

      <button type="submit" className="btn btn-primary" disabled={!valid}>
        {submitLabel}
      </button>
    </form>
  );
}
