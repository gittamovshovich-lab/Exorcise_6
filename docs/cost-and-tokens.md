# Token Usage Estimation & Cost Analysis
## Two Wands, One War — Assignment 06

**Date:** 2026-06-16  
**Model used:** Claude Sonnet 4.6  
**Pricing reference:** Claude Sonnet 4.6 — Input: $3/M tokens, Output: $15/M tokens

---

## Token Breakdown by Artifact

| Artifact | Input Tokens | Output Tokens | Notes |
|----------|-------------|---------------|-------|
| Master project prompt (assignment brief) | ~1,200 | — | Provided by instructor |
| JSON Script (`docs/script.json`) | ~400 | ~1,800 | Dense structured JSON with 3 detailed scenes |
| Fountain Screenplay (`docs/screenplay.fountain`) | ~600 | ~2,200 | Full dramatic screenplay, ~4 pages |
| Animation utilities (`src/utils/animations.ts`) | ~350 | ~600 | 9 pure functions |
| Color/font system (`src/utils/colors.ts`) | ~200 | ~300 | Constants file |
| CinematicTitle component | ~450 | ~500 | Animated title card |
| Subtitle component | ~400 | ~500 | Dual-mode subtitle |
| ImpactWord component | ~380 | ~450 | Slam animation |
| TypewriterText component | ~420 | ~600 | Typewriter with cursor |
| SceneOpening.tsx | ~800 | ~2,400 | Complex layered scene |
| SceneConflict.tsx | ~900 | ~3,200 | Most complex scene (5 phases) |
| SceneResolution.tsx | ~800 | ~2,600 | Crane + dawn grade |
| TwoWandsOneWar.tsx (composition) | ~500 | ~400 | Sequence assembly |
| Root.tsx + index.ts | ~200 | ~200 | Entry/registration |
| PRD document | ~500 | ~1,800 | Professional documentation |
| PLAN document | ~400 | ~1,600 | Execution plan |
| TODO document | ~300 | ~800 | Task checklist |
| Music prompt + sound design | ~500 | ~1,600 | Comprehensive music guidance |
| Prompts used documentation | ~600 | ~2,000 | Meta-documentation |
| README | ~400 | ~2,500 | Full installation + overview |
| Cost & tokens (this file) | ~300 | ~800 | Self-referential |

---

## Totals

| Metric | Value |
|--------|-------|
| **Total Input Tokens** | ~9,900 |
| **Total Output Tokens** | ~27,050 |
| **Total Tokens** | ~36,950 |

---

## Cost Calculation

### Claude Sonnet 4.6 Pricing

| Type | Rate | Tokens | Cost |
|------|------|--------|------|
| Input | $3.00 per 1M tokens | 9,900 | **$0.030** |
| Output | $15.00 per 1M tokens | 27,050 | **$0.406** |
| **Total** | | | **$0.436** |

**Approximate total cost: ~$0.44 USD**

---

## Cost Efficiency Analysis

### Comparison: Traditional vs. AI-Assisted Production

| Task | Traditional Approach | Time | AI-Assisted | Time |
|------|---------------------|------|------------|------|
| Screenplay writing | Human writer | 4–8 hours | AI-assisted drafting | 15 min |
| JSON data modeling | Manual design | 2–3 hours | AI generation | 5 min |
| React component coding | Developer | 6–12 hours | AI generation + review | 45 min |
| Documentation (PRD, README) | Writer/PM | 3–4 hours | AI generation | 20 min |
| Music brief | Music director | 1–2 hours | AI generation | 5 min |
| **Total** | | **~30 hours** | | **~2 hours** |

**ROI at $50/hour contractor rate:**
- Traditional: ~$1,500
- AI-assisted: ~$100 (student time) + $0.44 (API) = ~$100.44
- **Cost reduction: ~93%**

---

## Notes on Estimation Methodology

1. **Input tokens** include the conversation context that builds up across multiple turns (each subsequent prompt includes prior outputs as context), hence relatively high input counts for later artifacts.

2. **Output tokens** were estimated by counting approximate characters in each file and applying a 4 character/token ratio (standard for mixed English + code).

3. **No prompt caching** was applied. With Anthropic's prompt caching, the repeated context (assignment brief + shared utilities) would reduce input costs by approximately 40%, bringing total cost to ~$0.27.

4. The screenplay is the highest-value output per token — it required the most creative synthesis (character voice, dramatic structure, scene direction) while producing relatively few tokens of dense, purposeful writing.

---

## Token Optimization Recommendations

For future similar projects, token efficiency could be improved by:

1. **Cache the assignment brief** — 1,200 tokens × repeated turns × $3/M = meaningful savings
2. **Generate color/font constants first** — paste them into subsequent component prompts to avoid drift
3. **Use Claude Haiku 4.5 for boilerplate** — Root.tsx, index.ts, and tsconfig.json don't need Sonnet's creative capacity; Haiku at $0.80/M output tokens is ~18× cheaper for mechanical code
4. **Batch documentation** — PRD + PLAN + TODO in one prompt reduces per-document context overhead
