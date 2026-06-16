import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, interpolate } from "remotion";
import { SceneOpening } from "./scenes/SceneOpening";
import { SceneConflict } from "./scenes/SceneConflict";
import { SceneResolution } from "./scenes/SceneResolution";

// ── Timeline v2 — Beat-synchronized ─────────────────────────────────────────
//
// Scene 1 (Opening):    frames    0 –  779  (26s @ 72 BPM)
// Scene 2 (Conflict):   frames  780 – 1409  (21s @ 90→108 BPM)
// Scene 3 (Resolution): frames 1410 – 1799  (13s @ 66 BPM)
//
// Music structural cues (seconds → frames):
//   0:00  f   0   Cold open — solo cello enters alone
//   0:08  f 240   Violin counter-theme enters
//   0:16  f 480   String ensemble joins — both themes together
//   0:24  f 720   Low brass enters — tension builds
//   0:26  f 780   ◀ SCENE CUT 1 — hard cut to conflict
//   0:26  f 780   Staccato strings + driving bass snap in
//   0:38  f 1140  Full orchestra + ascending sequence
//   0:44  f 1320  BRAAAM cluster starts
//   0:47  f 1410  ◀ SCENE CUT 2 — BRAAAM fades, 1s SILENCE
//   0:48  f 1440  Solo piano enters (F major)
//   1:00  f 1800  End
//
// Voice cue map (global frames):
//   narrator1   200  "Two boys. Two worlds. One war…"          Scene 1
//   narrator2   840  "Draco Malfoy was born into certainty…"   Scene 2 local 60
//   draco1     1210  "Nothing but a blood traitor…"            Scene 2 local 430
//   ron1       1340  "My life is mine…"                        Scene 2 local 560
//   narrator3  1440  "When the smoke cleared…"                 Scene 3 local 30
//   narrator4  1600  "Some battles are fought with wands…"     Scene 3 local 190

// ── Music volume automation (duck under voices) ───────────────────────────────
function musicVolume(frame: number): number {
  // Voice windows where music should duck
  const windows: [number, number][] = [
    [185, 460],   // narrator1
    [825, 985],   // narrator2
    [1195, 1415], // draco + ron overlap
    [1425, 1780], // narrator3 + narrator4
  ];

  let base = 0.30;
  for (const [s, e] of windows) {
    if (frame >= s - 18 && frame <= e + 18) {
      const inFade  = interpolate(frame, [s - 18, s], [0, 1], { extrapolateLeft:"clamp",extrapolateRight:"clamp" });
      const outFade = interpolate(frame, [e, e + 18], [1, 0], { extrapolateLeft:"clamp",extrapolateRight:"clamp" });
      const inside  = frame >= s && frame <= e;
      base = Math.min(base, inside ? 0.13 : base * (inFade * 0.5 + outFade * 0.5));
    }
  }

  // Global envelope
  return base
    * interpolate(frame, [0, 30], [0, 1], { extrapolateLeft:"clamp", extrapolateRight:"clamp" })
    * interpolate(frame, [1770, 1800], [1, 0], { extrapolateLeft:"clamp", extrapolateRight:"clamp" });
}

export const TwoWandsOneWar: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;600;900&family=EB+Garamond:ital,wght@0,400;0,600;1,400;1,600&display=swap');
      `}</style>

      {/* ════ BACKGROUND MUSIC ════ */}
      <Audio src={staticFile("audio/music.wav")} volume={musicVolume} />

      {/* ════ VOICE TRACKS ════ */}

      {/* Narrator 1 — Scene 1, frame 200 */}
      <Sequence from={200} durationInFrames={420} name="Audio: Narrator 1">
        <Audio src={staticFile("audio/narrator1.wav")} volume={1} />
      </Sequence>

      {/* Narrator 2 — Scene 2, global 840 (local 60) */}
      <Sequence from={840} durationInFrames={360} name="Audio: Narrator 2">
        <Audio src={staticFile("audio/narrator2.wav")} volume={1} />
      </Sequence>

      {/* Draco — Scene 2, global 1210 (local 430) */}
      <Sequence from={1210} durationInFrames={300} name="Audio: Draco">
        <Audio src={staticFile("audio/draco1.wav")} volume={1.15} />
      </Sequence>

      {/* Ron — Scene 2, global 1340 (local 560) */}
      <Sequence from={1340} durationInFrames={270} name="Audio: Ron">
        <Audio src={staticFile("audio/ron1.wav")} volume={1.15} />
      </Sequence>

      {/* Narrator 3 — Scene 3, global 1440 (local 30) */}
      <Sequence from={1440} durationInFrames={300} name="Audio: Narrator 3">
        <Audio src={staticFile("audio/narrator3.wav")} volume={1} />
      </Sequence>

      {/* Narrator 4 — Scene 3, global 1600 (local 190) */}
      <Sequence from={1600} durationInFrames={270} name="Audio: Narrator 4">
        <Audio src={staticFile("audio/narrator4.wav")} volume={1} />
      </Sequence>

      {/* ════ VISUAL SCENES ════ */}

      {/* Scene 1: 26s — slow build, layered instrument entries */}
      <Sequence from={0} durationInFrames={780} name="Opening – The World They Were Born Into">
        <SceneOpening />
      </Sequence>

      {/* Scene 2: 21s — driving conflict, beat-synced cuts */}
      <Sequence from={780} durationInFrames={630} name="Conflict – Blood and Belief">
        <SceneConflict />
      </Sequence>

      {/* Scene 3: 13s — silence → piano → emotional resolution */}
      <Sequence from={1410} durationInFrames={390} name="Resolution – What We Choose to Carry">
        <SceneResolution />
      </Sequence>
    </AbsoluteFill>
  );
};
