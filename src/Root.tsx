import React from "react";
import { Composition } from "remotion";
import { TwoWandsOneWar } from "./TwoWandsOneWar";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TwoWandsOneWar"
        component={TwoWandsOneWar}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
