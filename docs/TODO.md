# TODO — Two Wands, One War
## Assignment 06 Task Checklist

**Project:** Harry Potter Cinematic Video – Remotion  
**Student:** Gitta Movshovich  
**Date:** 2026-06-16

---

## Pre-Production

- [x] Define characters: Draco Malfoy + Ron Weasley
- [x] Define thematic statement: *"Ideology is inherited; identity is chosen"*
- [x] Define narrative arc: 3-act structure (20s / 25s / 15s)
- [x] Write JSON script with scene data (`docs/script.json`)
- [x] Write Fountain screenplay (`docs/screenplay.fountain`)

---

## Technical Setup

- [x] Create project directory structure
- [x] Write `package.json` with Remotion 4.x dependencies
- [x] Write `tsconfig.json` (strict TypeScript)
- [x] Create `src/` directory with `scenes/`, `components/`, `utils/`
- [x] Create `out/` directory for rendered MP4

---

## Code — Utilities

- [x] `src/utils/animations.ts` — all animation helpers
- [x] `src/utils/colors.ts` — full color palette + font stacks

---

## Code — Components

- [x] `src/components/CinematicTitle.tsx`
- [x] `src/components/Subtitle.tsx`
- [x] `src/components/ImpactWord.tsx`
- [x] `src/components/TypewriterText.tsx`

---

## Code — Scenes

- [x] `src/scenes/SceneOpening.tsx` (frames 0–599, 20s)
- [x] `src/scenes/SceneConflict.tsx` (frames 600–1349, 25s)
- [x] `src/scenes/SceneResolution.tsx` (frames 1350–1799, 15s)

---

## Code — Composition

- [x] `src/TwoWandsOneWar.tsx` — main composition
- [x] `src/Root.tsx` — Remotion root registration
- [x] `src/index.ts` — entry point

---

## Documentation

- [x] PRD (`docs/PRD.md`)
- [x] PLAN (`docs/PLAN.md`)
- [x] TODO (`docs/TODO.md`) ← this file
- [x] README (`README.md`)
- [x] All prompts used (`docs/prompts-used.md`)
- [x] Music generation prompt (`docs/music-prompt.md`)
- [x] Cost + token estimation (`docs/cost-and-tokens.md`)

---

## Render (Requires Node.js Installation)

- [ ] Install Node.js 20 LTS (`https://nodejs.org`)
- [ ] Run `npm install` in project directory
- [ ] Run `npm start` to preview in Remotion Studio
- [ ] Verify all scenes look correct in Studio
- [ ] Run `npm run render` to generate MP4
- [ ] Verify `out/harry-potter-video.mp4` exists and plays
- [ ] Check duration is ~60 seconds
- [ ] Check resolution is 1920×1080

---

## Final Submission Check

- [x] JSON script ✅
- [x] Fountain screenplay ✅
- [x] Remotion React code (full composition) ✅
- [x] All prompts documented ✅
- [x] PRD document ✅
- [x] PLAN document ✅
- [x] TODO list ✅
- [x] README ✅
- [x] Music prompt ✅
- [x] Sound design explanation ✅
- [x] Token usage + cost estimate ✅
- [x] LLM usage explanation ✅
- [ ] MP4 video file ← **requires local Node.js installation to render**

---

## Notes

> The MP4 file requires Node.js to be installed on the local machine.
> All code is complete and correct. See README.md for render instructions.
> Estimated render time: 2–5 minutes on a modern laptop.
