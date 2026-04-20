"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, OrbitControls, Text } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import {
  PLUTCHIK_EMOTIONS,
  PLUTCHIK_ANGLES,
  type PlutchikEmotion,
} from "@/lib/plutchik/geometry";
import { Planet } from "./planet";

interface Props {
  intensities: Record<PlutchikEmotion, number>;
  childName: string;
}

// Kawaii face shader for the Sun — happy closed eyes + smile + orange blush
const SUN_FACE_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SUN_FACE_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uInkColor;
uniform vec3 uBlushColor;
varying vec2 vUv;
const float AA = 0.012;

float circleFill(vec2 p, vec2 c, float r) {
  return 1.0 - smoothstep(r - AA, r + AA, length(p - c));
}
float arc(vec2 p, vec2 c, float w, float k, float thick) {
  vec2 d = p - c;
  float y = d.x * d.x * k;
  float dist = abs(d.y - y);
  float inside = step(abs(d.x), w);
  return (1.0 - smoothstep(thick - AA, thick + AA, dist)) * inside;
}
vec4 over(vec4 dst, vec4 src) {
  float outA = src.a + dst.a * (1.0 - src.a);
  vec3 outC = (src.rgb * src.a + dst.rgb * dst.a * (1.0 - src.a)) / max(outA, 0.0001);
  return vec4(outC, outA);
}

void main() {
  vec2 p = vUv - 0.5;
  p *= 2.0;
  float faceMask = 1.0 - smoothstep(0.92, 0.98, length(p));
  if (faceMask < 0.01) discard;

  // Blush
  float blush = circleFill(p, vec2(-0.55, -0.10), 0.14)
              + circleFill(p, vec2(0.55, -0.10), 0.14);
  vec4 layer = vec4(uBlushColor, clamp(blush, 0.0, 1.0) * 0.85);

  // Closed smile eyes + wide smile
  float ink = 0.0;
  ink += arc(p, vec2(-0.30, 0.14), 0.13, -9.0, 0.035);
  ink += arc(p, vec2(0.30, 0.14), 0.13, -9.0, 0.035);
  ink += arc(p, vec2(0.0, -0.20), 0.24, 2.0, 0.035);
  layer = over(layer, vec4(uInkColor, clamp(ink, 0.0, 1.0)));

  if (layer.a * faceMask < 0.02) discard;
  gl_FragColor = vec4(layer.rgb, layer.a * faceMask);
}
`;

function Sun({ childName }: { childName: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);
  const faceRef = useRef<THREE.Mesh>(null!);
  const labelRef = useRef<THREE.Group>(null!);
  const { camera } = useThree();

  const sunFaceUniforms = useMemo(
    () => ({
      uInkColor: { value: new THREE.Color("#2a0a00") },
      uBlushColor: { value: new THREE.Color("#ff5a1a") },
    }),
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) meshRef.current.rotation.y = t * 0.08;
    if (glowRef.current) {
      const pulse = 1 + Math.sin(t * 1.4) * 0.06;
      glowRef.current.scale.setScalar(pulse);
    }
    if (faceRef.current) faceRef.current.quaternion.copy(camera.quaternion);
    if (labelRef.current) labelRef.current.quaternion.copy(camera.quaternion);
  });

  const sunRadius = 0.65;

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[sunRadius, 40, 40]} />
        <meshStandardMaterial
          color="#ffd77a"
          emissive="#ff9030"
          emissiveIntensity={1.8}
          roughness={0.5}
        />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[sunRadius * 1.55, 24, 24]} />
        <meshBasicMaterial
          color="#ffc880"
          transparent
          opacity={0.18}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[sunRadius * 2.1, 24, 24]} />
        <meshBasicMaterial
          color="#ff9050"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>
      <pointLight
        position={[0, 0, 0]}
        intensity={3}
        distance={30}
        color="#ffc880"
      />

      {/* Kawaii face, billboarded to camera */}
      <mesh ref={faceRef} position={[0, 0, sunRadius * 0.04]} renderOrder={3}>
        <planeGeometry args={[sunRadius * 1.6, sunRadius * 1.6]} />
        <shaderMaterial
          vertexShader={SUN_FACE_VERT}
          fragmentShader={SUN_FACE_FRAG}
          uniforms={sunFaceUniforms}
          transparent
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      {/* Child name label above the sun */}
      <group ref={labelRef} position={[0, sunRadius + 0.5, 0]}>
        <Text
          fontSize={0.36}
          color="#fff4d1"
          anchorX="center"
          anchorY="bottom"
          outlineWidth={0.022}
          outlineColor="#3a1200"
          outlineOpacity={0.95}
          fontStyle="italic"
        >
          {childName || "You"}
        </Text>
      </group>
    </group>
  );
}

function OrbitRing({ radius }: { radius: number }) {
  const line = useMemo(() => {
    const SEG = 96;
    const positions = new Float32Array((SEG + 1) * 3);
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      positions[i * 3] = Math.cos(a) * radius;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(a) * radius;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
    });
    return new THREE.Line(g, mat);
  }, [radius]);
  return <primitive object={line} />;
}

function Scene({ intensities, childName }: Props) {
  const planets = useMemo(() => {
    // Sort emotions by intensity descending so strongest gets innermost orbit
    const RING_INNER = 2.8;
    const RING_SPACING = 1.5;
    const ranked = [...PLUTCHIK_EMOTIONS].sort(
      (a, b) => (intensities[b] ?? 0) - (intensities[a] ?? 0),
    );
    return PLUTCHIK_EMOTIONS.map((e) => {
      const angle = PLUTCHIK_ANGLES[e];
      const phase = ((angle - 90) * Math.PI) / 180;
      const intensity = Math.max(0, Math.min(1, (intensities[e] ?? 0) / 100));
      const rank = ranked.indexOf(e);
      const orbitRadius = RING_INNER + rank * RING_SPACING;
      const orbitSpeed = 0.05 + intensity * 0.2;
      return {
        emotion: e,
        intensity,
        rawIntensity: intensities[e] ?? 0,
        orbitRadius,
        orbitSpeed,
        phase,
        ringIndex: rank,
      };
    });
  }, [intensities]);

  return (
    <>
      <ambientLight intensity={0.35} />
      <Stars
        radius={80}
        depth={50}
        count={2500}
        factor={3.5}
        saturation={0}
        fade
        speed={0.6}
      />
      <Sun childName={childName} />
      {planets.map((p) => (
        <OrbitRing key={`ring-${p.emotion}`} radius={p.orbitRadius} />
      ))}
      {planets.map((p) => (
        <Planet key={p.emotion} {...p} />
      ))}
    </>
  );
}

export function CelestialOrrery({ intensities, childName }: Props) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 6, 18], fov: 55 }}
    >
      <color attach="background" args={["#0a0614"]} />
      <Scene intensities={intensities} childName={childName} />
      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={4}
        maxDistance={32}
        zoomSpeed={0.7}
        rotateSpeed={0.7}
        panSpeed={0.5}
        makeDefault
      />
    </Canvas>
  );
}
