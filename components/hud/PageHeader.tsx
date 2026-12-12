import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <header className="mb-4 flex items-end justify-between gap-3">
      <div>
        {eyebrow && <div className="text-[10px] uppercase tracking-[0.3em] text-muted">{eyebrow}</div>}
        <h1 className="font-heading text-4xl leading-none">{title}</h1>
      </div>
      {action}
    </header>
  );
}
