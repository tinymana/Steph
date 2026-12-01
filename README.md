# STEPHON

**10,000 steps? Cute.** — a fitness tracker with an attitude problem, by **Tiny Mana Studios**.

You carry Stephon, an outrageously confident, judgmental fitness bro, inside a
1990s LCD keychain. He watches your real walking, roasts the numbers, takes
credit for your wins, and gets more muscular, smug and sunglasses-equipped the
more you walk. He is not your virtual pet. You are his disappointing personal project.

## Play the prototype

```bash
npm install
npm run dev        # http://localhost:5173
```

First playable milestone: simulate **0 → 20,000 steps** and watch Stephon go
through all eight moods (Disgusted → Ascended Chad). Use the floating **WALK**
button or the test controls under the device. Tap his face to poke him;
buttons **A** talk, **B** poke, **C** rest day.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server, simulated steps |
| `npm test` | Domain tests: tiers, ranks, trophies, stats, dialogue safety |
| `npm run build` | Production PWA build → `dist/` |
| `npm run build:preview` | Single self-contained `index.html` demo → `dist-preview/` |
| `npx vite-node scripts/export-voice-script.ts` | Regenerate `docs/VOICE_SCRIPT.csv` |

### Run on an iPhone
See [docs/IOS_SETUP.md](docs/IOS_SETUP.md): `npm install && npm run ios`, pick your team in Xcode, press Run.
Inside the iOS app Stephon reads real steps from Apple Health; in a browser steps are simulated.

### Voice lines (ElevenLabs or similar)
`docs/VOICE_SCRIPT.csv` lists every line without live numbers, with an ID,
mood, step range and delivery note. Save each recording as
`public/voice/<id>.mp3` and add the ID to `public/voice/manifest.json`; the app
plays it whenever Stephon says that line.

### Online accounts (optional)
Copy `.env.example` to `.env.local`, set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY`, and apply `supabase/migrations/`. Without them the
game uses a local guest save.

## Docs

| | |
|---|---|
| [GAME_DESIGN](docs/GAME_DESIGN.md) | Moods, device, stats definitions, leagues, Hall of Chad |
| [STEPHON_PERSONALITY](docs/STEPHON_PERSONALITY.md) | Voice bible, intensity, safety overrides, Claude prompt |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Layers, rendering, dialogue engine, providers, AI |
| [DATABASE_SCHEMA](docs/DATABASE_SCHEMA.md) | Supabase tables, RPCs, RLS |
| [SMS_ARCHITECTURE](docs/SMS_ARCHITECTURE.md) | Messaging: push + in-app chat + email (approved), SMS later |
| [HEALTHKIT_INTEGRATION](docs/HEALTHKIT_INTEGRATION.md) | Native steps, background delivery, integrity policy |
| [PRIVACY_AND_SECURITY](docs/PRIVACY_AND_SECURITY.md) | Data held, processors, controls, compliance |
| [OPERATING_COSTS](docs/OPERATING_COSTS.md) | Unit prices, per-subscriber margin, allowances |
| [ROADMAP](docs/ROADMAP.md) | Phases 1–7 |
| [ASSET_REQUIREMENTS](docs/ASSET_REQUIREMENTS.md) | Art, LCD specs, shells, audio |
| [DECISIONS](docs/DECISIONS.md) | Approved rules, open decisions, risks |
