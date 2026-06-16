/**
 * Cinematic orchestral score — v2
 *
 * Structural principle from "Potter Puppet Pals: The Mysterious Ticking Noise":
 * Each instrument group enters ONE AT A TIME, building texture until full-orchestra climax,
 * then sudden silence → solo resolution.
 *
 * Translated to a dramatic D minor → F major arc:
 *
 * [0:00-0:08]  Cold open: solo cello descending (Draco's theme — cold, minor)
 * [0:08-0:16]  Violin counter-melody enters (Ron's theme — ascending, warmer)
 * [0:16-0:24]  String ensemble joins — both themes in tension together
 * [0:24-0:26]  Low brass enters — one sustained note, ominous
 *              ↑ SCENE CUT at 0:26 (frame 780) ↑
 * [0:26-0:30]  HARD CUT: staccato strings, driving pulse, tempo snaps to 108 BPM
 * [0:30-0:38]  Timpani enters — relentless rhythm, brass punctuations
 * [0:38-0:44]  Full orchestra ascending sequence — maximum tension
 * [0:44-0:47]  BRAAAM cluster chord — dissonant, massive
 *              ↑ SCENE CUT at 0:47 (frame 1410) ↑
 * [0:47-0:48]  SILENCE (1 second — the white flash moment)
 * [0:48-1:00]  Solo piano in F major — sparse, emotional, final melody
 * [0:56-1:02]  Strings join softly, fade to silence
 *
 * No external dependencies — pure Node.js Buffer math.
 */

'use strict';
const fs   = require('fs');
const path = require('path');

const RATE       = 44100;
const TOTAL_SECS = 63;
const N          = RATE * TOTAL_SECS;

const PI2 = 2 * Math.PI;

// ── Frequencies ───────────────────────────────────────────────────────────────
const HZ = {
  // Bass register
  C1:32.70, D1:36.71, F1:43.65, G1:49.00,
  C2:65.41, D2:73.42, F2:87.31, G2:98.00, A2:110.0, Bb2:116.54,
  // Middle register
  C3:130.81, D3:146.83, Eb3:155.56, F3:174.61, G3:196.0, Ab3:207.65, A3:220.0, Bb3:233.08,
  // Melody register
  C4:261.63, D4:293.66, Eb4:311.13, F4:349.23, G4:392.0, Ab4:415.30,
  A4:440.0,  Bb4:466.16, C5:523.25, D5:587.33, Eb5:622.25,
  // High register
  F5:698.46, A5:880.0, C6:1046.5,
};

// ── Section boundaries (seconds) ─────────────────────────────────────────────
const CUT1 = 26.0;   // Scene 1 → Scene 2
const CUT2 = 47.0;   // Scene 2 → Scene 3
const END  = 63.0;

// ── Instrument oscillators ────────────────────────────────────────────────────

// Cello: rich odd harmonics + vibrato
function cello(freq, t) {
  const vib = 1 + 0.0035 * Math.sin(PI2 * 5.2 * t);
  return (
    1.00 * Math.sin(PI2 * freq * 1 * vib * t) +
    0.60 * Math.sin(PI2 * freq * 2       * t) +
    0.45 * Math.sin(PI2 * freq * 3 * vib * t) +
    0.28 * Math.sin(PI2 * freq * 4       * t) +
    0.14 * Math.sin(PI2 * freq * 5       * t) +
    0.07 * Math.sin(PI2 * freq * 6       * t)
  ) / 2.54;
}

// Violin: brighter, faster vibrato, more 2nd harmonic
function violin(freq, t) {
  const vib = 1 + 0.004 * Math.sin(PI2 * 6.5 * t);
  return (
    1.00 * Math.sin(PI2 * freq * 1 * vib * t) +
    0.80 * Math.sin(PI2 * freq * 2 * vib * t) +
    0.40 * Math.sin(PI2 * freq * 3       * t) +
    0.20 * Math.sin(PI2 * freq * 4       * t) +
    0.08 * Math.sin(PI2 * freq * 5       * t)
  ) / 2.48;
}

// String pad: detuned chorus for ensemble warmth
function stringPad(freq, t) {
  const d = 0.0025;
  return (
    Math.sin(PI2 * freq * (1-d)   * t) +
    Math.sin(PI2 * freq *  1       * t) +
    Math.sin(PI2 * freq * (1+d)   * t) +
    0.50 * Math.sin(PI2 * freq * 2 * t) +
    0.25 * Math.sin(PI2 * freq * 3 * t)
  ) / 3.75;
}

// Staccato string hit: short bow — like driving action strings
function staccatoString(freq, t) {
  return (
    1.00 * Math.sin(PI2 * freq * 1 * t) +
    0.70 * Math.sin(PI2 * freq * 2 * t) +
    0.40 * Math.sin(PI2 * freq * 3 * t) +
    0.15 * Math.sin(PI2 * freq * 4 * t)
  ) / 2.25;
}

// Low brass: powerful, slightly brassy overtones
function brass(freq, t) {
  return (
    1.00 * Math.sin(PI2 * freq * 1 * t) +
    0.80 * Math.sin(PI2 * freq * 2 * t) +
    0.50 * Math.sin(PI2 * freq * 3 * t) +
    0.20 * Math.sin(PI2 * freq * 4 * t) +
    0.10 * Math.sin(PI2 * freq * 5 * t)
  ) / 2.60;
}

// Piano: clear attack with quick harmonic decay
function piano(freq, t) {
  return (
    1.00 * Math.sin(PI2 * freq * 1 * t) +
    0.85 * Math.sin(PI2 * freq * 2 * t) +
    0.55 * Math.sin(PI2 * freq * 3 * t) +
    0.28 * Math.sin(PI2 * freq * 4 * t) +
    0.12 * Math.sin(PI2 * freq * 5 * t)
  ) / 2.80;
}

// Timpani: pitched low-freq noise burst with resonant decay
function timpani(freq, t, noteTime) {
  // Shell resonance + membrane
  const decay  = Math.exp(-noteTime * 2.5);
  const tonal  = Math.sin(PI2 * freq * t) * 0.7 +
                 Math.sin(PI2 * freq * 1.6 * t) * 0.3;  // slightly inharmonic
  // Noise component (LCG pseudo-random for speed)
  const seed = Math.floor(noteTime * RATE) & 0xffff;
  const noise = ((seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff * 2 - 1;
  return (tonal * 0.8 + noise * 0.2) * decay;
}

// ── Envelope helpers ──────────────────────────────────────────────────────────
function adsr(lt, dur, a, d, s, r) {
  if (lt <= 0 || lt >= dur) return 0;
  if (lt < a)           return lt / a;
  if (lt < a + d)       return 1 - (1 - s) * (lt - a) / d;
  if (lt < dur - r)     return s;
  return s * (dur - lt) / r;
}

function pianoDecay(lt, rate = 4.0) {
  return lt >= 0 ? Math.exp(-lt * rate) : 0;
}

function gate(t, period, duty = 0.5) {
  return (t % period) / period < duty ? 1 : 0;
}

// ── Note schedule (global time in seconds) ───────────────────────────────────
// [start, freq, dur, amp, 'instrument']
const NOTES = [
  // ── SECTION 1: Draco's solo theme (cello) ─ descending D minor
  // Each note enters alone first, then overlaps
  [ 0.5,  HZ.D4,  3.5, 0.36, 'cel'],
  [ 3.5,  HZ.C4,  3.0, 0.33, 'cel'],
  [ 6.0,  HZ.Bb3, 3.0, 0.33, 'cel'],
  [ 8.5,  HZ.A3,  2.5, 0.30, 'cel'],

  // ── SECTION 1: Ron's counter-theme (violin) ─ ascending, starts at 8s
  [ 8.0,  HZ.F4,  3.0, 0.28, 'vln'],
  [10.5,  HZ.G4,  3.0, 0.28, 'vln'],
  [13.0,  HZ.A4,  2.5, 0.26, 'vln'],
  [15.0,  HZ.Bb4, 3.5, 0.28, 'vln'],

  // ── SECTION 1: Both themes together
  [18.5,  HZ.D4,  3.5, 0.22, 'cel'],
  [18.5,  HZ.F4,  2.5, 0.18, 'vln'],
  [21.5,  HZ.C4,  2.0, 0.20, 'cel'],
  [21.5,  HZ.A4,  2.0, 0.18, 'vln'],
  [23.5,  HZ.Bb3, 2.5, 0.22, 'cel'],
  [23.5,  HZ.Bb4, 2.5, 0.18, 'vln'],

  // ── SECTION 2: Conflict — driving piano hits (after the cut at 26s)
  [26.1, HZ.D3,  0.4, 0.38, 'pia'], [26.5, HZ.F3,  0.4, 0.35, 'pia'],
  [27.0, HZ.D3,  0.4, 0.38, 'pia'], [27.5, HZ.Ab3, 0.4, 0.35, 'pia'],
  [28.0, HZ.D4,  0.4, 0.40, 'pia'], [28.5, HZ.C4,  0.4, 0.38, 'pia'],
  [29.0, HZ.D4,  0.4, 0.40, 'pia'], [29.5, HZ.Eb4, 0.4, 0.38, 'pia'],

  // Rising sequence 30-43s
  [30.5, HZ.D4,  0.5, 0.40, 'pia'], [31.5, HZ.F4,  0.5, 0.42, 'pia'],
  [32.5, HZ.G4,  0.5, 0.44, 'pia'], [33.5, HZ.Ab4, 0.5, 0.46, 'pia'],
  [34.5, HZ.A4,  0.6, 0.48, 'pia'], [35.5, HZ.Bb4, 0.6, 0.50, 'pia'],
  [36.5, HZ.C5,  0.7, 0.52, 'pia'], [37.5, HZ.D5,  0.7, 0.54, 'pia'],
  [38.5, HZ.Eb5, 0.8, 0.56, 'pia'], [39.5, HZ.D5,  0.7, 0.54, 'pia'],
  [40.5, HZ.C5,  0.7, 0.52, 'pia'], [41.5, HZ.Bb4, 0.8, 0.50, 'pia'],
  [42.5, HZ.A4,  1.2, 0.55, 'pia'],

  // ── SECTION 3: Resolution — piano solo in F major
  [48.5, HZ.F4,  2.2, 0.30, 'pia'],
  [51.0, HZ.A4,  2.2, 0.28, 'pia'],
  [53.5, HZ.C5,  2.5, 0.26, 'pia'],
  [56.0, HZ.Bb4, 1.8, 0.24, 'pia'],
  [57.8, HZ.A4,  1.5, 0.22, 'pia'],
  [59.3, HZ.G4,  1.5, 0.20, 'pia'],
  [60.8, HZ.F4,  2.5, 0.22, 'pia'],
];

// ── Main synthesis loop ───────────────────────────────────────────────────────
const dry = new Float32Array(N);

for (let i = 0; i < N; i++) {
  const t  = i / RATE;
  let s = 0;

  // ════════════════════════════════════════════════════════════════
  // SECTION 1: Opening (0 → CUT1)  — layered entries
  // ════════════════════════════════════════════════════════════════
  if (t < CUT1) {
    const dur1 = CUT1;
    const lt   = t;

    // Bass cello drone — D2, enters quietly at t=1
    const bassEnv = adsr(lt, dur1, 2.0, 1.0, 0.85, 2.0);
    s += 0.28 * cello(HZ.D2, t) * bassEnv;

    // String pad — enters at t=13 (when both themes are present)
    if (lt > 13) {
      const padLt  = lt - 13;
      const padDur = dur1 - 13;
      const padEnv = adsr(padLt, padDur, 4.0, 2.0, 0.8, 2.0);
      s += 0.10 * stringPad(HZ.D3, t) * padEnv;
      s += 0.08 * stringPad(HZ.F3, t) * padEnv;
      s += 0.07 * stringPad(HZ.A3, t) * padEnv;
    }

    // Low brass enters at t=22 (building to the cut)
    if (lt > 22) {
      const blt = lt - 22;
      s += 0.20 * brass(HZ.D1, t) * adsr(blt, dur1 - 22, 1.5, 0.5, 0.9, 1.0);
      s += 0.10 * brass(HZ.F2, t) * adsr(blt, dur1 - 22, 2.0, 0.5, 0.9, 0.8);
    }

    // Heartbeat pulse (D2 double-tap every 2.5 bars at 72 BPM = ~5s)
    // Two taps: at t=2, 2.25; t=7, 7.25; t=12, 12.25; t=17, 17.25; t=22, 22.25
    const hbTimes = [2.0, 7.0, 12.0, 17.0, 22.0];
    for (const hb of hbTimes) {
      for (const offset of [0, 0.28]) {
        const hlt = lt - hb - offset;
        if (hlt >= 0 && hlt < 1.5)
          s += 0.18 * brass(HZ.D1, t) * Math.exp(-hlt * 3.5);
      }
    }
  }

  // ════════════════════════════════════════════════════════════════
  // SECTION 2: Conflict (CUT1 → CUT2)  — driving, intense
  // ════════════════════════════════════════════════════════════════
  if (t >= CUT1 && t < CUT2) {
    const lt      = t - CUT1;
    const dur2    = CUT2 - CUT1;
    const tension = lt / dur2;   // 0→1

    // Driving bass — staccato pulse at ~108 BPM (0.555s period)
    const bpm     = 90 + tension * 18;
    const period  = 60 / bpm;
    const gateAmp = gate(lt, period, 0.55);
    s += 0.30 * cello(HZ.D2, t) * gateAmp * adsr(lt, dur2, 0.1, 0.2, 0.9, 0.5);
    s += 0.18 * cello(HZ.D1, t) * gateAmp * adsr(lt, dur2, 0.2, 0.2, 0.9, 0.5);

    // Staccato strings — 8th note rhythm on D3
    const speriod = period / 2;
    const sgateAmp = gate(lt, speriod, 0.45);
    s += 0.15 * staccatoString(HZ.D3, t) * sgateAmp * adsr(lt, dur2, 0.5, 0.3, 0.85, 0.5);
    s += 0.10 * staccatoString(HZ.F3, t) * sgateAmp * adsr(lt, dur2, 0.8, 0.3, 0.85, 0.5);

    // Tension chord — Ab3 enters at lt=4
    if (lt > 4) {
      s += 0.12 * (tension * 0.7 + 0.3) * stringPad(HZ.Ab3, t);
      s += 0.08 * (tension * 0.5 + 0.3) * stringPad(HZ.Eb3, t);
    }

    // Timpani — hits on beat 1 and 3 of each bar
    const barLen = period * 4;
    const beatPos = lt % barLen;
    for (const beatOff of [0, period * 2]) {
      const blt2 = beatPos - beatOff;
      if (blt2 >= 0 && blt2 < 0.8)
        s += 0.25 * timpani(HZ.D2, t, blt2) * adsr(lt, dur2, 4.0, 1.0, 0.9, 1.0);
    }

    // Brass punctuation — on beat 2 and 4 (enters at lt=8)
    if (lt > 8) {
      for (const beatOff of [period, period * 3]) {
        const blt3 = (lt % barLen) - beatOff;
        if (blt3 >= 0 && blt3 < 0.35)
          s += 0.20 * brass(HZ.F2, t) * Math.exp(-blt3 * 6) * ((lt - 8) / 5);
      }
    }

    // Full string swell for the last 8 seconds (approaching BRAAAM)
    if (lt > dur2 - 8) {
      const swellLt = lt - (dur2 - 8);
      const swellAmp = swellLt / 8;
      s += 0.22 * swellAmp * stringPad(HZ.D3, t);
      s += 0.16 * swellAmp * stringPad(HZ.F3, t);
      s += 0.14 * swellAmp * stringPad(HZ.Ab3, t);
      s += 0.10 * swellAmp * stringPad(HZ.C4, t);
    }

    // ── BRAAAM: last 3 seconds (lt > dur2 - 3)
    if (lt > dur2 - 3.0) {
      const blt4 = lt - (dur2 - 3.0);
      const braaamEnv = adsr(blt4, 3.0, 0.05, 0.3, 0.85, 1.0);
      // Dense cluster: D + F + Ab + C — diminished 7th
      s += 0.30 * brass(HZ.D1, t) * braaamEnv;
      s += 0.25 * brass(HZ.F1, t) * braaamEnv;
      s += 0.20 * brass(HZ.G1, t) * braaamEnv;  // slightly off for BRAAAM dissonance
      s += 0.18 * brass(HZ.Bb2, t)* braaamEnv;
      // Decay into silence for the last 1.2s
      if (blt4 > 1.8) s *= Math.max(0, 1 - (blt4 - 1.8) / 1.2);
    }
  }

  // ════════════════════════════════════════════════════════════════
  // SECTION 3: Resolution (CUT2 → END) — silence then piano
  // ════════════════════════════════════════════════════════════════
  if (t >= CUT2) {
    const lt   = t - CUT2;
    const dur3 = END - CUT2;

    // 1 second of true silence after the cut
    if (lt < 1.0) {
      // nothing — this IS the silence
    } else {
      const lt2 = lt - 1.0;

      // F major pad — enters softly at lt=1
      const padEnv = adsr(lt2, dur3 - 1.0, 3.0, 1.5, 0.82, 5.0);
      s += 0.14 * stringPad(HZ.F3, t) * padEnv;
      s += 0.11 * stringPad(HZ.A3, t) * padEnv;
      s += 0.09 * stringPad(HZ.C4, t) * padEnv;

      // Bass — F2 (the resolution root, enters at lt=3)
      if (lt2 > 2.0)
        s += 0.18 * cello(HZ.F2, t) * adsr(lt2 - 2.0, dur3 - 3.0, 2.0, 1.0, 0.85, 4.0);

      // High shimmer
      const shimmer = 0.5 + 0.5 * Math.sin(PI2 * 0.22 * t);
      s += 0.03 * shimmer * stringPad(HZ.A5, t) * padEnv;
    }
  }

  // ── Scheduled note events ─────────────────────────────────────────────────
  for (const [startT, freq, dur, amp, inst] of NOTES) {
    const lt = t - startT;
    if (lt < -0.1 || lt > dur + 2.0) continue;

    if (inst === 'cel') {
      s += amp * cello(freq, t) * adsr(lt, dur, 0.08, 0.25, 0.8, 0.6);
    } else if (inst === 'vln') {
      s += amp * violin(freq, t) * adsr(lt, dur, 0.06, 0.20, 0.8, 0.5);
    } else if (inst === 'pia') {
      // Piano in Section 1 uses smooth notes; in Section 2 uses staccato
      if (startT < CUT1) {
        s += amp * piano(freq, t) * adsr(lt, dur, 0.02, 0.15, 0.75, 0.6);
      } else if (startT < CUT2) {
        // Staccato piano for conflict — short and percussive
        s += amp * piano(freq, t) * pianoDecay(lt, 5.5) * (lt >= 0 && lt < dur + 0.3 ? 1 : 0);
      } else {
        // Resolution piano — warm and singing
        s += amp * piano(freq, t) * adsr(lt, dur, 0.03, 0.20, 0.80, 0.8);
      }
    }
  }

  dry[i] = s;
}

// ── Reverb: 4-tap comb ────────────────────────────────────────────────────────
const d1=Math.floor(RATE*0.022), d2=Math.floor(RATE*0.052);
const d3=Math.floor(RATE*0.110), d4=Math.floor(RATE*0.200);
const wet = new Float32Array(N);
for (let i = 0; i < N; i++) {
  wet[i] = dry[i];
  if (i>d1) wet[i] += dry[i-d1] * 0.28;
  if (i>d2) wet[i] += dry[i-d2] * 0.16;
  if (i>d3) wet[i] += dry[i-d3] * 0.09;
  if (i>d4) wet[i] += dry[i-d4] * 0.05;
}

// ── Global fade in/out ────────────────────────────────────────────────────────
for (let i = 0; i < N; i++) {
  const t = i / RATE;
  wet[i] *= Math.min(1, t / 1.5)                    // fade in 1.5s
           * Math.min(1, (TOTAL_SECS - t) / 3.0);   // fade out last 3s
}

// Ensure the silence gap (CUT2 → CUT2+1s) is truly silent
const silStart = Math.floor(CUT2 * RATE);
const silEnd   = Math.floor((CUT2 + 0.95) * RATE);
for (let i = silStart; i < silEnd && i < N; i++) wet[i] *= 0;

// ── Normalize to -3 dBFS ─────────────────────────────────────────────────────
let peak = 0;
for (const s of wet) if (Math.abs(s) > peak) peak = Math.abs(s);
const gain = peak > 0 ? 0.72 / peak : 1;
for (let i = 0; i < N; i++) wet[i] *= gain;

// ── Write WAV ─────────────────────────────────────────────────────────────────
function writeWav(filepath, samples, sampleRate) {
  const dataLen = samples.length * 2;
  const buf     = Buffer.alloc(44 + dataLen);
  buf.write('RIFF', 0);  buf.writeUInt32LE(36 + dataLen, 4);
  buf.write('WAVE', 8);  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);  buf.writeUInt16LE(16, 34);
  buf.write('data', 36); buf.writeUInt32LE(dataLen, 40);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filepath, buf);
  console.log(`Written: ${path.basename(filepath)}  (${(buf.length/1024/1024).toFixed(2)} MB, ${TOTAL_SECS}s)`);
}

const out = path.join(__dirname, '..', 'public', 'audio', 'music.wav');
writeWav(out, wet, RATE);
console.log('Done.');
