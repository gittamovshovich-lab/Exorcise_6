# Music Generation Prompt & Sound Design
## Two Wands, One War — Assignment 06

---

## Suno Music Generation Prompt

### Primary Prompt (paste into Suno)

```
Cinematic orchestral score for a dramatic Harry Potter-universe short film.
Mood: bittersweet, tense, melancholic, ultimately redemptive.
Instruments: full orchestra — solo cello opening, string section building,
French horns entering at the climax, piano throughout, orchestral timpani
during the duel sequence, celesta for the magical atmosphere,
harp arpeggios under the resolution.
Tempo: starts slow (60 BPM), accelerates to 110 BPM in the middle conflict
section, then resolves back to 70 BPM in the final 15 seconds.
Duration: 60 seconds exactly.
No vocals. Purely instrumental.
Style references: John Williams (Harry Potter), Hans Zimmer (Interstellar),
Thomas Newman (atmospheric tension).
Structure: 3 clear sections:
  [0:00–0:20] Mysterious, atmospheric, slow string swell. Building unease.
  [0:20–0:45] Intense, percussive, clashing harmonies. Competing themes.
  [0:45–1:00] Quiet resolution. Piano solo with distant string harmony.
              Final chord: open fifth, unresolved but hopeful.
No sudden jump cuts in music. Every section transitions smoothly.
Emotional journey: foreboding → tension → release.
Key: D minor resolving to F major in the final bars.
```

### Alternative Prompt (if Suno clips at 60s)

```
60-second dramatic orchestral piece. Harry Potter universe. No vocals.
Two competing musical themes: Theme A = cold, minor, Slytherin green
(solo cello + low strings). Theme B = warm, major, Gryffindor gold
(horn melody + violin). Themes clash in the middle 25 seconds, then
one theme transforms into the other in a bittersweet resolution.
John Williams orchestral style. Cinematic trailer energy.
End on a sustained open chord — hopeful, not fully resolved.
```

---

## Sound Design Explanation

### Why This Music Works

The score for *Two Wands, One War* needs to do three things simultaneously:

**1. Carry the emotional subtext that the visuals cannot show**

The code-generated visuals are abstract — colored panels, silhouettes, glowing text. Without music, they risk reading as graphic design rather than drama. The score *animates* the emotional content: the opening cello is Draco's loneliness before he consciously knows he's lonely. The horn theme is Ron's loyalty before he articulates it.

**2. Mirror the two-character structure**

The deliberate use of two competing musical themes (one cold and minor, one warm and major) directly mirrors the visual split-screen structure. When both themes play simultaneously in the conflict section, the audience *hears* what the split screen *shows*: two worldviews in collision.

**3. Earn the resolution without cheap sentimentality**

The final piano solo is small and unaccompanied by design. After the full-orchestra conflict, pulling back to a single instrument forces the audience to be still. It says: the war is over. What remains is human. The unresolved open fifth in the final chord is critical — it doesn't promise everything is fine. It promises that things continue.

---

### Musical Architecture Mapped to Scenes

| Scene | Duration | Musical Cue | Instrumentation | BPM |
|-------|----------|-------------|-----------------|-----|
| Opening | 0–20s | Atmospheric build | Solo cello + string pad + distant horn | 55 |
| Scene transition | 19–21s | Crescendo swell | Full strings | 70 |
| Conflict intro | 20–30s | Theme clash begins | Cello vs. violin + timpani enters | 80 |
| Duel peak | 30–45s | Maximum tension | Full orchestra, dissonant harmonics | 110 |
| Conflict exit | 44–47s | Sudden silence / white flash | One beat of silence | — |
| Resolution | 47–60s | Piano resolution | Solo piano + distant strings | 65 |

---

### Recommended Free Alternatives to Suno

If Suno is unavailable or the generated music doesn't fit:

| Tool | Best For | Link |
|------|---------|------|
| **Udio** | Orchestral cinematic | udio.com |
| **Mubert** | Mood-based ambient | mubert.com |
| **ElevenLabs Sound Effects** | Individual instrument stems | elevenlabs.io |
| **Freesound.org** | CC-licensed orchestral loops | freesound.org (search: "cinematic orchestral dramatic") |
| **Incompetech** | Free Kevin MacLeod CC music | incompetech.com |

**Recommended Freesound search terms:**
- `"cinematic orchestral tension dramatic"`
- `"harry potter style strings"`
- `"epic cello piano atmospheric"`

---

### Integrating Audio into Remotion

Once you have an audio file (`public/audio.mp3`):

```tsx
// In TwoWandsOneWar.tsx — add inside <AbsoluteFill>:
import { Audio } from "remotion";

<Audio
  src={staticFile("audio.mp3")}
  startFrom={0}
  volume={(f) =>
    interpolate(f, [0, 20, 1780, 1800], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  }
/>
```

This fades audio in over the first 20 frames and out over the last 20 frames, matching the visual fade.

---

### Why No Audio Is Bundled

The project skeleton does not include an audio file because:

1. **Copyright** — Generated AI music may have unclear licensing for academic submission. The student should generate their own audio using Suno/Udio with the prompts above.
2. **File size** — A 60-second orchestral MP3 would be ~5MB, making the repository unwieldy before Node dependencies are installed.
3. **Flexibility** — Different render environments may require different audio handling. The code is written to accept any compatible MP3.
