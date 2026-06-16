import { interpolate, Easing } from "remotion";

export const fadeIn = (frame: number, startFrame: number, duration = 20) =>
  interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.ease),
  });

export const fadeOut = (frame: number, endFrame: number, duration = 20) =>
  interpolate(frame, [endFrame - duration, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.ease),
  });

export const slideUpY = (frame: number, startFrame: number, distance = 40, duration = 25) =>
  interpolate(frame, [startFrame, startFrame + duration], [distance, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

export const scaleIn = (frame: number, startFrame: number, fromScale = 1.15, duration = 30) =>
  interpolate(frame, [startFrame, startFrame + duration], [fromScale, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

export const slowZoom = (frame: number, totalFrames: number, fromScale = 1, toScale = 1.08) =>
  interpolate(frame, [0, totalFrames], [fromScale, toScale], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.linear,
  });

export const slamIn = (frame: number, startFrame: number, fromScale = 1.4, duration = 8) =>
  interpolate(frame, [startFrame, startFrame + duration], [fromScale, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

export const craneUp = (frame: number, startFrame: number, totalFrames: number) =>
  interpolate(frame, [startFrame, startFrame + totalFrames], [0, -60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

export const fadeToWhite = (frame: number, startFrame: number, duration = 30) =>
  interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.ease),
  });

export const typewriterProgress = (frame: number, startFrame: number, charCount: number, cps = 12) => {
  const framesToComplete = charCount / cps * 30;
  return Math.floor(
    interpolate(frame, [startFrame, startFrame + framesToComplete], [0, charCount], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
};
