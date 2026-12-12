"use client";

import { useRef, useState } from "react";
import { useStore, type ExportBundle } from "@/lib/missions/store";
import { useTheme } from "@/lib/themes/ThemeProvider";
import { listThemes } from "@/lib/themes/registry";
import { PageHeader } from "@/components/hud/PageHeader";

export default function SettingsPage() {
  const { theme, play } = useTheme();
  const themeId = useStore((s) => s.themeId);
  const setTheme = useStore((s) => s.setTheme);
  const soundOn = useStore((s) => s.soundOn);
  const setSoundOn = useStore((s) => s.setSoundOn);
  const exportData = useStore((s) => s.exportData);
  const importData = useStore((s) => s.importData);
  const resetAll = useStore((s) => s.resetAll);
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  function doExport() {
    const bundle = exportData();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gta-at-home-${bundle.exportedAt.slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg("Save file exported.");
  }

  async function doImport(file: File) {
    try {
      const bundle = JSON.parse(await file.text()) as ExportBundle;
      importData(bundle);
      setMsg(`Imported ${bundle.missions.length} missions and ${bundle.completions.length} completions.`);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Import failed.");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader eyebrow="Options" title={theme.copy.nav.settings} />

      <section className="panel p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-muted">Aesthetic</div>
        <div className="mt-2 flex flex-col gap-2">
          {listThemes().map((t) => (
            <button
              key={t.id}
              type="button"
              className="flex items-center justify-between rounded-panel border p-3 text-left"
              style={{
                borderColor: t.id === themeId ? "var(--accent)" : "var(--border)",
                background: t.id === themeId ? "var(--bg-elev-2)" : "transparent",
              }}
              onClick={() => {
                setTheme(t.id);
                setTimeout(() => play("tap"), 0);
              }}
              aria-pressed={t.id === themeId}
            >
              <div>
                <div className="font-heading text-xl">{t.name}</div>
                <div className="text-sm text-muted">{t.description}</div>
              </div>
              <div className="flex gap-1" aria-hidden>
                {["--bg-elev-2", "--accent", "--fg"].map((k) => (
                  <span key={k} className="h-5 w-5 rounded-full border border-black/40" style={{ background: t.tokens[k] }} />
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="panel flex items-center justify-between p-4">
        <div>
          <div className="font-heading text-xl">Sound cues</div>
          <div className="text-sm text-muted">Mission-complete and rank-up stingers</div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={soundOn}
          className="chip"
          data-on={soundOn}
          onClick={() => {
            setSoundOn(!soundOn);
            if (!soundOn) setTimeout(() => play("complete"), 0);
          }}
        >
          {soundOn ? "On" : "Off"}
        </button>
      </section>

      <section className="panel flex flex-col gap-2 p-4">
        <div className="font-heading text-xl">Save data</div>
        <p className="text-sm text-muted">Everything lives on this device. Export a save file to back up or move to another device.</p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost flex-1" onClick={doExport}>
            Export
          </button>
          <button type="button" className="btn btn-ghost flex-1" onClick={() => fileRef.current?.click()}>
            Import
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void doImport(f);
              e.target.value = "";
            }}
          />
        </div>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => {
            if (confirm("Wipe all missions and history on this device?")) {
              resetAll();
              setMsg("Save data wiped.");
            }
          }}
        >
          Reset everything
        </button>
        {msg && <p className="text-sm text-muted">{msg}</p>}
      </section>
    </div>
  );
}
