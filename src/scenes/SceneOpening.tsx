import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONTS } from "../utils/colors";
import { fadeIn, fadeOut, slowZoom, slideUpY } from "../utils/animations";
import { Subtitle } from "../components/Subtitle";
import { CinematicTitle } from "../components/CinematicTitle";

// Scene 1: 780 frames = 26 seconds
// Beat grid @ 72 BPM (1 beat = 36 frames):
//  Beat  0 (f   0): cold black
//  Beat  2 (f  72): castle silhouette fades in
//  Beat  4 (f 144): heartbeat pulse visible
//  Beat  6 (f 216): left panel (Draco) appears
//  Beat  8 (f 288): right panel (Ron) appears
//  Beat 10 (f 360): title line 1 "TWO BOYS"
//  Beat 12 (f 432): title line 2 "ONE WAR"
//  Beat 17 (f 612): narrator subtitle starts
//  Beat 20 (f 720): music building — prepare for cut
//  Beat 21 (f 756): tension peaks, hard cut imminent

export const SceneOpening: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOpacity = Math.min(fadeIn(frame, 0, 40), fadeOut(frame, durationInFrames - 18, 18));
  const bgScale = slowZoom(frame, durationInFrames, 1, 1.1);

  const leftPanelOpacity  = fadeIn(frame, 210, 40);
  const rightPanelOpacity = fadeIn(frame, 285, 40);

  const fogOpacity = interpolate(frame, [0, 80, 130, 240], [0.7, 0.35, 0.45, 0.3], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const vignetteOpacity = interpolate(frame, [0, 60], [1, 0.72], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const yearOpacity = fadeIn(frame, 480, 25);

  // Heartbeat pulse — matches the low D2 double-tap in the music
  // Taps at t=2s (frame 60), t=7s (frame 210), t=12s (frame 360), t=17s (frame 510)
  const heartbeatScale = (() => {
    const taps = [60, 68, 210, 218, 360, 368, 510, 518];
    for (const tap of taps) {
      const lt = frame - tap;
      if (lt >= 0 && lt < 20) {
        return 1 + 0.015 * Math.exp(-lt * 0.4);
      }
    }
    return 1;
  })();

  return (
    <div style={{ width: "100%", height: "100%", background: COLORS.nearBlack, overflow: "hidden", opacity: sceneOpacity, position: "relative" }}>
      {/* Background */}
      <div style={{
        position: "absolute", inset: 0,
        transform: `scale(${bgScale * heartbeatScale})`,
        background: `radial-gradient(ellipse at 50% 30%, #1A2F1E 0%, #0A1A0D 40%, #050A05 100%)`,
      }} />

      {/* Castle silhouette towers */}
      <div style={{ position: "absolute", inset: 0, opacity: fadeIn(frame, 72, 50) }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            position: "absolute", bottom: 0,
            left: `${5 + i * 12}%`,
            width: `${2.5 + (i % 3) * 2}%`,
            height: `${28 + (i % 4) * 11}%`,
            background: "rgba(5,10,5,0.97)",
            borderTop: "1px solid rgba(26,71,42,0.35)",
          }} />
        ))}
        {[...Array(16)].map((_, i) => (
          <div key={`b${i}`} style={{
            position: "absolute",
            bottom: `${17 + (i % 5) * 7}%`,
            left: `${2 + i * 6.2}%`,
            width: "2%", height: "3.5%",
            background: "rgba(5,10,5,0.92)",
            border: "1px solid rgba(26,71,42,0.25)",
          }} />
        ))}
      </div>

      {/* Moon */}
      <div style={{
        position: "absolute", top: "9%", left: "50%",
        transform: "translateX(-50%)",
        width: 76, height: 76, borderRadius: "50%",
        background: "radial-gradient(circle, #E8E8D0 0%, #C0C0A0 60%, transparent 100%)",
        boxShadow: "0 0 55px 25px rgba(200,200,160,0.13)",
        opacity: fadeIn(frame, 40, 50),
      }} />

      {/* Fog */}
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse at 50% 70%, rgba(30,50,35,0.4) 0%, transparent 60%),
                     linear-gradient(to top, rgba(10,26,13,0.8) 0%, transparent 50%)`,
        opacity: fogOpacity,
      }} />

      {/* LEFT PANEL — Slytherin / Draco */}
      <div style={{ position: "absolute", top: "27%", left: "4%", width: "34%", opacity: leftPanelOpacity }}>
        <div style={{
          border: `1px solid ${COLORS.slytherinGreen}55`,
          borderLeft: `3px solid ${COLORS.slytherinGreen}`,
          padding: "16px 22px",
          background: "rgba(13,27,15,0.78)",
        }}>
          <div style={{ fontFamily: FONTS.heading, fontSize: 10, letterSpacing: "0.38em", color: COLORS.slytherinHighlight, marginBottom: 8, opacity: 0.85 }}>
            HOUSE MALFOY · SLYTHERIN
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 18, fontStyle: "italic", color: COLORS.slytherinSilver, lineHeight: 1.65 }}>
            "Pureblood. Pure ambition.<br />Pure certainty."
          </div>
          <div style={{ marginTop: 12, height: 1, background: `linear-gradient(90deg, ${COLORS.slytherinGreen}, transparent)` }} />
        </div>
      </div>

      {/* RIGHT PANEL — Gryffindor / Ron */}
      <div style={{ position: "absolute", top: "27%", right: "4%", width: "34%", opacity: rightPanelOpacity }}>
        <div style={{
          border: `1px solid ${COLORS.gryffindorGold}55`,
          borderRight: `3px solid ${COLORS.gryffindorGold}`,
          padding: "16px 22px",
          background: "rgba(61,0,0,0.65)",
          textAlign: "right",
        }}>
          <div style={{ fontFamily: FONTS.heading, fontSize: 10, letterSpacing: "0.38em", color: COLORS.gryffindorAmber, marginBottom: 8, opacity: 0.85 }}>
            HOUSE WEASLEY · GRYFFINDOR
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 18, fontStyle: "italic", color: COLORS.fog, lineHeight: 1.65 }}>
            "Seventh son.<br />First to choose."
          </div>
          <div style={{ marginTop: 12, height: 1, background: `linear-gradient(90deg, transparent, ${COLORS.gryffindorGold})` }} />
        </div>
      </div>

      {/* Centre seam */}
      <div style={{
        position: "absolute", top: "15%", bottom: "15%", left: "50%", width: 1,
        background: `linear-gradient(to bottom, transparent, rgba(200,200,180,0.22) 30%, rgba(200,200,180,0.22) 70%, transparent)`,
        opacity: Math.min(leftPanelOpacity, rightPanelOpacity),
        transform: "translateX(-50%)",
      }} />

      {/* Main title — beat 10 and 12 */}
      <CinematicTitle line1="Two Boys" line2="One War" startFrame={360} line1Color={COLORS.heroText} line2Color={COLORS.gryffindorGold} />

      {/* Year caption */}
      <div style={{
        position: "absolute", bottom: "22%", left: "50%", transform: "translateX(-50%)",
        fontFamily: FONTS.heading, fontSize: 13, letterSpacing: "0.42em",
        color: COLORS.dimText, opacity: yearOpacity, textTransform: "uppercase",
      }}>
        Hogwarts · 1991
      </div>

      {/* Narrator subtitle — matches narrator1.wav starting at global frame 200 */}
      <Subtitle text="Two boys. Two worlds. One war they never asked for." startFrame={200} endFrame={680} isNarration character="narrator" />

      {/* Vignette */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at center, transparent 38%, rgba(0,0,0,0.72) 100%)",
        opacity: vignetteOpacity, pointerEvents: "none",
      }} />
    </div>
  );
};
