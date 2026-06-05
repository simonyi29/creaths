import {ThreeCanvas} from '@remotion/three';
import {useMemo} from 'react';
import * as THREE from 'three';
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

type Pose = {
  position: [number, number, number];
  rotation: [number, number, number];
  speed: number;
};

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const hardEase = Easing.bezier(0.7, 0, 0.2, 1);

const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const vehicleScale = 0.36;

const trainReveal = (frame: number) =>
  interpolate(frame, [54, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });

const trainPose = (frame: number): Pose => {
  const enter = interpolate(frame, [54, 148], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const align = interpolate(frame, [112, 164], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: hardEase,
  });
  const pass = interpolate(frame, [160, 184], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: hardEase,
  });
  const recede = interpolate(frame, [184, 239], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });

  if (frame < 184) {
    return {
      position: [
        mix(-22, -4.4, enter) + mix(0, 8.4, pass),
        mix(6.6, 0.82, enter) + mix(0, -2.02, pass),
        mix(-228, -28, enter) + mix(0, 12.6, pass),
      ],
      rotation: [
        mix(0.12, -0.08, align),
        mix(-0.78, -0.06, align) + mix(0, 0.26, pass),
        mix(-0.1, 0.045, align) + Math.sin(frame * 0.11) * 0.01,
      ],
      speed: Math.max(enter * 0.82, pass),
    };
  }

  return {
    position: [mix(3.2, -1.15, recede), mix(-1.0, -0.36, recede), mix(-15.4, -108, recede)],
    rotation: [mix(-0.08, 0.06, recede), mix(0.2, 0.72, recede), mix(0.045, -0.025, recede)],
    speed: 1 - recede * 0.62,
  };
};

const createHullGeometry = () => {
  const sections = [
    {z: 6.0, w: 0.2, h: 0.16},
    {z: 5.0, w: 0.86, h: 0.54},
    {z: 3.0, w: 1.64, h: 0.88},
    {z: 0.0, w: 1.56, h: 0.82},
    {z: -3.4, w: 1.36, h: 0.72},
    {z: -6.8, w: 0.96, h: 0.54},
    {z: -9.6, w: 0.32, h: 0.2},
  ];

  const vertices: number[] = [];
  const profileFor = (w: number, h: number) => [
    [0, h],
    [w * 0.62, h * 0.72],
    [w, h * 0.08],
    [w * 0.72, -h * 0.86],
    [0, -h],
    [-w * 0.72, -h * 0.86],
    [-w, h * 0.08],
    [-w * 0.62, h * 0.72],
  ];
  const indexFor = (section: number, profileIndex: number) => {
    const s = sections[section];
    const [x, y] = profileFor(s.w, s.h)[profileIndex];
    vertices.push(x, y, s.z);
    return vertices.length / 3 - 1;
  };

  const rings = sections.map((_, section) => Array.from({length: 8}, (_unused, profileIndex) => indexFor(section, profileIndex)));

  const indices: number[] = [];
  const quad = (a: number, b: number, c: number, d: number) => {
    indices.push(a, b, c, a, c, d);
  };

  for (let section = 0; section < rings.length - 1; section++) {
    for (let point = 0; point < 8; point++) {
      const nextPoint = (point + 1) % 8;
      quad(rings[section][point], rings[section + 1][point], rings[section + 1][nextPoint], rings[section][nextPoint]);
    }
  }
  for (let point = 1; point < 7; point++) {
    indices.push(rings[0][0], rings[0][point], rings[0][point + 1]);
    indices.push(rings[rings.length - 1][0], rings[rings.length - 1][point + 1], rings[rings.length - 1][point]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
};

const Starfield3D = ({frame}: {frame: number}) => {
  const positions = useMemo(() => {
    const points: number[] = [];
    for (let i = 0; i < 420; i++) {
      points.push((random(`three-star-x-${i}`) - 0.5) * 110);
      points.push((random(`three-star-y-${i}`) - 0.5) * 160);
      points.push(-30 - random(`three-star-z-${i}`) * 190);
    }
    return new Float32Array(points);
  }, []);
  const heldDrift = frame < 42 ? 0 : (frame - 42) * 0.016;

  return (
    <points position={[heldDrift, -heldDrift * 0.32, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#d8f2ff" size={0.18} sizeAttenuation transparent opacity={0.58} />
    </points>
  );
};

const GravityTrail3D = ({pose, frame}: {pose: Pose; frame: number}) => {
  const trailPositions = useMemo(() => {
    const points: number[] = [];
    for (let i = 0; i < 14; i++) {
      points.push(0, 0.12 + i * 0.012, -10.4 - i * 2.2);
    }
    return new Float32Array(points);
  }, []);
  const opacity = interpolate(frame, [52, 86, 148, 198, 239], [0, 0.08, 0.44, 0.28, 0.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group position={pose.position} rotation={pose.rotation} scale={vehicleScale}>
      <line>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[trailPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#59cfff" transparent opacity={opacity} blending={THREE.AdditiveBlending} />
      </line>
      <line position={[0, -0.08, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[trailPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#d4f8ff" transparent opacity={opacity * 0.42} blending={THREE.AdditiveBlending} />
      </line>
    </group>
  );
};

const Asteroids3D = ({pose, frame}: {pose: Pose; frame: number}) => {
  const active = interpolate(frame, [118, 134, 168, 184], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group position={pose.position} rotation={pose.rotation} scale={vehicleScale}>
      {Array.from({length: 6}, (_, index) => {
        const offset = index - 2.5;
        const push = interpolate(frame, [126 + index * 3, 166 + index * 3], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: hardEase,
        });
        return (
          <mesh
            key={index}
            position={[-0.8 + offset * 0.42 + push * (offset * 1.2 + 0.7), -0.36 + index * 0.14 - push * 0.5, 5.8 - index * 0.26 - push * 2.3]}
            rotation={[frame * 0.03 + index, frame * 0.021 + index * 0.4, frame * 0.018]}
            scale={active}
          >
            <dodecahedronGeometry args={[0.16 + random(`asteroid-r-${index}`) * 0.12, 0]} />
            <meshStandardMaterial color="#687481" roughness={0.92} metalness={0.08} transparent opacity={active * 0.86} />
          </mesh>
        );
      })}
    </group>
  );
};

const Train3D = ({pose, frame}: {pose: Pose; frame: number}) => {
  const hullGeometry = useMemo(createHullGeometry, []);
  const reveal = trainReveal(frame);
  const shake = interpolate(frame, [160, 174, 188], [0, 0.18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <group
      position={[pose.position[0] + Math.sin(frame * 1.8) * shake, pose.position[1] + Math.cos(frame * 1.45) * shake * 0.45, pose.position[2]]}
      rotation={pose.rotation}
      scale={vehicleScale * reveal}
    >
      <mesh geometry={hullGeometry}>
        <meshStandardMaterial color="#7f8d9b" roughness={0.38} metalness={0.82} emissive="#06121a" emissiveIntensity={0.15} transparent opacity={reveal} />
      </mesh>
      <mesh position={[0, -0.08, 5.96]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.36, 0.3, 0.05, 40]} />
        <meshStandardMaterial color="#02070c" roughness={0.56} metalness={0.82} transparent opacity={0.72 * reveal} />
      </mesh>
      <mesh position={[0, -0.2, 5.84]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.38, 0.014, 8, 64]} />
        <meshBasicMaterial color="#bdeeff" transparent opacity={0.18 * reveal} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, -0.78, -1.4]} scale={[0.7, 0.18, 5.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#14202b" roughness={0.52} metalness={0.9} transparent opacity={reveal} />
      </mesh>
      <mesh position={[0, -0.98, 0.4]} scale={[0.92, 0.055, 4.8]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#050b10" roughness={0.56} metalness={0.78} transparent opacity={0.86 * reveal} />
      </mesh>
      <mesh position={[0, 0.98, 0.15]} scale={[0.08, 0.035, 5.7]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#c6d8df" roughness={0.34} metalness={0.9} transparent opacity={0.34 * reveal} />
      </mesh>
      {Array.from({length: 5}, (_, index) => (
        <group key={`side-detail-${index}`} position={[0, 0.24, 1.9 - index * 1.35]}>
          <mesh position={[-1.5 + index * 0.02, 0, 0]} scale={[0.02, 0.05, 0.54]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#010307" roughness={0.78} metalness={0.45} transparent opacity={0.58 * reveal} />
          </mesh>
          <mesh position={[1.5 - index * 0.02, 0, 0]} scale={[0.02, 0.05, 0.54]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#010307" roughness={0.78} metalness={0.45} transparent opacity={0.58 * reveal} />
          </mesh>
        </group>
      ))}
      {Array.from({length: 5}, (_, index) => (
        <mesh key={`recess-band-${index}`} position={[-1.42 + index * 0.02, 0.44, 2.1 - index * 1.35]} scale={[0.022, 0.045, 0.5]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#9cecff" transparent opacity={0.08 * reveal} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      {Array.from({length: 11}, (_, index) => (
        <mesh key={`hull-panel-${index}`} position={[0, 0.9, 3.1 - index * 0.82]} scale={[1.16 - index * 0.036, 0.018, 0.22]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#5f6b76" roughness={0.62} metalness={0.72} transparent opacity={0.18 * reveal} />
        </mesh>
      ))}
      {Array.from({length: 8}, (_, index) => (
        <mesh key={index} position={[0, -1.02, 2.4 - index * 1.1]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72 - index * 0.035, 0.025, 10, 48]} />
          <meshBasicMaterial color="#4fd0ff" transparent opacity={(0.32 - index * 0.012) * reveal} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      {Array.from({length: 4}, (_, index) => (
        <mesh key={`field-ring-outer-${index}`} position={[0, -1.05, 1.8 - index * 1.9]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.95 - index * 0.08, 0.011, 8, 72]} />
          <meshBasicMaterial color="#a8f0ff" transparent opacity={0.18 * reveal} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      {Array.from({length: 8}, (_, index) => (
        <mesh key={`seam-${index}`} position={[0, 0.93, 2.7 - index * 1.05]} scale={[1.55 - index * 0.07, 0.025, 0.02]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#75dfff" transparent opacity={0.45 * reveal} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      <pointLight position={[0, -0.8, 1.2]} color="#70dfff" intensity={7.5 * reveal} distance={8} />
    </group>
  );
};

const ThreeScene = () => {
  const frame = useCurrentFrame();
  const pose = trainPose(frame);
  const passFlash = interpolate(frame, [160, 174, 188], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: hardEase,
  });

  return (
    <>
      <color attach="background" args={['#02060d']} />
      <fog attach="fog" args={['#02060d', 28, 115]} />
      <ambientLight intensity={0.22} />
      <directionalLight position={[-6, 6, 8]} intensity={2.0} color="#d7eefb" />
      <directionalLight position={[6, -2, -4]} intensity={0.8 + passFlash * 2.2} color="#5fcfff" />
      <pointLight position={[0, 1.5, -8]} intensity={passFlash * 80} color="#dff8ff" distance={20} />
      <Starfield3D frame={frame} />
      <GravityTrail3D pose={pose} frame={frame} />
      <Asteroids3D pose={pose} frame={frame} />
      <Train3D pose={pose} frame={frame} />
      <mesh position={[24, 12, -90]}>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshBasicMaterial color="#86d6ff" />
      </mesh>
    </>
  );
};

const Vignette = () => (
  <AbsoluteFill
    style={{
      background:
        'linear-gradient(180deg, rgba(0,0,0,0.22), transparent 26%, transparent 68%, rgba(0,0,0,0.58)), radial-gradient(circle at 50% 48%, transparent 46%, rgba(0,0,0,0.62) 100%)',
      pointerEvents: 'none',
    }}
  />
);

export const Scene01DeepSpaceThreePrevis = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 18], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [durationInFrames - 18, durationInFrames - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#02060d'}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{
          fov: 42,
          near: 0.1,
          far: 240,
          position: [0, 0, 0],
        }}
      >
        <ThreeScene />
      </ThreeCanvas>
      <Vignette />
      <AbsoluteFill style={{background: '#000', opacity: Math.max(fadeIn, fadeOut), pointerEvents: 'none'}} />
      <Audio src={staticFile('audio/scene01_drone.wav')} volume={0.36} />
      <Audio src={staticFile('audio/scene01_broadcast.wav')} volume={(f) => (f > 202 ? 0.9 : 0)} />
    </AbsoluteFill>
  );
};
