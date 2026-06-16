import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONTS } from "../utils/colors";
import { fadeIn, fadeOut } from "../utils/animations";
import { Subtitle } from "../components/Subtitle";

// Scene 3: 390 frames = 13 seconds (global 1410–1799)
// Enters from SILENCE (1s) then solo piano
//
// Beat grid @ 66 BPM (1 beat ≈ 27 frames):
//  [local   0– 40]  Pure black — silence from BRAAAM drop
//  [local  40–130]  Dawn fades in, characters appear, Draco card
//  [local 130–220]  Ron card
//  [local  30–155]  narrator3.wav — "When the smoke cleared…"
//  [local 190–320]  narrator4.wav — "Some battles are fought…"
//  [local 280–370]  Epigraph — final title card
//  [local 360–390]  Fade to white

export const SceneResolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Silence hold — first 40 frames are near-black (the 1s silence in music)
  const silenceHold = interpolate(frame, [0, 40, 55], [0, 0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const dawnProgress = interpolate(frame, [40, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const bgScale = interpolate(frame, [0, durationInFrames], [1.06, 0.97], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const craneY = interpolate(frame, [40, durationInFrames], [0, -55], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Character cards
  const dracoCardOpacity = Math.min(fadeIn(frame, 55, 22), fadeOut(frame, 185, 18));
  const ronCardOpacity   = Math.min(fadeIn(frame, 145, 22), fadeOut(frame, 295, 18));

  const epigraphOpacity  = Math.min(fadeIn(frame, 275, 35), fadeOut(frame, durationInFrames - 12, 12));

  // Final white fade — matches music's 3s fade-out
  const whiteFade = interpolate(frame, [durationInFrames - 36, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Horizon glow
  const horizonGlow = interpolate(frame, [40, durationInFrames * 0.7, durationInFrames], [0.15, 0.55, 0.85], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Dawn color shift
  const dawnR = Math.floor(interpolate(dawnProgress, [0, 1], [8,  40]));
  const dawnG = Math.floor(interpolate(dawnProgress, [0, 1], [12, 28]));
  const dawnB = Math.floor(interpolate(dawnProgress, [0, 1], [10, 18]));

  return (
    <div style={{ width:"100%", height:"100%", overflow:"hidden", position:"relative", background: "#000000" }}>

      {/* Dawn sky */}
      <div style={{
        position:"absolute", inset:0, opacity: silenceHold,
        transform: `scale(${bgScale}) translateY(${craneY}px)`,
        background: `radial-gradient(ellipse at 50% 20%, rgba(${dawnR+28},${dawnG+18},${dawnB},0.85) 0%, rgba(${dawnR},${dawnG},${dawnB},0.97) 40%, rgba(${Math.max(0,dawnR-4)},${Math.max(0,dawnG-4)},${Math.max(0,dawnB-4)},1) 100%)`,
      }} />

      {/* Horizon glow */}
      <div style={{
        position:"absolute", bottom:"30%", left:0, right:0, height:"18%",
        background: `linear-gradient(to top, rgba(211,166,37,${horizonGlow*0.28}) 0%, rgba(211,166,37,${horizonGlow*0.12}) 50%, transparent 100%)`,
        opacity: silenceHold, pointerEvents:"none",
      }} />

      {/* Ground / courtyard */}
      <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"30%", background:"rgba(10,10,8,0.92)", borderTop:"1px solid rgba(100,80,40,0.28)", opacity: silenceHold }} />

      {/* Rubble */}
      {[0.04, 0.17, 0.41, 0.60, 0.77, 0.91].map((x, i) => (
        <div key={i} style={{
          position:"absolute", bottom:"28%", left:`${x*100}%`,
          width:`${2+(i%3)*3}%`, height:`${2+(i%4)}%`,
          background:"rgba(60,50,40,0.72)", borderRadius:"2px 2px 0 0",
          transform:`rotate(${(i%3-1)*7}deg)`, opacity: silenceHold,
        }} />
      ))}

      {/* Hogwarts silhouette */}
      <div style={{
        position:"absolute", bottom:"30%", left:"50%",
        transform:`translateX(-50%) scale(${bgScale}) translateY(${craneY*0.1}px)`,
        display:"flex", gap:3, alignItems:"flex-end", opacity: 0.38 * silenceHold,
      }}>
        {[58,88,108,72,92,48,78,62].map((h, i) => (
          <div key={i} style={{ width:18+(i%3)*8, height:h, background:"rgba(20,15,10,0.92)", borderTop:"1px solid rgba(100,80,40,0.18)" }} />
        ))}
      </div>

      {/* Draco figure */}
      <div style={{ position:"absolute", bottom:"29%", left:"23%", opacity: Math.min(fadeIn(frame, 45, 28), 0.82) * silenceHold, transform:`translateY(${craneY*0.3}px)` }}>
        <div style={{ width:11, height:68, background:`linear-gradient(to top,${COLORS.slytherinGreen}88,${COLORS.slytherinSilver}44)`, borderRadius:2, margin:"0 auto", boxShadow:`0 0 18px 5px ${COLORS.slytherinGreen}22` }} />
        <div style={{ fontFamily:FONTS.heading, fontSize:9, letterSpacing:"0.2em", color:COLORS.slytherinSilver, opacity:0.55, textAlign:"center", marginTop:4 }}>DRACO</div>
      </div>

      {/* Ron + family */}
      <div style={{ position:"absolute", bottom:"29%", right:"21%", opacity: Math.min(fadeIn(frame, 45, 28), 0.82) * silenceHold, transform:`translateY(${craneY*0.3}px)`, display:"flex", gap:7, alignItems:"flex-end" }}>
        {[0.5, 0.7].map((h, i) => <div key={i} style={{ width:7, height:48*h, background:`rgba(211,166,37,0.28)`, borderRadius:2 }} />)}
        <div style={{ width:12, height:70, background:`linear-gradient(to top,${COLORS.gryffindorRed}88,${COLORS.gryffindorGold}66)`, borderRadius:2, boxShadow:`0 0 18px 5px ${COLORS.gryffindorGold}22` }} />
        <div style={{ position:"absolute", bottom:-17, left:"50%", transform:"translateX(-50%)", fontFamily:FONTS.heading, fontSize:9, letterSpacing:"0.2em", color:COLORS.gryffindorGold, opacity:0.55, whiteSpace:"nowrap" }}>RON</div>
      </div>

      {/* Draco character card — narrator3 sync */}
      <div style={{ position:"absolute", top:"18%", left:"6%", opacity: dracoCardOpacity * silenceHold }}>
        <div style={{ borderLeft:`3px solid ${COLORS.slytherinGreen}`, padding:"14px 20px", background:"rgba(13,27,15,0.82)" }}>
          <div style={{ fontFamily:FONTS.display, fontSize:26, color:COLORS.slytherinSilver, letterSpacing:"0.1em", marginBottom:6 }}>Draco Malfoy</div>
          <div style={{ fontFamily:FONTS.body, fontSize:16, fontStyle:"italic", color:COLORS.slytherinHighlight, opacity:0.92 }}>chose silence over cruelty</div>
        </div>
      </div>

      {/* Ron character card */}
      <div style={{ position:"absolute", top:"18%", right:"6%", opacity: ronCardOpacity * silenceHold }}>
        <div style={{ borderRight:`3px solid ${COLORS.gryffindorGold}`, padding:"14px 20px", background:"rgba(61,0,0,0.75)", textAlign:"right" }}>
          <div style={{ fontFamily:FONTS.display, fontSize:26, color:COLORS.gryffindorGold, letterSpacing:"0.1em", marginBottom:6 }}>Ron Weasley</div>
          <div style={{ fontFamily:FONTS.body, fontSize:16, fontStyle:"italic", color:COLORS.gryffindorAmber, opacity:0.92 }}>chose loyalty over glory</div>
        </div>
      </div>

      {/* Final epigraph */}
      <div style={{ position:"absolute", top:"40%", left:"50%", transform:"translateX(-50%)", width:"58%", textAlign:"center", opacity: epigraphOpacity * silenceHold, pointerEvents:"none" }}>
        <div style={{ height:1, background:`linear-gradient(90deg,transparent,rgba(200,180,120,0.38),transparent)`, marginBottom:18 }} />
        <div style={{ fontFamily:FONTS.body, fontSize:24, fontStyle:"italic", color:COLORS.subtitleText, lineHeight:1.75, textShadow:"0 2px 12px rgba(0,0,0,0.96)" }}>
          Some battles are fought with wands.<br />The hardest ones are fought within.
        </div>
        <div style={{ height:1, background:`linear-gradient(90deg,transparent,rgba(200,180,120,0.38),transparent)`, marginTop:18 }} />
      </div>

      {/* Narrator subtitles */}
      {/* narrator3.wav global 1440 = local 30 */}
      <Subtitle text="When the smoke cleared — they both became something no one expected. Human." startFrame={30} endFrame={165} isNarration character="narrator" />
      {/* narrator4.wav global 1600 = local 190 */}
      <Subtitle text="Some battles are fought with wands. The hardest ones are fought within." startFrame={190} endFrame={350} isNarration character="narrator" />

      {/* Vignette */}
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at center, transparent 33%, rgba(0,0,0,0.78) 100%)", pointerEvents:"none", opacity: silenceHold }} />

      {/* White fade out */}
      <div style={{ position:"absolute", inset:0, background:"#FFFFFF", opacity:whiteFade, pointerEvents:"none" }} />

      {/* Green/gold blend in sky */}
      <div style={{
        position:"absolute", inset:0,
        background:`linear-gradient(135deg,rgba(26,71,42,${dawnProgress*0.12}) 0%,transparent 50%,rgba(211,166,37,${dawnProgress*0.10}) 100%)`,
        pointerEvents:"none", opacity: silenceHold,
      }} />
    </div>
  );
};
