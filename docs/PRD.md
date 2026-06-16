# Product Requirements Document (PRD)
## Two Wands, One War — Cinematic Harry Potter Video

**Project:** Assignment 06 – Final Assignment: Video Production using Vibe Coding  
**Author:** Gitta Movshovich (gittamovshovich@gmail.com)  
**Date:** 2026-06-16  
**Framework:** Remotion 4.x (React-based programmatic video)  
**Status:** Production

---

## 1. Executive Summary

This document defines the requirements for a 60-second cinematic video exploring the psychological and ideological rivalry between **Draco Malfoy** (Slytherin) and **Ron Weasley** (Gryffindor) from the Harry Potter universe. The video is produced entirely in code using Remotion, following a Vibe Coding methodology where cinematic intent is translated directly into programmatic animation.

---

## 2. Problem Statement

Standard fan-made Harry Potter tributes tend to rely on existing film footage with simple text overlays. This project creates something original: a **100% code-generated cinematic narrative** that explores the psychological depth of two characters who are usually treated as foils — one a villain, one comic relief — but who are far more complex than their archetypes suggest.

The creative challenge: make a purely programmatic video that *feels* cinematic, emotional, and dramatically compelling without any filmed footage.

---

## 3. Target Audience

| Audience | Description |
|----------|-------------|
| Primary | Academic assessors — evaluating creative and technical execution |
| Secondary | Harry Potter fans who appreciate character-driven analysis |
| Tertiary | Remotion/React developers interested in cinematic video patterns |

---

## 4. Creative Direction

### 4.1 Thematic Statement
> *"Identity formed under pressure reveals who we truly are."*

Draco Malfoy is not simply a villain — he is a boy who never got to choose his values. Ron Weasley is not simply a sidekick — he is the purest example of chosen loyalty over circumstance. Together, they form a mirror: what we inherit vs. what we decide.

### 4.2 Narrative Arc

```
ACT 1 (Opening, 20s)     → Establish both worlds: the cold certainty of Slytherin 
                             dynasty vs. the warm chaos of Gryffindor belonging.

ACT 2 (Conflict, 25s)    → The collision of ideologies. A duel. Hard words spoken.
                             But beneath Draco's cruelty — doubt. Beneath Ron's 
                             courage — something deliberate and chosen.

ACT 3 (Resolution, 15s)  → Post-war. The masks removed. Two boys who were shaped 
                             by their world standing in the rubble of it, choosing 
                             who to be next.
```

### 4.3 Visual Style

| Element | Specification |
|---------|--------------|
| Resolution | 1920×1080 (Full HD) |
| Frame Rate | 30fps |
| Duration | 60 seconds (1800 frames) |
| Color Grade | Dark base; Slytherin greens (#1A472A) + Gryffindor gold (#D3A625) |
| Typography | Cinzel Decorative (titles), Cinzel (headers), EB Garamond (body/narration) |
| Animation Style | Cinematic — slow zoom, crane shots, split-screen, typewriter |
| Transition Types | Fade from black, cross-dissolve, white flash, fade to white |

### 4.4 Color Palette

```
Slytherin Dark:    #0D1B0F    — dungeon shadows, emptiness
Slytherin Green:   #1A472A    — identity, cold ambition
Slytherin Silver:  #AAAAAA    — privilege, detachment
Gryffindor Red:    #740001    — passion, danger, sacrifice
Gryffindor Gold:   #D3A625    — loyalty, warmth, chosen family
Background Black:  #0A0A0A    — cinematic negative space
```

---

## 5. Functional Requirements

### 5.1 Must-Have Features

- [x] Three distinct scenes with clear narrative function
- [x] Animated title cards with letter-reveal timing
- [x] Subtitles / narration text synchronized to scene pacing
- [x] Character dialogue rendered as typewriter cards
- [x] Smooth scene transitions (fade, flash, dissolve)
- [x] Parallax/layered backgrounds giving depth illusion
- [x] Split-screen composition for character contrast
- [x] Impact words with slam animation
- [x] Vignette overlay for cinematic framing
- [x] Character nameplates in resolution scene
- [x] Final epigraph with horizontal rule decoration

### 5.2 Technical Requirements

- [x] Remotion 4.x composition with correct `registerRoot` entry
- [x] TypeScript throughout (strict mode)
- [x] `<Composition>` configured: 1920×1080, 30fps, 1800 frames
- [x] `<Sequence>` component per scene for clean timeline management
- [x] All animations driven by `useCurrentFrame()` — no external timers
- [x] Interpolation via `remotion` built-ins (no external animation libs)
- [x] CSS-in-JS inline styles (Remotion compatible)
- [x] No runtime errors on render

### 5.3 Performance Requirements

- [x] Render target: < 3 minutes on modern hardware
- [x] No frame drops caused by expensive React renders
- [x] All per-frame computations are `O(1)` or very low complexity

---

## 6. Non-Requirements (Out of Scope)

- Real footage / video files (by design — 100% code-generated)
- External canvas/WebGL rendering
- Sound/audio (Remotion can mix audio; process documented but audio file not bundled)
- User interactivity
- Mobile/vertical aspect ratio version

---

## 7. Success Metrics

| Metric | Target |
|--------|--------|
| Renders without errors | ✅ Required |
| Emotional impact rating | Cinematic and compelling to first-time viewers |
| Scene count | 3 (minimum requirement met) |
| Duration | 60 seconds ±2 seconds |
| Academic completeness | All 13 required artifacts present |

---

## 8. Risks and Mitigations

| Risk | Likelihood | Mitigation |
|------|-----------|-----------|
| Node.js not installed | Medium | Full installation instructions in README |
| Font CDN unavailable during render | Low | Fallback system fonts specified in CSS |
| Render takes too long | Low | Optimized to O(1) per-frame logic |
| Academic assessors unfamiliar with Remotion | Medium | Step-by-step README and VIDEO walkthrough |
