# STEPHON

**Your steps. Their happiness.** — a walking-powered virtual pet by **Tiny Mana Studios**.

Walk in real life, and your little companion hatches, cheers up, evolves and
decorates its home. Taking care of yourself also takes care of your Gotchi.

## Play the vertical slice

```bash
npm install
npm run dev        # http://localhost:5173
```

The first playable milestone: hatch a Gotchi, simulate walking, watch its
happiness change across all eight moods, explore the activity dashboard, and
come back later with progress saved. Steps are **simulated** in the browser
(a browser can't read Apple Health) — use the *Test controls* panel on HOME:
walk, add steps, jump to the next day, or seed a year of history.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with simulated steps |
| `npm test` | Domain unit tests (moods, hatching, coins, stats, milestones) |
| `npm run build` | Production PWA build → `dist/` |
| `npm run build:preview` | One self-contained `index.html` demo → `dist-preview/` |

### Online accounts (optional)

Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY`, then apply `supabase/migrations/` to the project.
Without them the game uses a local guest save.

## Docs

| | |
|---|---|
| [GAME_DESIGN.md](docs/GAME_DESIGN.md) | Mechanics, moods, evolution, stats definitions |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Layers, step providers, sync/reconciliation |
| [DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md) | Supabase tables, RPCs, row-level security |
| [ROADMAP.md](docs/ROADMAP.md) | Phases 1–6 and status |
| [ASSET_REQUIREMENTS.md](docs/ASSET_REQUIREMENTS.md) | Art and audio needed (all current creature art is placeholder) |
| [DECISIONS.md](docs/DECISIONS.md) | Approved rules, open decisions awaiting the creative director, risks |

## Layout

```
src/domain      pure game rules (no React, fully unit-tested)
src/providers   step providers: simulated, HealthKit (Phase 5), Health Connect (later)
src/data        save repositories: localStorage, Supabase
src/game        store, clock, placeholder chiptune SFX
src/ui          screens, components, placeholder pixel sprites
supabase/       SQL migrations with RLS
```
