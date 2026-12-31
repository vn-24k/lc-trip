import React from 'react'
import {Composition} from 'remotion'
import {LCTrip} from './LCTrip'

export const RemotionRoot: React.FC = () => (
  <Composition
    id="LCTrip"
    component={LCTrip}
    durationInFrames={330}
    fps={30}
    width={1920}
    height={1080}
  />
)
