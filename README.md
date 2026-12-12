# GTA at Home

Chores as video-game missions. Every chore becomes a mission with a brief, a difficulty, a reward and a recurrence. The whole UI is skinned by a swappable **theme** that borrows the *aesthetic* of a game: palette, type, HUD layout, the mission-complete flourish, sound cues and flavour copy.

Themes are original homages. No ripped assets, logos or trademarks.

## Themes in v1

| id | name | vibe |
|---|---|---|
| `gta` | Los Santos | black / white / gold, "MISSION PASSED!", cash counter, wanted stars for streaks |
| `arkham` | Gotham Protocol | navy, detective-vision cyan, WayneTech panels, scanlines, "CASE CLOSED" |

Switch live from **Settings**. Nothing reloads.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind v4 · Zustand persisted to IndexedDB · Motion · Web Audio (synthesised cues, no audio files) · installable PWA with a hand-rolled service worker · Vitest.

Single user, local only. There is no backend and no account. Export / import a JSON save file from Settings to move between devices.

## Run it

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm test       # scheduler, rewards and theme-contract tests
pnpm build
```

## Add a theme

1. Copy `lib/themes/gta/` to `lib/themes/<id>/`.
2. Fill in `tokens` (CSS variables), `copy` (nouns, rank names, brief templates with `{chore}`, headlines), `sounds` (three Web Audio cues) and a `MissionBanner` component. `Background` is optional.
3. Add a `.theme-font-<id>` block in `app/globals.css` and load the fonts in `app/layout.tsx`.
4. Register it in `lib/themes/registry.ts`.

The theme-contract test in `tests/themes.test.ts` will tell you if a token or template is missing.

## How rewards work

- XP by difficulty: easy 10, medium 25, hard 50, boss 100.
- Streak bonus: +10% per consecutive day with at least one completion, capped at 2×.
- Level = `floor(sqrt(xp / 50)) + 1`. Rank names come from the active theme.
- Missing a scheduled day shows the mission as "failed" in the theme's voice. No XP is lost.

## License

MIT
