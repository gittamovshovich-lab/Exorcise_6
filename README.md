# Two Wands, One War
### A Cinematic Harry Potter Video — Draco Malfoy & Ron Weasley

**Assignment 06 – Final Assignment: Video Production using Vibe Coding**  
**Student:** Gitta Movshovich (gittamovshovich@gmail.com)  
**Framework:** Remotion 4.x  
**Duration:** 60 seconds | **Resolution:** 1920×1080 | **FPS:** 30

---

## Overview

*Two Wands, One War* is a 60-second code-generated cinematic video exploring the psychological and ideological rivalry between **Draco Malfoy** (Slytherin) and **Ron Weasley** (Gryffindor) from the Harry Potter universe.

The video is produced entirely in **Remotion** — a React-based programmatic video framework — meaning every frame is computed from code. There is no footage, no imported media, no After Effects. The cinematography, color grading, typography, animation, and storytelling are all expressed as TypeScript/React code.

### Thematic Statement

> *"Ideology is inherited. Identity is chosen."*

---

## Narrative Structure

| Scene | Duration | Title | Core Idea |
|-------|----------|-------|-----------|
| 1 – Opening | 20s | The World They Were Born Into | Two boys, two legacies, one school |
| 2 – Conflict | 25s | Blood and Belief | The ideological collision |
| 3 – Resolution | 15s | What We Choose to Carry | Post-war reflection and growth |

---

## Screenshots / Preview

> **Note:** Run `npm start` to view the video in Remotion Studio before rendering.

```
┌─────────────────────────────────────────────────────┐
│          [SCREENSHOT: Scene 1 — Opening]             │
│   Dark Hogwarts silhouette + split panel emerges     │
│   Left: Slytherin green torchlight (DRACO)           │
│   Right: Gryffindor gold warmth (RON)                │
│   Title: "TWO WANDS / ONE WAR"                       │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│         [SCREENSHOT: Scene 2 — Conflict]             │
│   Draco nameplate in cold silver on green            │
│   → Ron nameplate in gold on deep red               │
│   → Split screen face-off                           │
│   → Typewriter dialogue cards                       │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│        [SCREENSHOT: Scene 3 — Resolution]            │
│   Dawn breaking over Hogwarts rubble                 │
│   Two figure silhouettes on opposite sides           │
│   Final epigraph centered on screen                  │
│   Fade to white                                      │
└─────────────────────────────────────────────────────┘
```

*To generate actual screenshots: use Remotion Studio's screenshot tool (camera icon) while previewing.*

---

## Project Structure

```
Exorcise_6/
│
├── src/
│   ├── index.ts                    ← Remotion entry point
│   ├── Root.tsx                    ← Composition registration
│   ├── TwoWandsOneWar.tsx          ← Main 60-second composition
│   │
│   ├── scenes/
│   │   ├── SceneOpening.tsx        ← Scene 1 (frames 0–599)
│   │   ├── SceneConflict.tsx       ← Scene 2 (frames 600–1349)
│   │   └── SceneResolution.tsx     ← Scene 3 (frames 1350–1799)
│   │
│   ├── components/
│   │   ├── CinematicTitle.tsx      ← Animated two-line title card
│   │   ├── Subtitle.tsx            ← Narration/dialogue subtitles
│   │   ├── ImpactWord.tsx          ← Slam-in single words
│   │   └── TypewriterText.tsx      ← Character dialogue with typing effect
│   │
│   └── utils/
│       ├── animations.ts           ← Pure animation math functions
│       └── colors.ts               ← Color palette + font constants
│
├── docs/
│   ├── script.json                 ← JSON script (3 scenes)
│   ├── screenplay.fountain         ← Full Fountain screenplay
│   ├── PRD.md                      ← Product Requirements Document
│   ├── PLAN.md                     ← Execution plan
│   ├── TODO.md                     ← Task checklist
│   ├── prompts-used.md             ← All AI prompts documented
│   ├── music-prompt.md             ← Suno music generation prompt
│   └── cost-and-tokens.md         ← Token usage and cost estimation
│
├── public/
│   └── fonts/                      ← (Optional) Local font files
│
├── out/
│   └── harry-potter-video.mp4      ← Rendered output (after running render)
│
├── package.json
├── tsconfig.json
└── README.md                       ← This file
```

---

## Installation

### Prerequisites

You need **Node.js 20 LTS or higher**. If not installed:

1. Go to [https://nodejs.org/en/download](https://nodejs.org/en/download)
2. Download the **Windows Installer (.msi)** for LTS
3. Run the installer (accept all defaults)
4. Restart your terminal/PowerShell
5. Verify: `node --version` should print `v20.x.x` or higher

### Install Project Dependencies

Open PowerShell and navigate to the project directory:

```powershell
cd "C:\Users\gitta\.claude\projects\Exorcise_6"
npm install
```

This installs:
- `remotion` + `@remotion/cli` — the video framework
- `react` + `react-dom` — React (used by Remotion)
- TypeScript and type definitions

Installation typically takes 1–3 minutes.

---

## Running the Project

### Preview in Remotion Studio (Recommended First Step)

```powershell
npm start
```

This opens a browser at `http://localhost:3000` with:
- A video player showing your composition
- Timeline scrubber to jump to any frame
- Scene list in the sidebar
- Real-time preview — edit code and see changes instantly

### Render the MP4

```powershell
npm run render
```

This runs:
```
npx remotion render TwoWandsOneWar out/harry-potter-video.mp4
```

The render process:
1. Remotion starts a headless Chromium browser
2. Renders each of the 1,800 frames as a screenshot
3. Encodes them into H.264 MP4 with `ffmpeg`
4. Saves to `out/harry-potter-video.mp4`

**Expected render time:** 2–8 minutes on a modern laptop.

### Render with Higher Quality (Optional)

```powershell
npm run render:hd
```

Uses CRF 18 (near-lossless). File will be larger (~50–100MB) but visually perfect.

---

## Complete Render Command Reference

```powershell
# Standard render
npx remotion render TwoWandsOneWar out/harry-potter-video.mp4

# High quality
npx remotion render TwoWandsOneWar out/harry-potter-video.mp4 --codec=h264 --crf=18

# With verbose logging
npx remotion render TwoWandsOneWar out/harry-potter-video.mp4 --log=verbose

# Render only specific frames (for testing)
npx remotion render TwoWandsOneWar out/test-opening.mp4 --frames=0-599

# Render at 720p (faster)
npx remotion render TwoWandsOneWar out/harry-potter-720p.mp4 --scale=0.667
```

---

## Adding Audio

1. Generate music using the Suno prompt in `docs/music-prompt.md`
2. Save the audio file as `public/audio.mp3`
3. In `src/TwoWandsOneWar.tsx`, add inside `<AbsoluteFill>`:

```tsx
import { Audio, staticFile } from "remotion";

<Audio
  src={staticFile("audio.mp3")}
  volume={(f) =>
    interpolate(f, [0, 20, 1780, 1800], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  }
/>
```

---

## Technical Architecture

### Animation System

All animations use Remotion's `interpolate` + `Easing` — no external libraries:

```
fadeIn(frame, startFrame, duration)    → opacity 0 → 1
fadeOut(frame, endFrame, duration)     → opacity 1 → 0  
slowZoom(frame, total, from, to)       → continuous scale
slamIn(frame, start, fromScale)        → Easing.back() entrance
typewriterProgress(frame, start, n)    → char count for typing effect
craneUp(frame, start, total)           → Y offset (crane shot)
```

### Scene Timeline

```
Frame 0                Frame 600             Frame 1350      Frame 1800
│                      │                     │               │
├──── SCENE 1 ─────────┼──── SCENE 2 ────────┼── SCENE 3 ────┤
│  Opening (20s)        │  Conflict (25s)      │ Resolution(15s)│
│  Zoom + Split         │  Intercut + Duel     │ Dawn + Epigraph│
└──────────────────────┴─────────────────────┴───────────────┘
```

### Color Philosophy

| World | Color | Meaning |
|-------|-------|---------|
| Draco / Slytherin | `#1A472A` green + `#AAAAAA` silver | Cold certainty, inherited power, isolation |
| Ron / Gryffindor | `#740001` red + `#D3A625` gold | Passion, warmth, chosen loyalty |
| Resolution blend | Green + Gold in the dawn sky | Neither world wins; both transform |

---

## Vibe Coding Methodology

This project was created using **Vibe Coding** — a workflow where the creative vision drives technical decisions:

1. **Intention first** — The thematic statement and emotional arc were defined before writing a single line of code
2. **JSON as a blueprint** — The `script.json` file served as a technical spec derived from creative intent
3. **Code as cinematography** — CSS properties (`background`, `transform`, `opacity`) serve as camera, color grading, and lighting
4. **LLM as collaborator** — Claude Sonnet 4.6 was used to translate intentions into working code, with human review of each artifact

The Vibe Coding approach produces a kind of creative fidelity that traditional coding struggles with: when you describe *what you want to feel* (foreboding, collision, release) rather than *what you want to do* (animate, transition, render), the output more reliably serves the story.

---

## Submitted Artifacts

| # | Artifact | Location | Status |
|---|---------|----------|--------|
| 1 | JSON Script | `docs/script.json` | ✅ |
| 2 | Fountain Screenplay | `docs/screenplay.fountain` | ✅ |
| 3 | Remotion Code | `src/` (all files) | ✅ |
| 4 | Prompts Used | `docs/prompts-used.md` | ✅ |
| 5 | PRD | `docs/PRD.md` | ✅ |
| 6 | PLAN | `docs/PLAN.md` | ✅ |
| 7 | TODO | `docs/TODO.md` | ✅ |
| 8 | README | `README.md` (this file) | ✅ |
| 9 | Music Prompt | `docs/music-prompt.md` | ✅ |
| 10 | Sound Design | `docs/music-prompt.md` | ✅ |
| 11 | Token/Cost | `docs/cost-and-tokens.md` | ✅ |
| 12 | LLM Explanation | `docs/prompts-used.md` | ✅ |
| 13 | MP4 Video | `out/harry-potter-video.mp4` | ⚠️ Requires Node.js |

---

## Troubleshooting

**`node: command not found`**  
→ Node.js is not installed. Download from nodejs.org.

**`Cannot find module 'remotion'`**  
→ Run `npm install` first.

**`Cannot find module '../utils/colors'`**  
→ Ensure all files in `src/utils/` exist. Check the project structure above.

**Render is stuck at 0%**  
→ Remotion needs Chromium. Run `npx remotion install chromium` if it's not auto-downloading.

**Font looks wrong / default serif**  
→ The font requires internet access during render (Google Fonts CDN). Ensure you're online, or download fonts locally to `public/fonts/` and update the `@font-face` declarations.

---

## License & Attribution

- Story characters: © J.K. Rowling / Warner Bros. Entertainment (used for academic/educational purposes only)
- Code: Original work for academic submission
- Music (if generated): Check Suno/Udio terms of service for academic use rights

---

*Built with Remotion · Vibe Coded with Claude Sonnet 4.6 · Assignment 06, 2026*
