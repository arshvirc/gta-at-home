"use client";

import { useRouter } from "next/navigation";
import { useStore } from "@/lib/missions/store";
import { useTheme } from "@/lib/themes/ThemeProvider";
import { MissionForm } from "@/components/missions/MissionForm";
import { PageHeader } from "@/components/hud/PageHeader";

export default function NewMissionPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const addMission = useStore((s) => s.addMission);
  return (
    <div>
      <PageHeader eyebrow="Briefing" title={theme.copy.newMissionCta} />
      <MissionForm
        submitLabel={`Add ${theme.copy.missionNoun}`}
        onSubmit={(input) => {
          addMission(input);
          router.push("/");
        }}
      />
    </div>
  );
}
