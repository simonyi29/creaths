import type {CSSProperties} from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Vec3 = {x: number; y: number; z: number};
type Face = {
  points: Vec3[];
  fill: string;
  stroke?: string;
  opacity?: number;
};

type ProjectedFace = {
  points: string;
  depth: number;
  fill: string;
  stroke: string;
  opacity: number;
};

const bg: CSSProperties = {
  background:
    'radial-gradient(circle at 48% 52%, rgba(15,32,46,0.32), transparent 46%), linear-gradient(180deg, #020509 0%, #030815 62%, #010207 100%)',
  overflow: 'hidden',
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const hardEase = Easing.bezier(0.7, 0, 0.2, 1);

const mix = (from: number, to: number, t: number) => from + (to - from) * t;

const rotate = (point: Vec3, yaw: number, pitch: number, roll: number): Vec3 => {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);

  const x1 = point.x * cy - point.z * sy;
  const z1 = point.x * sy + point.z * cy;
  const y1 = point.y;

  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;
  const x2 = x1;

  return {
    x: x2 * cr - y2 * sr,
    y: x2 * sr + y2 * cr,
    z: z2,
  };
};

const add = (a: Vec3, b: Vec3): Vec3 => ({x: a.x + b.x, y: a.y + b.y, z: a.z + b.z});

const project = (point: Vec3, width: number, height: number) => {
  const focal = 1040;
  const z = Math.max(0.58, point.z);
  return {
    x: width / 2 + (point.x / z) * focal,
    y: height / 2 + (point.y / z) * focal,
  };
};

const transformPoint = (point: Vec3, origin: Vec3, yaw: number, pitch: number, roll: number) =>
  add(rotate(point, yaw, pitch, roll), origin);

const makeHullFaces = (origin: Vec3, yaw: number, pitch: number, roll: number): Face[] => {
  const sections = [
    {z: -5.2, w: 0.58, h: 0.38},
    {z: -3.4, w: 1.55, h: 0.88},
    {z: -0.4, w: 1.5, h: 0.82},
    {z: 4.8, w: 1.18, h: 0.66},
    {z: 8.9, w: 0.42, h: 0.28},
  ];

  const p = (section: number, xSign: number, ySign: number) => {
    const s = sections[section];
    return transformPoint({x: xSign * s.w, y: ySign * s.h, z: s.z}, origin, yaw, pitch, roll);
  };

  const faces: Face[] = [];

  for (let i = 0; i < sections.length - 1; i++) {
    faces.push({
      points: [p(i, -1, -1), p(i + 1, -1, -1), p(i + 1, 1, -1), p(i, 1, -1)],
      fill: i < 2 ? '#74808d' : '#3f4a58',
      stroke: 'rgba(210,235,250,0.48)',
      opacity: 0.98,
    });
    faces.push({
      points: [p(i, -1, 1), p(i + 1, -1, 1), p(i + 1, 1, 1), p(i, 1, 1)],
      fill: i < 2 ? '#1f2833' : '#101722',
      stroke: 'rgba(110,170,210,0.28)',
      opacity: 0.99,
    });
    faces.push({
      points: [p(i, -1, -1), p(i + 1, -1, -1), p(i + 1, -1, 1), p(i, -1, 1)],
      fill: i < 2 ? '#4e5b69' : '#263340',
      stroke: 'rgba(200,230,245,0.38)',
      opacity: 0.99,
    });
    faces.push({
      points: [p(i, 1, -1), p(i + 1, 1, -1), p(i + 1, 1, 1), p(i, 1, 1)],
      fill: i < 2 ? '#2c3948' : '#142131',
      stroke: 'rgba(150,205,235,0.26)',
      opacity: 0.99,
    });
  }

  faces.push({
    points: [p(0, -1, -1), p(0, 1, -1), p(0, 1, 1), p(0, -1, 1)],
    fill: '#c0c8d0',
    stroke: 'rgba(230,245,255,0.62)',
    opacity: 1,
  });

  return faces;
};

const trainPose = (frame: number): {origin: Vec3; yaw: number; pitch: number; roll: number; speed: number} => {
  const approach = interpolate(frame, [0, 122], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
  const pass = interpolate(frame, [108, 152], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: hardEase,
  });
  const recede = interpolate(frame, [148, 239], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });

  if (frame < 148) {
    return {
      origin: {
        x: mix(-7.2, 0.35, approach) + mix(0, 3.5, pass),
        y: mix(3.1, 0.1, approach) + mix(0, -1.1, pass),
        z: mix(46, 6.4, approach) + mix(0, -1.7, pass),
      },
      yaw: mix(-0.72, -0.18, approach) + mix(0, 0.32, pass),
      pitch: mix(-0.1, 0.035, approach),
      roll: mix(-0.08, 0.04, approach) + Math.sin(frame * 0.11) * 0.012,
      speed: approach,
    };
  }

  return {
    origin: {
      x: mix(4.2, 1.35, recede),
      y: mix(-1.05, -0.65, recede),
      z: mix(6.2, 32, recede),
    },
    yaw: mix(0.44, 0.8, recede),
    pitch: mix(0.02, -0.06, recede),
    roll: mix(0.04, -0.02, recede),
    speed: 1 - recede * 0.55,
  };
};

const projectFaces = (faces: Face[], width: number, height: number): ProjectedFace[] =>
  faces
    .filter((face) => face.points.every((point) => point.z > 0.62))
    .map((face) => {
      const projected = face.points.map((point) => project(point, width, height));
      return {
        points: projected.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' '),
        depth: face.points.reduce((sum, point) => sum + point.z, 0) / face.points.length,
        fill: face.fill,
        stroke: face.stroke ?? 'rgba(220,240,255,0.25)',
        opacity: face.opacity ?? 1,
      };
    })
    .sort((a, b) => b.depth - a.depth);

const Starfield = ({frame}: {frame: number}) => {
  const {width, height} = useVideoConfig();
  const pose = trainPose(frame);
  const starSpeed = interpolate(pose.speed, [0, 1], [0.35, 2.8]);

  return (
    <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 150}, (_, index) => {
        const layer = 0.4 + random(`star-layer-${index}`) * 1.8;
        const x = (random(`star-x-${index}`) * width + frame * starSpeed * layer * 0.9) % width;
        const y = (random(`star-y-${index}`) * height - frame * starSpeed * layer * 0.55 + height) % height;
        const size = 0.65 + random(`star-size-${index}`) * 1.7;
        const opacity = 0.18 + random(`star-o-${index}`) * 0.55;
        return <circle key={index} cx={x} cy={y} r={size} fill="#d9f2ff" opacity={opacity} />;
      })}
      <ellipse cx={width * 0.77} cy={height * 0.2} rx={3.2} ry={3.2} fill="#91d5ff" opacity={0.8} />
    </svg>
  );
};

const GravityTrail = ({frame}: {frame: number}) => {
  const {width, height} = useVideoConfig();
  const pose = trainPose(frame);
  const tailPoints = Array.from({length: 9}, (_, index) => {
    const local = {x: 0, y: 0.42 + index * 0.04, z: 8.2 + index * 2.8};
    const world = transformPoint(local, pose.origin, pose.yaw, pose.pitch, pose.roll);
    return project(world, width, height);
  });
  const d = tailPoints.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const opacity = interpolate(frame, [0, 35, 80, 170, 239], [0, 0.16, 0.5, 0.38, 0.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={width} height={height} style={{position: 'absolute', inset: 0, filter: 'blur(1.4px)'}}>
      <path d={d} fill="none" stroke="rgba(74,190,255,0.8)" strokeWidth={8} strokeLinecap="round" opacity={opacity} />
      <path d={d} fill="none" stroke="rgba(210,245,255,0.9)" strokeWidth={2} strokeLinecap="round" opacity={opacity * 0.75} />
    </svg>
  );
};

const AsteroidFragments = ({frame}: {frame: number}) => {
  const {width, height} = useVideoConfig();
  const pose = trainPose(frame);
  const active = interpolate(frame, [54, 72, 105, 124], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 5}, (_, index) => {
        const offset = index - 2;
        const push = interpolate(frame, [64 + index * 3, 104 + index * 3], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: hardEase,
        });
        const world = transformPoint(
          {
            x: -0.7 + offset * 0.38 + push * (offset * 1.4 + 0.8),
            y: -0.32 + index * 0.16 - push * 0.38,
            z: -5.8 - index * 0.3 + push * 2.2,
          },
          pose.origin,
          pose.yaw,
          pose.pitch,
          pose.roll,
        );
        if (world.z < 0.7) {
          return null;
        }
        const point = project(world, width, height);
        const r = (8 + random(`rock-${index}`) * 16) / world.z;
        return (
          <polygon
            key={index}
            points={`${point.x - r},${point.y} ${point.x - r * 0.2},${point.y - r * 0.9} ${point.x + r},${
              point.y - r * 0.2
            } ${point.x + r * 0.45},${point.y + r}`}
            fill="#66717d"
            stroke="rgba(210,225,235,0.42)"
            opacity={active * 0.72}
          />
        );
      })}
    </svg>
  );
};

const TrainMesh = ({frame}: {frame: number}) => {
  const {width, height} = useVideoConfig();
  const pose = trainPose(frame);
  const faces = projectFaces(makeHullFaces(pose.origin, pose.yaw, pose.pitch, pose.roll), width, height);
  const passShake = interpolate(frame, [108, 128, 150], [0, 12, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const seams = Array.from({length: 7}, (_, index) => {
    const z = -0.5 + index * 1.05;
    const left = transformPoint({x: -1.05, y: 0.5, z}, pose.origin, pose.yaw, pose.pitch, pose.roll);
    const right = transformPoint({x: 1.05, y: 0.5, z: z + 0.24}, pose.origin, pose.yaw, pose.pitch, pose.roll);
    return {left, right};
  }).filter((line) => line.left.z > 0.62 && line.right.z > 0.62);

  return (
    <svg
      width={width}
      height={height}
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate(${Math.sin(frame * 1.8) * passShake}px, ${Math.cos(frame * 1.45) * passShake * 0.35}px)`,
      }}
    >
      {faces.map((face, index) => (
        <polygon
          key={index}
          points={face.points}
          fill={face.fill}
          stroke={face.stroke}
          strokeWidth={1.4}
          opacity={face.opacity}
        />
      ))}
      {seams.map((line, index) => {
        const a = project(line.left, width, height);
        const b = project(line.right, width, height);
        return (
          <line
            key={index}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="rgba(95,205,255,0.72)"
            strokeWidth={Math.max(1, 4 / Math.max(0.8, line.left.z))}
            opacity={0.55}
          />
        );
      })}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        fill="url(#metalSweep)"
        opacity={interpolate(frame, [105, 126, 144], [0, 0.35, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
      />
      <defs>
        <linearGradient id="metalSweep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="42%" stopColor="rgba(230,248,255,0.8)" />
          <stop offset="100%" stopColor="rgba(80,180,255,0)" />
        </linearGradient>
      </defs>
    </svg>
  );
};

const Vignette = () => (
  <AbsoluteFill
    style={{
      background:
        'linear-gradient(180deg, rgba(0,0,0,0.2), transparent 28%, transparent 70%, rgba(0,0,0,0.52)), radial-gradient(circle at 50% 48%, transparent 48%, rgba(0,0,0,0.54) 100%)',
      pointerEvents: 'none',
    }}
  />
);

const Exposure = ({frame}: {frame: number}) => {
  const nearPass = interpolate(frame, [112, 128, 146], [0, 0.42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: hardEase,
  });
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 46%, rgba(224,248,255,0.65), rgba(80,180,255,0.13) 28%, transparent 58%)',
        opacity: nearPass,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
      }}
    />
  );
};

export const Scene01DeepSpace3DPrevis = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 18], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={bg}>
      <Starfield frame={frame} />
      <GravityTrail frame={frame} />
      <AsteroidFragments frame={frame} />
      <TrainMesh frame={frame} />
      <Exposure frame={frame} />
      <Vignette />
      <AbsoluteFill style={{background: '#000', opacity: Math.max(fadeIn, fadeOut), pointerEvents: 'none'}} />
      <Audio src={staticFile('audio/scene01_drone.wav')} volume={0.36} />
      <Audio src={staticFile('audio/scene01_broadcast.wav')} volume={(f) => (f > 176 ? 0.9 : 0)} />
    </AbsoluteFill>
  );
};
