/**
 * Procedural cinematic background music synthesizer.
 * Generates a 62-second WAV file — D minor → F major arc.
 * Three sections mirror the three video scenes.
 * No external dependencies — pure Node.js math.
 */

'use strict';
const fs   = require('fs');
const path = require('path');

const RATE       = 44100;          // Hz
const TOTAL_SECS = 62;             // slightly longer than 60 for tail
const N          = RATE * TOTAL_SECS;

// ── Frequencies ──────────────────────────────────────────────────────────────
const F = {
  D2:73.42,  F2:87.31,  A2:110.0,  C3:130.81,
  D3:146.83, E3:164.81, F3:174.61, G3:196.0,
  A3:220.0,  Bb3:233.08,Ab3:207.65,C4:261.63,
  D4:293.66, E4:329.63, F4:349.23, G4:392.0,
  A4:440.0,  Bb4:466.16,C5:523.25, D5:587.33,
  A5:880.0,  C6:1046.5
};

// ── Basic oscillators ─────────────────────────────────────────────────────────
const PI2 = 2 * Math.PI;

// Cello/bass — odd-harmonic-rich for warmth
function cello(freq, t) {
  const vib = 1 + 0.003 * Math.sin(PI2 * 5.5 * t);   // subtle vibrato
  return (
    1.0  * Math.sin(PI2 * freq * 1 * vib * t) +
    0.65 * Math.sin(PI2 * freq * 2       * t) +
    0.45 * Math.sin(PI2 * freq * 3 * vib * t) +
    0.25 * Math.sin(PI2 * freq * 4       * t) +
    0.12 * Math.sin(PI2 * freq * 5       * t)
  ) / 2.47;
}

// String pad — slightly detuned chorus for ensemble richness
function strings(freq, t) {
  const d = 0.002;
  return (
    Math.sin(PI2 * freq * (1 - d)   * t) +
    Math.sin(PI2 * freq *  1         * t) +
    Math.sin(PI2 * freq * (1 + d)   * t) +
    0.45 * Math.sin(PI2 * freq * 2  * t) +
    0.2  * Math.sin(PI2 * freq * 3  * t)
  ) / 3.65;
}

// Piano — bright attack with harmonic richness
function piano(freq, t) {
  return (
    1.0  * Math.sin(PI2 * freq * 1 * t) +
    0.85 * Math.sin(PI2 * freq * 2 * t) +
    0.5  * Math.sin(PI2 * freq * 3 * t) +
    0.3  * Math.sin(PI2 * freq * 4 * t) +
    0.15 * Math.sin(PI2 * freq * 5 * t) +
    0.07 * Math.sin(PI2 * freq * 6 * t)
  ) / 2.87;
}

// Celesta/bell — inharmonic partials for sparkle
function celesta(freq, t) {
  return (
    1.0  * Math.sin(PI2 * freq * 1.0  * t) +
    0.6  * Math.sin(PI2 * freq * 2.76 * t) +
    0.3  * Math.sin(PI2 * freq * 5.4  * t) +
    0.15 * Math.sin(PI2 * freq * 8.93 * t)
  ) / 2.05;
}

// ── Envelope helpers ──────────────────────────────────────────────────────────
function adsr(lt, dur, a, d, s, r) {
  if (lt < 0 || lt > dur) return 0;
  if (lt < a)         return lt / a;
  if (lt < a + d)     return 1 - (1 - s) * (lt - a) / d;
  if (lt < dur - r)   return s;
  return s * (dur - lt) / r;
}

function noteEnv(lt, dur, attack = 0.01, release = 0.4) {
  return adsr(lt, dur, attack, 0.1, 0.85, release);
}

// Exponential piano decay
function pianoEnv(lt, decay = 3.5) {
  return lt >= 0 ? Math.exp(-lt * decay) : 0;
}

// ── Main render loop ──────────────────────────────────────────────────────────
const dry = new Float32Array(N);

// Section boundaries (seconds)
const S1 = 21;   // 0 → S1 : Opening
const S2 = 46;   // S1 → S2: Conflict
const S3 = 62;   // S2 → S3: Resolution

// ── Melody note lists ─────────────────────────────────────────────────────────
// [globalTimeSec, freq, durationSec, amplitudeScale, instrument]
const melodyNotes = [
  // Section 1 — sparse celesta melody over D minor
  [ 8.0,  F.A4,  1.8, 0.22, 'cel'], [ 9.5,  F.G4,  1.5, 0.18, 'cel'],
  [11.5,  F.F4,  2.0, 0.20, 'cel'], [14.0,  F.A4,  1.5, 0.18, 'cel'],
  [16.0,  F.D4,  2.5, 0.25, 'cel'], [18.5,  F.F4,  2.0, 0.18, 'cel'],

  // Section 2 — dramatic piano hits
  [22.0,  F.D4,  0.6, 0.30, 'pia'], [23.5,  F.F4,  0.6, 0.30, 'pia'],
  [25.0, F.Ab3,  0.8, 0.28, 'pia'], [27.0,  F.C4,  0.8, 0.28, 'pia'],
  [29.0,  F.D4,  0.5, 0.35, 'pia'], [30.5,  F.E4,  0.5, 0.35, 'pia'],
  [32.0,  F.F4,  0.6, 0.35, 'pia'], [33.5,  F.G4,  0.6, 0.38, 'pia'],
  [35.0,  F.A4,  0.7, 0.40, 'pia'], [36.5, F.Bb4,  0.8, 0.42, 'pia'],
  [38.0,  F.C5,  1.0, 0.45, 'pia'], [39.5,  F.D5,  1.2, 0.48, 'pia'],
  [41.5,  F.C5,  1.5, 0.45, 'pia'], [43.0,  F.A4,  1.0, 0.40, 'pia'],

  // Section 3 — warm piano resolution in F major
  [47.0,  F.F4,  2.0, 0.32, 'pia'], [49.5,  F.A4,  2.0, 0.32, 'pia'],
  [52.0,  F.C5,  2.5, 0.30, 'pia'], [54.5, F.Bb4,  1.5, 0.28, 'pia'],
  [56.0,  F.G4,  1.5, 0.26, 'pia'], [57.5,  F.F4,  4.0, 0.25, 'pia'],
  // Celesta shimmer in resolution
  [47.5,  F.C5,  2.0, 0.14, 'cel'], [50.5,  F.A5,  2.0, 0.10, 'cel'],
  [53.0,  F.C6,  2.5, 0.08, 'cel'],
];

// ── Per-sample render ─────────────────────────────────────────────────────────
for (let i = 0; i < N; i++) {
  const t = i / RATE;
  let s = 0;

  // ── SECTION 1: Opening ────────────────────────────────────────────────────
  if (t < S1) {
    const lt = t;
    const dur = S1;

    // Bass cello — D2 whole scene
    s += 0.28 * cello(F.D2, t) * adsr(lt, dur, 3.0, 2.0, 0.85, 3.0);

    // Pad chord D minor — slow fade in
    const padAmp = adsr(lt, dur, 5.0, 2.0, 0.9, 2.0);
    s += 0.14 * strings(F.D3, t) * padAmp;
    s += 0.12 * strings(F.F3, t) * padAmp;
    s += 0.10 * strings(F.A3, t) * padAmp;

    // High shimmer (A5 with slow tremolo)
    const shimmer = 0.5 + 0.5 * Math.sin(PI2 * 0.25 * t);
    s += 0.04 * shimmer * celesta(F.A5, t) * padAmp;
  }

  // ── SECTION 2: Conflict ───────────────────────────────────────────────────
  if (t >= S1 && t < S2) {
    const lt = t - S1;
    const dur = S2 - S1;
    const tension = lt / dur;  // 0 → 1

    // Driving bass cello (detached rhythm) — note gates at 8th note intervals
    // ~80 BPM → 100 BPM (accelerando via tension)
    const bpm = 80 + tension * 20;
    const eighth = 60 / bpm / 2;
    const gatePhase = (t % eighth) / eighth;
    const gate = gatePhase < 0.55 ? 1 : 0;           // 55% duty cycle
    s += 0.24 * cello(F.D2, t) * gate * adsr(lt, dur, 0.5, 0.5, 0.9, 1.0);

    // Tension chord: D3 + F3 + Ab3 (diminished 7th feel)
    s += 0.12 * strings(F.D3, t) * adsr(lt, dur, 1.0, 0.5, 0.9, 1.5);
    s += 0.10 * strings(F.F3, t) * adsr(lt, dur, 1.5, 0.5, 0.9, 1.5);
    s += 0.10 * tension * strings(F.Ab3, t) * adsr(lt, dur, 2.0, 0.5, 0.9, 1.5);
    s += 0.08 * tension * strings(F.C4,  t) * adsr(lt, dur, 2.5, 0.5, 0.9, 1.5);

    // Climax swell (last 8 seconds)
    if (lt > dur - 8) {
      const clx = (lt - (dur - 8)) / 8;
      s += 0.18 * clx * strings(F.F3, t);
      s += 0.14 * clx * strings(F.Ab3, t);
      s += 0.10 * clx * strings(F.C4, t);
      s += 0.06 * clx * strings(F.D4, t);
    }

    // White-flash decrescendo — last 1.2 seconds
    if (lt > dur - 1.2) {
      s *= Math.max(0, 1 - (lt - (dur - 1.2)) / 1.2);
    }
  }

  // ── SECTION 3: Resolution ────────────────────────────────────────────────
  if (t >= S2) {
    const lt = t - S2;
    const dur = S3 - S2;

    // Bass cello — F2 (resolves to F major)
    s += 0.22 * cello(F.F2, t) * adsr(lt, dur, 2.0, 1.5, 0.85, 5.0);

    // F major pad (the emotional release)
    const padAmp3 = adsr(lt, dur, 2.5, 1.5, 0.88, 5.0);
    s += 0.16 * strings(F.F3, t) * padAmp3;
    s += 0.13 * strings(F.A3, t) * padAmp3;
    s += 0.10 * strings(F.C4, t) * padAmp3;

    // Distant shimmer
    const shimmer3 = 0.5 + 0.5 * Math.sin(PI2 * 0.2 * t);
    s += 0.04 * shimmer3 * celesta(F.A5, t) * padAmp3;
  }

  // ── Melody / note events ──────────────────────────────────────────────────
  for (const [startT, freq, dur, amp, inst] of melodyNotes) {
    const lt = t - startT;
    if (lt < 0 || lt > dur + 1.0) continue;  // skip irrelevant notes fast

    if (inst === 'cel') {
      s += amp * celesta(freq, t) * noteEnv(lt, dur, 0.01, 0.6);
    } else {
      s += amp * piano(freq, t) * pianoEnv(lt, 3.8) * (lt >= 0 && lt <= dur + 0.5 ? 1 : 0);
    }
  }

  dry[i] = s;
}

// ── Reverb (3-tap comb) ───────────────────────────────────────────────────────
const d1 = Math.floor(RATE * 0.028);   // 28ms
const d2 = Math.floor(RATE * 0.065);   // 65ms
const d3 = Math.floor(RATE * 0.130);   // 130ms
const wet = new Float32Array(N);
for (let i = 0; i < N; i++) {
  wet[i] = dry[i];
  if (i > d1) wet[i] += dry[i - d1] * 0.30;
  if (i > d2) wet[i] += dry[i - d2] * 0.18;
  if (i > d3) wet[i] += dry[i - d3] * 0.10;
}

// ── Global fade in / out ──────────────────────────────────────────────────────
for (let i = 0; i < N; i++) {
  const t = i / RATE;
  const fadeIn  = Math.min(1, t / 2.5);
  const fadeOut = Math.min(1, (TOTAL_SECS - t) / 3.0);
  wet[i] *= fadeIn * fadeOut;
}

// ── Normalize to -3 dBFS ─────────────────────────────────────────────────────
let peak = 0;
for (const s of wet) if (Math.abs(s) > peak) peak = Math.abs(s);
const gain = peak > 0 ? (0.7 / peak) : 1;
for (let i = 0; i < N; i++) wet[i] *= gain;

// ── Write WAV (16-bit mono PCM) ───────────────────────────────────────────────
function writeWav(filepath, samples, sampleRate) {
  const dataLen = samples.length * 2;
  const buf = Buffer.alloc(44 + dataLen);
  buf.write('RIFF', 0);            buf.writeUInt32LE(36 + dataLen, 4);
  buf.write('WAVE', 8);            buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);       buf.writeUInt16LE(1, 20);   // PCM
  buf.writeUInt16LE(1, 22);        // mono
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);        buf.writeUInt16LE(16, 34);  // 16-bit
  buf.write('data', 36);           buf.writeUInt32LE(dataLen, 40);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filepath, buf);
  console.log(`Written: ${path.basename(filepath)}  (${(buf.length/1024/1024).toFixed(2)} MB)`);
}

const outPath = path.join(__dirname, '..', 'public', 'audio', 'music.wav');
writeWav(outPath, wet, RATE);
console.log('Music generation complete.');
