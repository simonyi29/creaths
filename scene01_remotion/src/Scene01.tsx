import type {CSSProperties} from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  random,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const frameFill: CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const hardEase = Easing.bezier(0.7, 0, 0.2, 1);

const shotProgress = (frame: number, start: number, end: number) => {
  return clamp((frame - start) / Math.max(1, end - start));
};

const SpeedLines = ({
  opacity,
  density,
  angle = -23,
}: {
  opacity: number;
  density: number;
  angle?: number;
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 42}, (_, index) => {
        const seed = random(`line-${index}`);
        const drift = (frame * density * (0.55 + seed) + seed * 1600) % 2250;
        const left = -360 + drift;
        const top = random(`line-y-${index}`) * 2040 - 70;
        const length = 64 + random(`line-l-${index}`) * 190 * density;
        const lineOpacity = opacity * (0.18 + random(`line-o-${index}`) * 0.48);

        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left,
              top,
              width: length,
              height: 2,
              borderRadius: 999,
              background:
                'linear-gradient(90deg, rgba(136,214,255,0), rgba(210,242,255,0.86), rgba(136,214,255,0))',
              filter: `blur(${0.2 + density * 0.9}px)`,
              opacity: lineOpacity,
              transform: `rotate(${angle}deg)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const ExposureFlash = ({frame}: {frame: number}) => {
  const flashOne = interpolate(frame, [52, 57, 64], [0, 0.62, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: hardEase,
  });
  const flashTwo = interpolate(frame, [128, 134, 142], [0, 0.5, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: hardEase,
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'radial-gradient(circle at 30% 62%, rgba(210,245,255,0.88), rgba(100,190,255,0.28) 28%, transparent 62%)',
        opacity: Math.max(flashOne, flashTwo),
        mixBlendMode: 'screen',
      }}
    />
  );
};

const Vignette = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background:
        'linear-gradient(180deg, rgba(0,0,0,0.18), transparent 24%, transparent 72%, rgba(0,0,0,0.44)), radial-gradient(circle at 50% 50%, transparent 54%, rgba(0,0,0,0.42) 100%)',
      pointerEvents: 'none',
    }}
  />
);

const WideEntry = () => {
  const frame = useCurrentFrame();
  const p = shotProgress(frame, 0, 65);
  const hit = interpolate(frame, [0, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
  const shake = interpolate(frame, [36, 58, 68], [0, 6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Img
        src={staticFile('assets/generated_keyframes/scene01_ai_wide_entry.png')}
        style={{
          ...frameFill,
          transform: `translate(${interpolate(hit, [0, 1], [34, -54]) + Math.sin(frame * 1.4) * shake}px, ${
            interpolate(hit, [0, 1], [40, -32]) + Math.cos(frame * 1.1) * shake * 0.45
          }px) scale(${interpolate(hit, [0, 1], [1.12, 1.28])})`,
          filter: `contrast(1.08) brightness(${0.92 + p * 0.12}) saturate(0.92)`,
        }}
      />
      <SpeedLines opacity={0.12 + p * 0.28} density={1.2 + p * 2.2} />
    </AbsoluteFill>
  );
};

const ClosePass = () => {
  const frame = useCurrentFrame();
  const local = frame;
  const p = shotProgress(local, 0, 86);
  const push = interpolate(p, [0, 1], [0, 1], {easing: hardEase});
  const shake = interpolate(local, [0, 28, 72, 86], [0, 11, 7, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(local, [0, 8, 78, 86], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity}}>
      <Img
        src={staticFile('assets/generated_keyframes/scene01_ai_close_pass.png')}
        style={{
          ...frameFill,
          transform: `translate(${interpolate(push, [0, 1], [54, -122]) + Math.sin(frame * 2.2) * shake}px, ${
            interpolate(push, [0, 1], [64, -96]) + Math.cos(frame * 1.7) * shake * 0.5
          }px) scale(${interpolate(push, [0, 1], [1.05, 1.34])})`,
          filter: `contrast(1.14) brightness(${1.03 + Math.sin(frame * 0.33) * 0.035}) saturate(0.96)`,
        }}
      />
      <SpeedLines opacity={0.42} density={4.2} angle={-31} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(110deg, rgba(220,246,255,0.28), transparent 18%, transparent 72%, rgba(80,175,255,0.2))',
          opacity: interpolate(local, [6, 34, 78], [0, 0.55, 0.08], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};

const TailDeparture = () => {
  const frame = useCurrentFrame();
  const local = frame;
  const p = shotProgress(local, 0, 110);
  const drift = interpolate(p, [0, 1], [0, 1], {easing: ease});
  const opacity = interpolate(local, [0, 12, 94, 110], [0, 1, 1, 0.85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity}}>
      <Img
        src={staticFile('assets/generated_keyframes/scene01_ai_tail_departure.png')}
        style={{
          ...frameFill,
          transform: `translate(${interpolate(drift, [0, 1], [-28, 38])}px, ${interpolate(drift, [0, 1], [
            22,
            -46,
          ])}px) scale(${interpolate(drift, [0, 1], [1.12, 1.01])})`,
          filter: `contrast(1.05) brightness(${1 - p * 0.18}) saturate(0.88)`,
        }}
      />
      <SpeedLines opacity={0.24 * (1 - p)} density={2.4} angle={-21} />
    </AbsoluteFill>
  );
};

export const Scene01DeepSpaceVisitor = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 14], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#02050b', overflow: 'hidden'}}>
      <WideEntry />
      <Sequence from={54}>
        <ClosePass />
      </Sequence>
      <Sequence from={130}>
        <TailDeparture />
      </Sequence>
      <ExposureFlash frame={frame} />
      <Vignette />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#000',
          opacity: Math.max(fadeIn, fadeOut),
        }}
      />
      <Audio src={staticFile('audio/scene01_drone.wav')} volume={0.43} />
      <Sequence from={126}>
        <Audio src={staticFile('audio/scene01_broadcast.wav')} volume={0.92} />
      </Sequence>
    </AbsoluteFill>
  );
};
