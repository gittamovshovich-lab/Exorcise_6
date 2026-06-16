# All Prompts Used — v2
## Two Wands, One War — Updated with Reference-Based Audio Design

**Author:** Gitta Movshovich  
**Updated:** 2026-06-16

---

## Reference Analysis

### Music Reference
**Video:** *Potter Puppet Pals: The Mysterious Ticking Noise* (`Tx1XIm6q4r4`)

The key structural insight extracted:
> Each performer enters **one at a time**, adding their voice to the growing texture — until the full ensemble plays simultaneously at the climax, then resolves to silence.

**Translated cinematically:**

| PPP Structure | Cinematic Translation |
|---|---|
| Harry hums alone | Solo cello (Draco's theme) enters alone, descending D minor |
| Ron joins | Violin counter-theme (Ron's theme) enters, ascending warmer line |
| Hermione joins | String ensemble — both themes play simultaneously |
| All humming | Full orchestra — maximum tension |
| Explosion | BRAAAM + 1 second of silence |
| Snape floating | Solo piano resolution in F major |

---

### Voice References

**Ron Weasley** — *"ron weasley being a mood for 4 minutes straight"* (`pZYpL-Oni5g`)
- Rupert Grint's voice: warm, slightly rough and husky
- British accent, casual register
- Emotionally open — doesn't hide what he feels
- Often exasperated, but never theatrical
- **Key quality:** directness. Ron says what he means, quickly.

**Draco Malfoy** — *"draco being mean for 3 minutes straight"* (`Yz-Kesbgl8M`)
- Tom Felton's voice: crisp, upper-class British RP
- Very deliberate — each syllable placed intentionally
- Cold superiority, never shouts, doesn't need to
- **Key quality:** precision. Every word is chosen. Pauses are weapons.

**Narrator** — *"hermione granger being smarter than everyone"* (`0Z4UUc7waM8`)
- Emma Watson's voice: clear, precise, authoritative
- Intelligent inflection — she weights important words
- Not melodramatic — delivers information with authority
- **Key quality:** clarity with emotional undercurrent. Knows what she's saying matters.

---

## Suno Music Generation Prompt

```
60-second cinematic orchestral score. Dark fantasy, Harry Potter universe.
No vocals. Purely instrumental.

STRUCTURAL REQUIREMENT — layered entry (critical):
Each instrument group enters ALONE first, then more join one by one.
This is the single most important element. Build from solo → duet → quartet → full orchestra.

[0:00–0:08] Solo cello only. Descending D minor melody: D4–C4–Bb3–A3–G3.
            Cold, haunting, precise. Like a statement being made with certainty.
            
[0:08–0:16] Violin joins the cello. Ascending counter-melody: F4–G4–A4–Bb4.
            Warmer. Rising. The two lines play against each other — tension without violence.
            
[0:16–0:24] Full string ensemble joins. Both themes play simultaneously.
            The harmony is unstable — D minor pulling against F major tendency.
            Add a low heartbeat pulse (cello pizzicato, every 5 seconds).
            
[0:24–0:26] Low brass enters: single sustained D1. Ominous. Building.

[0:26–0:26] HARD CUT. Tempo snaps from 72 BPM to 108 BPM instantly.
            This is the scene cut moment. Music changes character completely.

[0:26–0:30] Driving staccato strings — quarter notes at 108 BPM on D3.
            Double bass pounds the root. Full rhythmic energy.
            
[0:30–0:38] Timpani enters. Brass punctuations on off-beats.
            The two original themes are now being played against each other
            in a direct confrontation — like a duel.
            
[0:38–0:44] Full orchestra. Rising sequence: D4–F4–G4–Ab4–A4–Bb4–C5–D5.
            Everything intensifying. Maximum energy.
            
[0:44–0:47] BRAAAM. Massive dissonant cluster chord: D+F+Ab+C simultaneously.
            All instruments. 3-second sustain. Brutal.
            
[0:47–0:48] Complete silence. 1 full second. Nothing.

[0:48–1:00] Solo piano only. F major. Simple melody: F4–A4–C5–Bb4–G4–F4.
            This is the resolution. Sparse. Human. Quiet.
            At 0:54, strings join very softly — just a pad, barely audible.
            Fade to silence by 1:00.

Style: Hans Zimmer meets Howard Shore. Dark but not hopeless.
Key: D minor → resolves to F major.
Tempo: 72 BPM → (hard cut) → 108 BPM → (silence) → 66 BPM.
Dynamic range: ppp (opening) → fff (BRAAAM) → pp (resolution).
```

---

## ElevenLabs Voice Design Prompts

*(For higher-quality voice acting — use as an upgrade to the Windows SAPI output)*

### Narrator (Hermione-inspired)
```
Voice: Female, British received pronunciation, age 22–25.
Style: Documentary narrator. Clear, precise, authoritative but not cold.
Reference: Emma Watson — intelligent inflection, weights important words,
           emotional intelligence underneath the clarity.
Delivery notes:
- Long pauses (700ms–1000ms) between major clauses
- Slight emphasis on the last word of each sentence
- Never melodramatic — the gravity comes from precision, not volume
```

### Draco Malfoy
```
Voice: Male, upper-class British RP, age 17–18.
Style: Cold, deliberate, aristocratic. Tom Felton's portrayal.
Reference: Each word is placed intentionally. Pauses are used as weapons.
           He doesn't shout — he doesn't need to.
Delivery notes:
- VERY slow rate — almost too slow, each word isolated
- 500ms pause before the key insult ("Weasley")
- 1000ms pause after "Nothing." — let it land completely
- No vocal warmth at all — completely flat affect until the final word
```

### Ron Weasley
```
Voice: Male, British, working-class regional accent, age 17–18.
Style: Direct, warm, emotionally open. Rupert Grint's portrayal.
Reference: Ron doesn't over-explain. He says what he means, quickly.
           Slightly rough voice, not refined. Genuine.
Delivery notes:
- Natural rate — no theatrical slowing down
- Emphasis on "mine" (the word that cuts Draco)
- 700ms pause before "That's something yours never was"
- No anger — just truth. That's what makes it devastating.
```

---

## Dialogue Lines v2

Updated for trailer impact (shorter, more punchy):

**Draco:** *"Nothing but a blood traitor in a borrowed life, Weasley."*
- Changed from: "You're just a blood traitor, Weasley."
- Why: "borrowed life" is the devastating phrase — implies Draco sees Ron as somehow illegitimate

**Ron:** *"My life is mine. That's something yours never was."*
- Changed from: "At least I know what I'm fighting for."
- Why: Turns Draco's attack back on him. Implies Draco's life was never truly his own — he was always living under his father's shadow. Much more cutting.

---

## Beat Synchronization Map

All visual cuts aligned to the music structure:

| Frame | Time | Music Event | Visual Event |
|-------|------|-------------|--------------|
| 0     | 0:00 | Solo cello enters | Cold black open |
| 72    | 2.4s | Heartbeat pulse 1 | Castle silhouette fades |
| 240   | 8.0s | Violin counter-theme | Right panel (Ron) begins to appear |
| 480   | 16s  | String ensemble joins | Both panels visible, title card |
| 720   | 24s  | Brass enters | Tension visual build |
| **780** | **26s** | **HARD CUT** | **Scene 1 → Scene 2** |
| 780   | 26s  | Staccato strings snap | Draco nameplate |
| 870   | 29s  | Drums enter | Ron nameplate |
| 960   | 32s  | Brass hits | Duel begins |
| 1140  | 38s  | Full orchestra | Impact words BLOOD / AND BELIEF |
| 1320  | 44s  | BRAAAM starts | White flash building |
| **1410** | **47s** | **SILENCE** | **Scene 2 → Scene 3 (black)** |
| 1440  | 48s  | Piano enters | Dawn fades in |
| 1600  | 53s  | Strings join | Final epigraph |
| 1770  | 59s  | Music fades | Fade to white |
