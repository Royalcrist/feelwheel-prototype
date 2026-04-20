"use client";

import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { mergeBufferGeometries, MeshSurfaceSampler } from "three-stdlib";
import {
  REGION_DEFS,
  type BodyRegion,
  classifyPoint,
  centerOf,
} from "@/lib/body/regions";

interface BodyCanvasProps {
  pins: { region: BodyRegion; color: string }[];
  onTapRegion: (region: BodyRegion, position: [number, number, number]) => void;
}

/** Build a procedural humanoid out of simple primitives then sample points on the surface. */
function buildBodyPoints(count: number): {
  positions: Float32Array;
  regions: Uint8Array;
} {
  // Create a group of meshes representing body parts
  const geometries: { geom: THREE.BufferGeometry; area: number }[] = [];

  const add = (g: THREE.BufferGeometry, transform: THREE.Matrix4) => {
    const clone = g.clone();
    clone.applyMatrix4(transform);
    // rough area estimate from bounding box
    clone.computeBoundingBox();
    const bb = clone.boundingBox!;
    const s = bb.getSize(new THREE.Vector3());
    const area = s.x * s.y + s.y * s.z + s.x * s.z;
    geometries.push({ geom: clone, area });
  };

  // T-pose humanoid — heavily overlapping primitives merge into a continuous silhouette.
  // +Y up. Arms extend along ±X. Origin near navel.

  const deg90 = Math.PI / 2;

  // Head — egg shape
  const head = new THREE.SphereGeometry(0.2, 32, 32);
  const headT = new THREE.Matrix4()
    .makeTranslation(0, 1.55, 0)
    .multiply(new THREE.Matrix4().makeScale(0.88, 1.08, 0.92));
  add(head, headT);

  // Neck (overlaps into chest)
  const neck = new THREE.CylinderGeometry(0.1, 0.14, 0.3, 20);
  add(neck, new THREE.Matrix4().makeTranslation(0, 1.25, 0));

  // One continuous torso — tapered lathe from shoulders down to hips
  const torsoProfile: THREE.Vector2[] = [];
  // (radius, y) from top to bottom
  const profilePoints = [
    [0.08, 1.32],
    [0.34, 1.18], // top of shoulders
    [0.36, 1.05], // chest max
    [0.32, 0.9], // under chest
    [0.24, 0.72], // waist
    [0.23, 0.58], // hip start
    [0.32, 0.44], // hip
    [0.32, 0.3], // crotch level
    [0.16, 0.15], // taper into legs
  ];
  for (const [r, y] of profilePoints)
    torsoProfile.push(new THREE.Vector2(r, y));
  const torso = new THREE.LatheGeometry(torsoProfile, 32);
  // Flatten torso front-to-back for human chest shape
  const torsoT = new THREE.Matrix4().makeScale(1.0, 1.0, 0.62);
  add(torso, torsoT);

  // Arms — single long capsule each, shoulder → wrist (T-pose horizontal)
  const arm = new THREE.CapsuleGeometry(0.095, 1.05, 14, 24);
  for (const side of [-1, 1]) {
    const t = new THREE.Matrix4()
      .makeTranslation(side * 0.88, 1.18, 0)
      .multiply(new THREE.Matrix4().makeRotationZ(side * deg90));
    add(arm, t);
  }

  // Hands — flattened ellipsoids beyond wrist
  const hand = new THREE.SphereGeometry(0.11, 18, 18);
  for (const side of [-1, 1]) {
    const t = new THREE.Matrix4()
      .makeTranslation(side * 1.46, 1.18, 0)
      .multiply(new THREE.Matrix4().makeScale(1.3, 0.75, 0.5));
    add(hand, t);
  }

  // Legs — one thick capsule per leg, hip → ankle
  const leg = new THREE.CapsuleGeometry(0.14, 1.05, 14, 24);
  for (const side of [-1, 1]) {
    add(leg, new THREE.Matrix4().makeTranslation(side * 0.17, -0.35, 0));
  }

  // Feet — elongated forward from ankle
  const foot = new THREE.BoxGeometry(0.14, 0.1, 0.3);
  for (const side of [-1, 1]) {
    const t = new THREE.Matrix4().makeTranslation(side * 0.16, -0.95, 0.09);
    add(foot, t);
  }

  // Merge all primitives into one mesh. Strip extra attributes so mergeGeometries works.
  const cleaned = geometries.map(({ geom }) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", geom.getAttribute("position"));
    if (geom.index) g.setIndex(geom.index);
    return g.toNonIndexed();
  });
  const merged = mergeBufferGeometries(cleaned, false);
  geometries.forEach(({ geom }) => geom.dispose());
  if (!merged) {
    return { positions: new Float32Array(0), regions: new Uint8Array(0) };
  }

  // Uniform area-weighted surface sampling.
  const mesh = new THREE.Mesh(merged, new THREE.MeshBasicMaterial());
  const sampler = new MeshSurfaceSampler(mesh).build();

  const positions = new Float32Array(count * 3);
  const regions = new Uint8Array(count);
  const p = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    sampler.sample(p);
    positions[i * 3] = p.x;
    positions[i * 3 + 1] = p.y;
    positions[i * 3 + 2] = p.z;
    const region = classifyPoint(p);
    const regionIdx = REGION_DEFS.findIndex((r) => r.region === region);
    regions[i] = regionIdx >= 0 ? regionIdx : 0;
  }

  merged.dispose();
  return { positions, regions };
}

const POINT_VERT = /* glsl */ `
uniform float uTime;
uniform float uPointSize;
uniform float uPixelRatio;
varying float vAlpha;
varying float vY;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float breathe = 1.0 + 0.05 * sin(uTime * 1.0 + position.y * 2.2);
  // tiny uniform dots (reference image: individual pixels on body surface)
  gl_PointSize = uPointSize * uPixelRatio * breathe * (8.0 / -mv.z);
  vAlpha = smoothstep(-8.0, -2.0, mv.z);
  vY = position.y;
}
`;

const POINT_FRAG = /* glsl */ `
precision mediump float;
varying float vAlpha;
varying float vY;
void main() {
  vec2 xy = gl_PointCoord * 2.0 - 1.0;
  float d = length(xy);
  if (d > 1.0) discard;
  float edge = smoothstep(1.0, 0.55, d);
  // soft lavender-to-periwinkle gradient, desaturated for anatomical feel
  vec3 warm = vec3(0.88, 0.84, 0.98);
  vec3 cool = vec3(0.68, 0.76, 0.95);
  vec3 col = mix(cool, warm, clamp((vY + 1.4) / 3.2, 0.0, 1.0));
  float a = edge * vAlpha;
  gl_FragColor = vec4(col, a * 0.9);
}
`;

function Body({ onTapRegion }: Pick<BodyCanvasProps, "onTapRegion">) {
  const pointsRef = useRef<THREE.Points>(null!);
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const { positions } = useMemo(() => buildBodyPoints(25000), []);
  const { size, gl } = useThree();

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [positions]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointSize: { value: 1.4 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl],
  );

  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uPixelRatio.value = Math.min(
        gl.getPixelRatio(),
        2,
      );
    }
  }, [size.width, size.height, gl]);

  useFrame((state) => {
    if (matRef.current)
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const p = e.point;
    const region = classifyPoint(p);
    const center = centerOf(region);
    onTapRegion(region, [center.x, center.y, center.z]);
  };

  return (
    <>
      <points ref={pointsRef} geometry={geom}>
        <shaderMaterial
          ref={matRef}
          vertexShader={POINT_VERT}
          fragmentShader={POINT_FRAG}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </points>
      <BodyProxy onPointerDown={onPointerDown} />
    </>
  );
}

/** Single-mesh bounding proxy for raycast hit detection. e.point is classified to region. */
function BodyProxy({
  onPointerDown,
}: {
  onPointerDown: (e: ThreeEvent<PointerEvent>) => void;
}) {
  return (
    <mesh position={[0, 0.3, 0]} onPointerDown={onPointerDown}>
      <boxGeometry args={[3.0, 3.2, 0.8]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

function Reticles({ pins }: { pins: { region: BodyRegion; color: string }[] }) {
  return (
    <>
      {pins.map((pin) => {
        const c = centerOf(pin.region);
        return (
          <group key={pin.region} position={[c.x, c.y, c.z]}>
            <mesh>
              <ringGeometry args={[0.12, 0.16, 32]} />
              <meshBasicMaterial
                color={pin.color}
                side={THREE.DoubleSide}
                transparent
                opacity={0.9}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshBasicMaterial color={pin.color} />
            </mesh>
          </group>
        );
      })}
    </>
  );
}

function Scene({ pins, onTapRegion }: BodyCanvasProps) {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0.1, 4.2);
    camera.lookAt(0, 0.15, 0);
  }, [camera]);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 4, 3]} intensity={0.3} color="#d7c8ff" />
      <Body onTapRegion={onTapRegion} />
      <Reticles pins={pins} />
    </>
  );
}

export function BodyCanvas(props: BodyCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false }}
      frameloop="always"
      camera={{ position: [0, 0.2, 5.0], fov: 38 }}
      style={{ background: "var(--canvas-bg)" }}
    >
      <color attach="background" args={["#0b0920"]} />
      <Scene {...props} />
    </Canvas>
  );
}
