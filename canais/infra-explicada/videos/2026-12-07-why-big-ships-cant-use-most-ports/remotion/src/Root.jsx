import React from 'react';
import { Composition } from 'remotion';
import { Video1 } from './Video1.jsx';
import { DUR } from './schedule.js';
export const FPS = 24;
export const Root = () => (
  <Composition id="Video1" component={Video1} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={1280} height={720} />
);
