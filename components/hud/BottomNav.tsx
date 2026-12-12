"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/lib/themes/ThemeProvider";

export function BottomNav() {
  const { theme, play } = useTheme();
  const path = usePathname();
  const items = [
    { href: "/", label: theme.copy.nav.board, icon: MapIcon },
    { href: "/stats", label: theme.copy.nav.stats, icon: StatsIcon },
    { href: "/settings", label: theme.copy.nav.settings, icon: GearIcon },
  ] as const;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line"
      style={{ background: "color-mix(in srgb, var(--bg-elev) 92%, transparent)", backdropFilter: "blur(10px)" }}
    >
      <div className="mx-auto flex max-w-md justify-around pb-[env(safe-area-inset-bottom)]">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? path === "/" || path.startsWith("/missions") : path.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => play("tap")}
              className="flex min-w-20 flex-col items-center gap-1 py-3 text-[11px] font-bold uppercase tracking-widest"
              style={{ color: active ? "var(--accent)" : "var(--fg-muted)" }}
              aria-current={active ? "page" : undefined}
            >
              <Icon />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function MapIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}
function StatsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  );
}
function GearIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
    </svg>
  );
}
