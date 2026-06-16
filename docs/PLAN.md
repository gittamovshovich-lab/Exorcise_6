# Execution Plan
## Two Wands, One War — Video Production Assignment 06

**Author:** Gitta Movshovich  
**Date:** 2026-06-16  
**Methodology:** Vibe Coding with Remotion

---

## Phase 0: Pre-Production (Concept → Script)

### Step 0.1 — Choose Characters and Theme
- **Decision:** Draco Malfoy vs. Ron Weasley
- **Why:** Underexplored pairing — not Harry vs. Draco. The Ron/Draco dynamic is about *class, belonging, and inherited identity* — more thematically rich.
- **Theme:** Ideology is inherited, but identity is chosen.

### Step 0.2 — Define Narrative Structure
- Classic 3-act structure compressed to 60 seconds
- Act 1 (20s) — Establish / Introduce
- Act 2 (25s) — Conflict / Clash
- Act 3 (15s) — Reflection / Resolution
- **Reason for 20-25-15 distribution:** Conflict gets the most screen time (25s) because it is where the emotional core lives.

### Step 0.3 — Write JSON Script
- Structured data first — acts as a "bible" for the Remotion code
- Includes frame counts, animation types, color codes, narration text
- Output: `docs/script.json`

### Step 0.4 — Write Fountain Screenplay
- Full dramatic screenplay to establish dialogue and visual tone
- Ensures the code tells a real story, not just shows animation
- Output: `docs/screenplay.fountain`

---

## Phase 1: Project Setup

### Step 1.1 — Initialize Project Directory
```
Exorcise_6/
├── src/
│   ├── scenes/        ← one file per scene
│   ├── components/    ← reusable UI components
│   ├── utils/         ← animation + color helpers
│   ├── TwoWandsOneWar.tsx  ← main composition
│   ├── Root.tsx       ← registerRoot
│   └── index.ts       ← entry point
├── docs/              ← all documentation artifacts
├── public/            ← static assets
├── out/               ← rendered MP4 goes here
├── package.json
└── tsconfig.json
```

### Step 1.2 — Configure package.json
- `remotion@^4.0.0` dependency
- Script: `"render": "remotion render TwoWandsOneWar out/harry-potter-video.mp4"`
- TypeScript configured in strict mode

---

## Phase 2: Component Development

### Step 2.1 — Build Shared Animation Utilities (`src/utils/animations.ts`)
- `fadeIn`, `fadeOut` — standard opacity transitions
- `slideUpY` — text entrance from below
- `scaleIn` — subtle scale entrance
- `slowZoom` — camera push simulation
- `slamIn` — impact word entrance (Easing.back)
- `craneUp` — crane shot simulation
- `typewriterProgress` — character-by-character text reveal

### Step 2.2 — Define Color System (`src/utils/colors.ts`)
- Slytherin palette (5 values)
- Gryffindor palette (5 values)
- Neutral/background palette
- Typography font stacks

### Step 2.3 — Build Reusable UI Components
| Component | Purpose |
|-----------|---------|
| `CinematicTitle` | Large two-line animated title card |
| `Subtitle` | Narration/dialogue subtitle at bottom |
| `ImpactWord` | Single word slam-in animation |
| `TypewriterText` | Character dialogue with typing effect |

### Step 2.4 — Build Scene Components
| Scene | File | Duration | Technique |
|-------|------|----------|-----------|
| Opening | `SceneOpening.tsx` | 20s (600f) | Zoom + split-panel + title |
| Conflict | `SceneConflict.tsx` | 25s (750f) | Intercut + duel + typewriter |
| Resolution | `SceneResolution.tsx` | 15s (450f) | Crane + dawn grade + epigraph |

### Step 2.5 — Assemble Main Composition (`TwoWandsOneWar.tsx`)
- Three `<Sequence>` blocks at correct frame offsets
- Font loading via Google Fonts CSS import
- Total: 1800 frames at 30fps = 60 seconds

---

## Phase 3: Sound Design Planning

### Step 3.1 — Write Suno Music Prompt
- Mood: cinematic, dramatic, bittersweet
- Instruments: orchestra (strings, brass, piano, timpani)
- Structure: 3 sections mirroring the 3 scenes
- Output: `docs/music-prompt.md`

### Step 3.2 — Document Audio Integration
- If audio file is available: place in `public/audio.mp3`
- Use Remotion `<Audio>` component in `TwoWandsOneWar.tsx`
- Volume automation possible via `interpolate` on volume prop

---

## Phase 4: Documentation

### Step 4.1 — PRD (`docs/PRD.md`)
### Step 4.2 — PLAN (`docs/PLAN.md`) — this file
### Step 4.3 — TODO (`docs/TODO.md`)
### Step 4.4 — README (`README.md`)
### Step 4.5 — Prompts used (`docs/prompts-used.md`)
### Step 4.6 — Cost + tokens (`docs/cost-and-tokens.md`)

---

## Phase 5: Render

### Step 5.1 — Install Node.js and dependencies
```powershell
# Install Node.js 20 LTS from nodejs.org
npm install
```

### Step 5.2 — Preview in Studio
```powershell
npm start
# Opens http://localhost:3000
```

### Step 5.3 — Render MP4
```powershell
npm run render
# Output: out/harry-potter-video.mp4
```

### Step 5.4 — Verify Output
- Duration: ~60 seconds
- Resolution: 1920×1080
- File size: typically 20–80MB depending on codec settings

---

## Phase 6: Quality Check

- [ ] All three scenes render without console errors
- [ ] Titles appear at correct frame timing
- [ ] Transitions are smooth (no hard cuts where dissolves expected)
- [ ] Typewriter dialogue readable in conflict scene
- [ ] Resolution scene's dawn gradient is visible
- [ ] Final white fade out is smooth
- [ ] MP4 playable in VLC and browser

---

## Timeline Estimate

| Phase | Estimated Time |
|-------|---------------|
| Pre-production (script, screenplay) | 45 min |
| Project setup | 10 min |
| Component development | 90 min |
| Scene coding | 120 min |
| Documentation | 60 min |
| Render & review | 20 min |
| **Total** | **~6 hours** |
