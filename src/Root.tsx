import React from "react";
import { Composition } from "remotion";
import { DNPNVideo } from "./DNPNVideo";
import { FPS, TOTAL_SECONDS } from "./data";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="DNPNVideo"
    component={DNPNVideo}
    durationInFrames={TOTAL_SECONDS * FPS}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
