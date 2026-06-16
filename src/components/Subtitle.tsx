import React from "react";
import { useCurrentFrame } from "remotion";
import { fadeIn, fadeOut } from "../utils/animations";
import { COLORS, FONTS } from "../utils/colors";

interface SubtitleProps {
  text: string;
  startFrame: number;
  endFrame: number;
  isNarration?: boolean;
  character?: "draco" | "ron" | "narrator";
}

export const Subtitle: React.FC<SubtitleProps> = ({
  text,
  startFrame,
  endFrame,
  isNarration = false,
  character = "narrator",
}) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(
    fadeIn(frame, startFrame, 15),
    fadeOut(frame, endFrame, 15)
  );

  const characterColor =
    character === "draco" ? COLORS.slytherinSilver :
    character === "ron" ? COLORS.gryffindorGold :
    COLORS.subtitleText;

  const characterLabel =
    character === "draco" ? "DRACO MALFOY" :
    character === "ron" ? "RON WEASLEY" : null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: isNarration ? 90 : 50,
        left: "8%",
        right: "8%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      {characterLabel && !isNarration && (
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 13,
            letterSpacing: "0.25em",
            color: characterColor,
            textTransform: "uppercase",
            marginBottom: 4,
            opacity: 0.8,
          }}
        >
          {characterLabel}
        </div>
      )}
      <div
        style={{
          fontFamily: isNarration ? FONTS.body : FONTS.heading,
          fontSize: isNarration ? 22 : 24,
          fontStyle: isNarration ? "italic" : "normal",
          fontWeight: isNarration ? 400 : 500,
          color: isNarration ? COLORS.subtitleText : COLORS.heroText,
          textAlign: "center",
          lineHeight: 1.5,
          textShadow: "0 2px 8px rgba(0,0,0,0.95), 0 0 20px rgba(0,0,0,0.8)",
          padding: "8px 24px",
          background: isNarration
            ? "linear-gradient(90deg, transparent, rgba(0,0,0,0.6), transparent)"
            : "rgba(0,0,0,0.5)",
          borderRadius: 4,
        }}
      >
        {text}
      </div>
    </div>
  );
};
