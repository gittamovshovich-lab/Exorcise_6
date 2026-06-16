import React from "react";
import { useCurrentFrame } from "remotion";
import { typewriterProgress, fadeIn, fadeOut } from "../utils/animations";
import { COLORS, FONTS } from "../utils/colors";

interface TypewriterTextProps {
  text: string;
  startFrame: number;
  endFrame: number;
  character: "draco" | "ron";
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  startFrame,
  endFrame,
  character,
}) => {
  const frame = useCurrentFrame();
  const charCount = typewriterProgress(frame, startFrame, text.length, 10);
  const visibleText = text.slice(0, charCount);

  const opacity = Math.min(
    fadeIn(frame, startFrame, 8),
    fadeOut(frame, endFrame, 15)
  );

  const isDraco = character === "draco";
  const bgColor = isDraco ? "rgba(13,27,15,0.85)" : "rgba(61,0,0,0.85)";
  const borderColor = isDraco ? COLORS.slytherinGreen : COLORS.gryffindorGold;
  const nameColor = isDraco ? COLORS.slytherinSilver : COLORS.gryffindorGold;
  const name = isDraco ? "DRACO MALFOY" : "RON WEASLEY";

  return (
    <div
      style={{
        position: "absolute",
        top: "55%",
        left: "50%",
        transform: "translateX(-50%)",
        width: "70%",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: bgColor,
          border: `1px solid ${borderColor}44`,
          borderLeft: `4px solid ${borderColor}`,
          borderRadius: 4,
          padding: "20px 28px",
          backdropFilter: "blur(4px)",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 11,
            letterSpacing: "0.3em",
            color: nameColor,
            marginBottom: 10,
            opacity: 0.9,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 26,
            fontStyle: "italic",
            color: COLORS.heroText,
            lineHeight: 1.5,
            textShadow: "0 2px 8px rgba(0,0,0,0.8)",
            minHeight: 80,
          }}
        >
          &ldquo;{visibleText}
          {charCount < text.length && (
            <span
              style={{
                display: "inline-block",
                width: 2,
                height: "1em",
                background: nameColor,
                marginLeft: 2,
                verticalAlign: "text-bottom",
                animation: "none",
                opacity: frame % 15 < 8 ? 1 : 0,
              }}
            />
          )}
          {charCount >= text.length && "”"}
        </div>
      </div>
    </div>
  );
};
