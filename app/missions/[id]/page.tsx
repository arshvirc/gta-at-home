"use client";

import { Suspense, use } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/missions/store";
import { completionsFor } from "@/lib/missions/scheduler";
import { useTheme } from "@/lib/themes/ThemeProvider";
import { MissionForm } from "@/components/missions/MissionForm";
import { PageHeader } from "@/components/hud/PageHeader";

export default function MissionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <MissionDetail params={params} />
    </Suspense>
  );
}

function MissionDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { theme, play } = useTheme();
  const mission = useStore((s) => s.missions.find((m) => m.id === id));
  const completions = useStore((s) => s.completions);
  const updateMission = useStore((s) => s.updateMission);
  const archiveMission = useStore((s) => s.archiveMission);
  const deleteMission = useStore((s) => s.deleteMission);
  const undoCompletion = useStore((s) => s.undoCompletion);

  if (!mission) {
    return <div className="panel p-6 text-center text-muted">That {theme.copy.missionNoun.toLowerCase()} no longer exists.</div>;
  }
  const history = completionsFor(mission, completions).reverse();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow={`Edit ${theme.copy.missionNoun}`} title={mission.title} />
      <MissionForm
        initial={{ title: mission.title, notes: mission.notes, difficulty: mission.difficulty, recurrence: mission.recurrence }}
        submitLabel="Save"
        onSubmit={(input) => {
          updateMission(mission.id, input);
          router.push("/");
        }}
      />

      <section className="panel p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-muted">History</div>
        {history.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Never completed yet.</p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2">
            {history.slice(0, 20).map((c) => (
              <li key={c.id} className="flex items-center justify-between text-sm">
                <span>{new Date(c.completedAt).toLocaleString()}</span>
                <span className="flex items-center gap-3">
                  <span className="font-mono">{theme.copy.formatReward(c.xp)}</span>
                  <button type="button" className="text-xs uppercase tracking-widest text-muted underline" onClick={() => undoCompletion(c.id)}>
                    undo
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex gap-2">
        <button
          type="button"
          className="btn btn-ghost flex-1"
          onClick={() => {
            play("tap");
            archiveMission(mission.id, !mission.archived);
            router.push("/");
          }}
        >
          {mission.archived ? "Reactivate" : "Retire"}
        </button>
        <button
          type="button"
          className="btn btn-danger flex-1"
          onClick={() => {
            if (!confirm(`Delete "${mission.title}" and its history?`)) return;
            deleteMission(mission.id);
            router.push("/");
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
