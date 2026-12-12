"use client";

import { Suspense, type ReactNode } from "react";
import { useStore } from "@/lib/missions/store";
import { BottomNav } from "./BottomNav";
import { RegisterSW } from "./RegisterSW";
import { RewardOverlay } from "./RewardOverlay";

export function AppShell({ children }: { children: ReactNode }) {
  const hydrated = useStore((s) => s.hydrated);
  return (
    <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col">
      <RegisterSW />
      <main className="flex-1 px-4 pb-28 pt-[max(1rem,env(safe-area-inset-top))]">
        {hydrated ? children : <Loading />}
      </main>
      <Suspense fallback={null}>
        <BottomNav />
      </Suspense>
      <RewardOverlay />
    </div>
  );
}

function Loading() {
  return (
    <div className="flex h-[60dvh] items-center justify-center">
      <div className="font-heading text-2xl text-muted animate-pulse">Loading…</div>
    </div>
  );
}
