import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONTS } from "../utils/colors";
import { fadeIn, fadeOut } from "../utils/animations";
import { Subtitle } from "../components/Subtitle";
import { TypewriterText } from "../components/TypewriterText";
import { ImpactWord } from "../components/ImpactWord";

// Scene 2: 630 frames = 21 seconds (global 780–1409)
// Beat grid @ 108 BPM (1 beat ≈ 16.7 frames):
//
//  [local   0–90 ]  Phase 1: Draco nameplate (Slytherin green)
//  [local  90–180]  Phase 2: Ron nameplate (Gryffindor red/gold)
//  [local 180–380]  Phase 3: Duel intercut + camera shake
//  [local 200–310]  Impact word "BLOOD"
//  [local 310–420]  Impact word "AND BELIEF"
//  [local 370–490]  Phase 4: Split-screen face-off
//  [local  60–190]  Narration subtitle (narrator2.wav)
//  [local 430–570]  Draco dialogue card + draco1.wav
//  [local 560–629]  Ron dialogue card + ron1.wav
//  [local 550–629]  White flash buildup (BRAAAM → silence)

export const SceneConflict: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOpacity = Math.min(fadeIn(frame, 0, 15), fadeOut(frame, durationInFrames - 12, 12));

  // Phase opacities
  const phase1Opacity = Math.min(fadeIn(frame, 0, 18), fadeOut(frame, 72, 18));
  const phase2Opacity = Math.min(fadeIn(frame, 90, 18), fadeOut(frame, 162, 18));
  const phase3Opacity = Math.min(fadeIn(frame, 180, 14), fadeOut(frame, 360, 18));
  const phase4Opacity = Math.min(fadeIn(frame, 370, 18), fadeOut(frame, 480, 18));

  // Camera shake during duel (sync to 108 BPM = 16.7 fpb)
  const inDuel = frame > 180 && frame < 380;
  const shakeX = inDuel ? interpolate((frame * 1.7) % 8, [0,2,4,6,7], [0,2,0,-2,0], { extrapolateLeft:"clamp",extrapolateRight:"clamp" }) * 0.9 : 0;
  const shakeY = inDuel ? interpolate((frame * 1.3) % 6, [0,2,4,5], [0,-1.5,1.5,0], { extrapolateLeft:"clamp",extrapolateRight:"clamp" }) * 0.8 : 0;

  // Flash — synchronized with BRAAAM in music (last ~3s = frames 540–629)
  const flashOpacity = frame > 540 && frame < 630
    ? interpolate(frame, [540, 570, 595, 625, 630], [0, 0.7, 1, 0.5, 0], { extrapolateLeft:"clamp",extrapolateRight:"clamp" })
    : 0;

  // Slow-mo grade during duel peak
  const slowmoGrade = frame > 310 && frame < 390
    ? interpolate(frame, [310, 350, 390], [0, 0.35, 0], { extrapolateLeft:"clamp",extrapolateRight:"clamp" })
    : 0;

  return (
    <div style={{
      width: "100%", height: "100%", overflow: "hidden",
      opacity: sceneOpacity, position: "relative",
      transform: `translate(${shakeX}px, ${shakeY}px)`,
    }}>

      {/* ── PHASE 1: Draco / Slytherin ─────────────────────────────────── */}
      <div style={{ position: "absolute", inset: 0, opacity: phase1Opacity, background: `radial-gradient(ellipse at 35% 45%, #0D1B0F 0%, #060E08 100%)` }}>
        {[0.12, 0.32, 0.68, 0.88].map((x, i) => (
          <div key={i} style={{
            position: "absolute", bottom: 0, left: `${x * 100}%`, width: 5, height: "62%",
            background: `linear-gradient(to top, ${COLORS.slytherinGreen}99, transparent)`,
            boxShadow: `0 0 28px 9px ${COLORS.slytherinGreen}44`,
          }} />
        ))}
        <div style={{ position: "absolute", top: "33%", left: "50%", transform: "translateX(-50%)", textAlign: "center", opacity: fadeIn(frame, 15, 25) }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 66, color: COLORS.slytherinSilver, letterSpacing: "0.15em", textShadow: `0 0 40px ${COLORS.slytherinGreen}88` }}>
            Draco Malfoy
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 12, letterSpacing: "0.42em", color: COLORS.slytherinHighlight, marginTop: 10, opacity: 0.82 }}>
            SLYTHERIN · HEIR OF MALFOY MANOR
          </div>
          <div style={{ marginTop: 14, height: 1, background: `linear-gradient(90deg, transparent, ${COLORS.slytherinGreen}, transparent)`, width: "80%", margin: "14px auto 0" }} />
        </div>
      </div>

      {/* ── PHASE 2: Ron / Gryffindor ──────────────────────────────────── */}
      <div style={{ position: "absolute", inset: 0, opacity: phase2Opacity, background: `radial-gradient(ellipse at 65% 45%, #3D0000 0%, #1A0000 60%, #0A0000 100%)` }}>
        {[0.18, 0.48, 0.82].map((x, i) => (
          <div key={i} style={{
            position: "absolute", bottom: 0, left: `${x * 100}%`, width: 7, height: "52%",
            background: `linear-gradient(to top, ${COLORS.gryffindorGold}77, transparent)`,
            boxShadow: `0 0 38px 14px ${COLORS.gryffindorRed}44`,
          }} />
        ))}
        <div style={{ position: "absolute", top: "33%", left: "50%", transform: "translateX(-50%)", textAlign: "center", opacity: fadeIn(frame, 105, 25) }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 66, color: COLORS.gryffindorGold, letterSpacing: "0.15em", textShadow: `0 0 40px ${COLORS.gryffindorRed}88` }}>
            Ron Weasley
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 12, letterSpacing: "0.42em", color: COLORS.gryffindorAmber, marginTop: 10, opacity: 0.82 }}>
            GRYFFINDOR · YOUNGEST WEASLEY SON
          </div>
          <div style={{ marginTop: 14, height: 1, background: `linear-gradient(90deg, transparent, ${COLORS.gryffindorGold}, transparent)`, width: "80%", margin: "14px auto 0" }} />
        </div>
      </div>

      {/* ── PHASE 3: Duel intercut ─────────────────────────────────────── */}
      <div style={{ position: "absolute", inset: 0, opacity: phase3Opacity }}>
        {/* Left — Slytherin half */}
        <div style={{ position: "absolute", top:0, left:0, width:"50%", height:"100%", background:"linear-gradient(135deg,#0D1B0F 0%,#152A1A 100%)", borderRight:"2px solid rgba(200,200,180,0.12)" }} />
        {/* Right — Gryffindor half */}
        <div style={{ position: "absolute", top:0, right:0, width:"50%", height:"100%", background:"linear-gradient(225deg,#3D0000 0%,#200000 100%)" }} />
        {/* Spell sparks */}
        {frame > 220 && frame < 370 && [...Array(10)].map((_, i) => {
          const sx = 45 + Math.sin(frame * 0.35 + i * 0.9) * 5;
          const sy = 38 + Math.cos(frame * 0.42 + i * 1.2) * 9;
          return (
            <div key={i} style={{
              position: "absolute", left: `${sx + i * 1.1}%`, top: `${sy}%`,
              width: 4 + (i % 3) * 4, height: 4 + (i % 3) * 4, borderRadius: "50%",
              background: i % 2 === 0 ? COLORS.slytherinHighlight : COLORS.gryffindorAmber,
              boxShadow: `0 0 10px 3px ${i % 2 === 0 ? COLORS.slytherinGreen : COLORS.gryffindorGold}`,
              opacity: frame % 3 === 0 ? 1 : 0.5,
            }} />
          );
        })}
      </div>

      {/* ── PHASE 4: Split-screen face-off ────────────────────────────── */}
      <div style={{ position: "absolute", inset: 0, opacity: phase4Opacity, display: "flex" }}>
        <div style={{ flex:1, background:"radial-gradient(ellipse at 60% 40%,#1A2F1A 0%,#0A150A 100%)", display:"flex", alignItems:"center", justifyContent:"center", borderRight:"1px solid rgba(200,200,180,0.1)", position:"relative" }}>
          <div style={{ fontFamily:FONTS.body, fontSize:150, color:COLORS.slytherinGreen, opacity:0.12, userSelect:"none" }}>D</div>
          <div style={{ position:"absolute", bottom:"20%", left:"50%", transform:"translateX(-50%)", fontFamily:FONTS.heading, fontSize:12, letterSpacing:"0.32em", color:COLORS.slytherinSilver }}>DRACO</div>
        </div>
        <div style={{ flex:1, background:"radial-gradient(ellipse at 40% 40%,#3D0000 0%,#1A0000 100%)", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
          <div style={{ fontFamily:FONTS.body, fontSize:150, color:COLORS.gryffindorRed, opacity:0.12, userSelect:"none" }}>R</div>
          <div style={{ position:"absolute", bottom:"20%", left:"50%", transform:"translateX(-50%)", fontFamily:FONTS.heading, fontSize:12, letterSpacing:"0.32em", color:COLORS.gryffindorGold }}>RON</div>
        </div>
      </div>

      {/* ── Impact words — synced to music beats ──────────────────────── */}
      <ImpactWord word="BLOOD"      startFrame={200} endFrame={305} color={COLORS.slytherinSilver} size={115} positionY="28%" />
      <ImpactWord word="AND BELIEF" startFrame={310} endFrame={415} color={COLORS.gryffindorGold}  size={90}  positionY="28%" />

      {/* ── Narration (narrator2.wav starts at global 840 = local 60) ─── */}
      <Subtitle text="Draco Malfoy was born into certainty. Ron Weasley chose it." startFrame={60} endFrame={195} isNarration character="narrator" />

      {/* ── Dialogue cards ────────────────────────────────────────────── */}
      {/* draco1.wav starts at global 1210 = local 430 */}
      <TypewriterText text="Nothing but a blood traitor in a borrowed life, Weasley." startFrame={430} endFrame={570} character="draco" />
      {/* ron1.wav starts at global 1340 = local 560 */}
      <TypewriterText text="My life is mine. That's something yours never was." startFrame={560} endFrame={629} character="ron" />

      {/* ── Flash (BRAAAM → silence → scene cut) ─────────────────────── */}
      <div style={{ position:"absolute", inset:0, background:"#FFFFFF", opacity:flashOpacity, pointerEvents:"none" }} />

      {/* Slow-mo grade overlay */}
      <div style={{ position:"absolute", inset:0, background:"rgba(0,0,30,0.3)", opacity:slowmoGrade, pointerEvents:"none" }} />

      {/* Vignette */}
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at center, transparent 28%, rgba(0,0,0,0.82) 100%)", pointerEvents:"none" }} />
    </div>
  );
};
