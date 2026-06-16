import React from "react";
import { useCurrentFrame } from "remotion";
import { slamIn, fadeIn, fadeOut } from "../utils/animations";
import { COLORS, FONTS } from "../utils/colors";

interface ImpactWordProps {
  word: string;
  startFrame: number;
  endFrame: number;
  color?: string;
  size?: number;
  positionY?: string;
}

export const ImpactWord: React.FC<ImpactWordProps> = ({
  word,
  startFrame,
  endFrame,
  color = COLORS.heroText,
  size = 120,
  positionY = "40%",
}) => {
  const frame = useCurrentFrame();
  const scale = slamIn(frame, startFrame, 1.5, 8);
  const opacity = Math.min(
    fadeIn(frame, startFrame, 6),
    fadeOut(frame, endFrame, 12)
  );

  return (
    <div
      style={{
        position: "absolute",
        top: positionY,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: size,
          fontWeight: 900,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color,
          textShadow: `
            0 0 20px ${color}88,
            0 0 60px ${color}44,
            0 4px 20px rgba(0,0,0,0.9)
          `,
        }}
      >
        {word}
      </div>
    </div>
  );
};
