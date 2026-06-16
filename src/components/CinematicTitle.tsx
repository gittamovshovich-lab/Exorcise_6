import React from "react";
import { useCurrentFrame } from "remotion";
import { fadeIn, slideUpY, scaleIn } from "../utils/animations";
import { COLORS, FONTS } from "../utils/colors";

interface CinematicTitleProps {
  line1: string;
  line2?: string;
  startFrame?: number;
  line1Color?: string;
  line2Color?: string;
}

export const CinematicTitle: React.FC<CinematicTitleProps> = ({
  line1,
  line2,
  startFrame = 0,
  line1Color = COLORS.heroText,
  line2Color = COLORS.gryffindorGold,
}) => {
  const frame = useCurrentFrame();

  const line1Opacity = fadeIn(frame, startFrame, 25);
  const line1Y = slideUpY(frame, startFrame, 30, 25);
  const line1Scale = scaleIn(frame, startFrame, 1.05, 25);

  const line2Opacity = line2 ? fadeIn(frame, startFrame + 20, 25) : 0;
  const line2Y = line2 ? slideUpY(frame, startFrame + 20, 30, 25) : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 82,
          fontWeight: 900,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: line1Color,
          opacity: line1Opacity,
          transform: `translateY(${line1Y}px) scale(${line1Scale})`,
          textShadow: `0 0 40px rgba(26,71,42,0.9), 0 0 80px rgba(26,71,42,0.5), 0 4px 24px rgba(0,0,0,0.8)`,
        }}
      >
        {line1}
      </div>
      {line2 && (
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 54,
            fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: line2Color,
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
            textShadow: `0 0 30px rgba(211,166,37,0.7), 0 2px 12px rgba(0,0,0,0.9)`,
          }}
        >
          {line2}
        </div>
      )}
    </div>
  );
};
