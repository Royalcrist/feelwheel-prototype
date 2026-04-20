"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import type { PlutchikEmotion } from "@/lib/plutchik/geometry";
import {
  PLUTCHIK_DESCRIPTIONS,
  PLUTCHIK_TITLE,
} from "@/lib/plutchik/descriptions";

const PLANET_TYPE: Record<PlutchikEmotion, number> = {
  joy: 0,
  trust: 1,
  fear: 2,
  surprise: 3,
  sadness: 4,
  disgust: 5,
  anger: 6,
  anticipation: 7,
};

const PLANET_COLORS: Record<PlutchikEmotion, [string, string, string]> = {
  joy: ["#fff7c2", "#ffd23f", "#d97706"],
  trust: ["#b6f5d8", "#22c993", "#0f6b4e"],
  fear: ["#e5dfff", "#8b7cff", "#3b2f8a"],
  surprise: ["#cfe8ff", "#4aa3e8", "#1a4b7a"],
  sadness: ["#8fa3e8", "#2b3d96", "#101a4a"],
  disgust: ["#f0a9ff", "#c050d8", "#5a1c72"],
  anger: ["#ffc04d", "#ef4444", "#7a1016"],
  anticipation: ["#ffd89a", "#f59e0b", "#7c2d12"],
};

// Kawaii flat-style face — thin dark stroke on top of planet. One dark ink color everywhere.
const FACE_INK: Record<PlutchikEmotion, string> = {
  joy: "#1a1633",
  trust: "#0b2a21",
  fear: "#15123d",
  surprise: "#0a1c36",
  sadness: "#f4f4ff",
  disgust: "#1c0428",
  anger: "#1a0000",
  anticipation: "#1a0a00",
};

// Warm orange kawaii blush — reads on every planet regardless of body color
const BLUSH_COLOR: Record<PlutchikEmotion, string> = {
  joy: "#ff7a3a",
  trust: "#ff7a3a",
  fear: "#ff9466",
  surprise: "#ff7a3a",
  sadness: "#ff9466",
  disgust: "#ff9466",
  anger: "#ff7a3a",
  anticipation: "#ff5a1a",
};

const GLOW_COLOR: Record<PlutchikEmotion, string> = {
  joy: "#ffd77a",
  trust: "#a6ecd2",
  fear: "#cac6ff",
  surprise: "#b9e0ff",
  sadness: "#7b8bf5",
  disgust: "#eabdf5",
  anger: "#ffa790",
  anticipation: "#ffcf90",
};

const PLANET_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec2 vUv;
void main() {
  vNormal = normalize(normalMatrix * normal);
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Flat 2D kawaii planet surface. No cel shading, no rim light. Bold solid shapes,
// soft one-side illustrator shadow, thin dark silhouette stroke at the rim.
const PLANET_FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform int uType;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uInkColor;
varying vec3 vNormal;
varying vec2 vUv;

float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p);vec2 f=fract(p);
  f=f*f*(3.0-2.0*f);
  float a=hash(i);
  float b=hash(i+vec2(1,0));
  float c=hash(i+vec2(0,1));
  float d=hash(i+vec2(1,1));
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
float fbm(vec2 p){
  float v=0.0;float a=0.6;
  for(int i=0;i<3;i++){v+=a*noise(p);p*=2.0;a*=0.5;}
  return v;
}
// Hard 2-color threshold — picks blob vs base (no gradient banding)
vec3 blob(float t, float thr, vec3 base, vec3 shape) {
  return mix(base, shape, step(thr, t));
}

void main(){
  vec2 uv = vUv;
  float t = uTime;
  vec3 base = uColorB;
  vec3 shape = uColorC;
  vec3 color = base;

  if (uType == 0) {
    // JOY — golden gas giant with 2-3 flat stripes
    float band = sin(uv.y * 9.0);
    color = blob(band, 0.2, uColorB, uColorA);
    float band2 = sin(uv.y * 18.0 + 1.2);
    color = mix(color, uColorC, step(0.55, band2) * 0.4);
  } else if (uType == 1) {
    // TRUST — earth-like blue ocean + green continent blobs (flat)
    float f = fbm(uv * 2.6);
    color = blob(f, 0.52, uColorB, uColorA);
  } else if (uType == 2) {
    // FEAR — pale ice planet with a few simple circular craters
    color = uColorB;
    vec2 gv = floor(uv * 6.0);
    vec2 gf = fract(uv * 6.0) - 0.5;
    float h = hash(gv);
    float crater = step(0.75, h) * (1.0 - smoothstep(0.18, 0.22, length(gf)));
    color = mix(color, uColorC, crater);
  } else if (uType == 3) {
    // SURPRISE — flat geometric facets
    vec2 gv = floor(uv * 5.0);
    float h = hash(gv);
    color = blob(h, 0.5, uColorB, uColorA);
    color = mix(color, uColorC, step(0.85, h));
  } else if (uType == 4) {
    // SADNESS — deep blue with simple wave stripes
    float wave = sin(uv.y * 8.0 + sin(uv.x * 4.0) * 0.6);
    color = blob(wave, 0.1, uColorC, uColorB);
  } else if (uType == 5) {
    // DISGUST — magenta with flat swirl arcs
    vec2 cc = uv - 0.5;
    float r = length(cc);
    float a = atan(cc.y, cc.x);
    float swirl = sin(a * 3.0 + r * 7.0);
    color = blob(swirl, 0.3, uColorB, uColorA);
  } else if (uType == 6) {
    // ANGER — red with flat magma cracks/blobs
    float f = fbm(uv * 2.4);
    color = blob(f, 0.48, uColorC, uColorB);
    color = mix(color, uColorA, step(0.7, f));
  } else if (uType == 7) {
    // ANTICIPATION — amber with simple horizontal stripes
    float band = sin(uv.y * 7.0);
    color = blob(band, 0.15, uColorB, uColorA);
    color = mix(color, uColorC, step(0.7, sin(uv.y * 14.0 + 1.0)));
  }

  // Bold dark silhouette stroke at the very rim of the disk (cartoon outline).
  // No 3D shading — pure flat 2D illustrator look.
  float ndv = max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0);
  float rim = 1.0 - ndv;
  float stroke = smoothstep(0.92, 0.99, rim);
  color = mix(color, uInkColor, stroke);

  gl_FragColor = vec4(color, 1.0);
}
`;

const FACE_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

// Kawaii flat face — bold single-ink lines, big round orange blush circles, clean shapes
const FACE_FRAG = /* glsl */ `
precision highp float;
uniform int uType;
uniform vec3 uInkColor;
uniform vec3 uBlushColor;
varying vec2 vUv;

const float AA = 0.012;

float circleFill(vec2 p, vec2 c, float r) {
  return 1.0 - smoothstep(r - AA, r + AA, length(p - c));
}
float ring(vec2 p, vec2 c, float r, float thick) {
  float d = abs(length(p - c) - r);
  return 1.0 - smoothstep(thick - AA, thick + AA, d);
}
float seg(vec2 p, vec2 a, vec2 b, float thick) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa,ba)/dot(ba,ba), 0.0, 1.0);
  float d = length(pa - ba*h);
  return 1.0 - smoothstep(thick - AA, thick + AA, d);
}
float arc(vec2 p, vec2 c, float w, float k, float thick) {
  vec2 d = p - c;
  float y = d.x*d.x * k;
  float dist = abs(d.y - y);
  float inside = step(abs(d.x), w);
  return (1.0 - smoothstep(thick - AA, thick + AA, dist)) * inside;
}
float teardrop(vec2 p, vec2 c, float r) {
  vec2 d = p - c;
  d.x *= 1.0 + clamp(d.y / r, -0.3, 0.5) * 0.8;
  return 1.0 - smoothstep(r - AA, r + AA, length(d));
}

// Features rendered in single ink color. Big kawaii proportions.
float buildInk(vec2 p, float T) {
  float f = 0.0;
  vec2 lE = vec2(-0.30, 0.12);
  vec2 rE = vec2(0.30, 0.12);

  if (uType == 0) {
    // JOY — big happy ^ ^ closed eyes, wide soft smile
    f += arc(p, lE, 0.13, -9.0, T);
    f += arc(p, rE, 0.13, -9.0, T);
    f += arc(p, vec2(0.0, -0.22), 0.22, 2.2, T);
  } else if (uType == 1) {
    // TRUST — gentle ^ ^ with a soft small smile
    f += arc(p, lE, 0.12, -7.0, T);
    f += arc(p, rE, 0.12, -7.0, T);
    f += arc(p, vec2(0.0, -0.22), 0.15, 2.0, T);
  } else if (uType == 2) {
    // FEAR — round wide eyes + small pupils + squiggle mouth
    f += ring(p, lE, 0.11, T);
    f += circleFill(p, lE + vec2(0.0, -0.015), 0.035);
    f += ring(p, rE, 0.11, T);
    f += circleFill(p, rE + vec2(0.0, -0.015), 0.035);
    f += seg(p, vec2(-0.09, -0.22), vec2(-0.03, -0.26), T);
    f += seg(p, vec2(-0.03, -0.26), vec2(0.03, -0.22), T);
    f += seg(p, vec2(0.03, -0.22), vec2(0.09, -0.26), T);
  } else if (uType == 3) {
    // SURPRISE — round eyes + small round O mouth
    f += ring(p, lE, 0.10, T);
    f += circleFill(p, lE, 0.035);
    f += ring(p, rE, 0.10, T);
    f += circleFill(p, rE, 0.035);
    f += ring(p, vec2(0.0, -0.24), 0.085, T);
  } else if (uType == 4) {
    // SADNESS — downward-arc eyes + small frown
    f += arc(p, lE, 0.11, -4.0, T);
    f += arc(p, rE, 0.11, -4.0, T);
    f += circleFill(p, lE + vec2(0.0, -0.035), 0.028);
    f += circleFill(p, rE + vec2(0.0, -0.035), 0.028);
    f += arc(p, vec2(0.0, -0.20), 0.14, -2.0, T);
  } else if (uType == 5) {
    // DISGUST — squint eyes + little tongue curl
    f += seg(p, lE + vec2(-0.11, 0.0), lE + vec2(0.11, 0.03), T);
    f += seg(p, rE + vec2(-0.11, 0.03), rE + vec2(0.11, 0.0), T);
    f += arc(p, vec2(0.04, -0.22), 0.13, 1.6, T);
    f += circleFill(p, vec2(0.08, -0.26), 0.028);
  } else if (uType == 6) {
    // ANGER — thick angled brows + grumpy eyes + flat pressed mouth
    f += seg(p, lE + vec2(-0.14, 0.22), lE + vec2(0.08, 0.06), T * 1.6);
    f += seg(p, rE + vec2(-0.08, 0.06), rE + vec2(0.14, 0.22), T * 1.6);
    f += circleFill(p, lE, 0.04);
    f += circleFill(p, rE, 0.04);
    f += seg(p, vec2(-0.12, -0.24), vec2(0.12, -0.24), T * 1.2);
  } else if (uType == 7) {
    // ANTICIPATION — eager asymmetric brows + bright eyes + smirk
    f += ring(p, lE, 0.095, T);
    f += circleFill(p, lE + vec2(-0.01, -0.01), 0.045);
    f += ring(p, rE, 0.095, T);
    f += circleFill(p, rE + vec2(-0.01, -0.01), 0.045);
    f += arc(p, vec2(-0.30, 0.30), 0.08, -2.5, T * 0.9);
    f += arc(p, vec2(0.30, 0.36), 0.09, -3.0, T * 0.9);
    f += arc(p, vec2(0.04, -0.22), 0.18, 1.2, T);
  }
  return clamp(f, 0.0, 1.0);
}

// Big round orange blush circles — the kawaii signature element
float buildBlush(vec2 p) {
  float b = 0.0;
  float r = 0.14;
  vec2 L = vec2(-0.54, -0.08);
  vec2 R = vec2(0.54, -0.08);
  if (uType == 0 || uType == 1 || uType == 2 || uType == 3 || uType == 4 ||
      uType == 5 || uType == 6 || uType == 7) {
    b += circleFill(p, L, r);
    b += circleFill(p, R, r);
  }
  return clamp(b, 0.0, 1.0);
}

// Small white sparkle highlight inside the eye pupils (for emotions with visible eyes)
float buildEyeShine(vec2 p) {
  float h = 0.0;
  vec2 lE = vec2(-0.30, 0.12);
  vec2 rE = vec2(0.30, 0.12);
  if (uType == 2 || uType == 3 || uType == 6 || uType == 7) {
    h += circleFill(p, lE + vec2(-0.025, 0.008), 0.014);
    h += circleFill(p, rE + vec2(-0.025, 0.008), 0.014);
  } else if (uType == 4) {
    h += circleFill(p, lE + vec2(-0.02, -0.03), 0.012);
    h += circleFill(p, rE + vec2(-0.02, -0.03), 0.012);
  }
  return clamp(h, 0.0, 1.0);
}

// Accent overlay: tear for sadness, sweat for fear
vec4 buildAccent(vec2 p) {
  vec3 col = vec3(0.0);
  float a = 0.0;
  if (uType == 4) {
    float d = teardrop(p, vec2(-0.30, -0.04), 0.06);
    col = vec3(0.55, 0.82, 1.0);
    a = d;
  } else if (uType == 2) {
    float d = teardrop(p, vec2(-0.50, 0.30), 0.05);
    col = vec3(0.55, 0.82, 1.0);
    a = d;
  }
  return vec4(col, a);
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

  // Blush first (under the ink lines)
  float blush = buildBlush(p);
  vec4 layer = vec4(uBlushColor, blush * 0.85);

  // Ink features on top
  float ink = buildInk(p, 0.035);
  layer = over(layer, vec4(uInkColor, ink));

  // Accent (tear/sweat) — colored drops
  vec4 acc = buildAccent(p);
  if (acc.a > 0.01) layer = over(layer, acc);

  // Eye shine (tiny white dot)
  float shine = buildEyeShine(p);
  if (shine > 0.01) layer = over(layer, vec4(1.0, 1.0, 1.0, shine));

  if (layer.a * faceMask < 0.02) discard;
  gl_FragColor = vec4(layer.rgb, layer.a * faceMask);
}
`;

export function Planet({
  emotion,
  intensity,
  rawIntensity,
  orbitRadius,
  orbitSpeed,
  phase,
  onClick,
}: {
  emotion: PlutchikEmotion;
  intensity: number;
  rawIntensity: number;
  orbitRadius: number;
  orbitSpeed: number;
  phase: number;
  onClick?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const meshRef = useRef<THREE.Mesh>(null!);
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const faceRef = useRef<THREE.Mesh>(null!);
  const labelRef = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  const radius = useMemo(() => 0.14 + intensity * 0.62, [intensity]);

  const planetUniforms = useMemo(() => {
    const [a, b, c] = PLANET_COLORS[emotion];
    return {
      uTime: { value: 0 },
      uType: { value: PLANET_TYPE[emotion] },
      uColorA: { value: new THREE.Color(a) },
      uColorB: { value: new THREE.Color(b) },
      uColorC: { value: new THREE.Color(c) },
      uInkColor: { value: new THREE.Color(FACE_INK[emotion]) },
    };
  }, [emotion]);

  const faceUniforms = useMemo(
    () => ({
      uType: { value: PLANET_TYPE[emotion] },
      uInkColor: { value: new THREE.Color(FACE_INK[emotion]) },
      uBlushColor: { value: new THREE.Color(BLUSH_COLOR[emotion]) },
    }),
    [emotion],
  );

  const glowColor = GLOW_COLOR[emotion];
  const labelY = radius + 0.55;
  const faceSize = radius * 1.6;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (matRef.current) matRef.current.uniforms.uTime.value = t;
    if (groupRef.current) {
      const a = t * orbitSpeed + phase;
      groupRef.current.position.x = Math.cos(a) * orbitRadius;
      groupRef.current.position.z = Math.sin(a) * orbitRadius;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.18;
    }
    if (faceRef.current) faceRef.current.quaternion.copy(camera.quaternion);
    if (labelRef.current) labelRef.current.quaternion.copy(camera.quaternion);
  });

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
        }}
      >
        <sphereGeometry args={[radius, 40, 40]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={PLANET_VERT}
          fragmentShader={PLANET_FRAG}
          uniforms={planetUniforms}
        />
      </mesh>

      {/* Soft glow halo — subtle to keep illustrative feel */}
      <mesh>
        <sphereGeometry args={[radius * 1.22, 20, 20]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={hovered ? 0.16 : 0.04 + intensity * 0.06}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Cartoon face — no backdrop, self-outlined for contrast */}
      <mesh ref={faceRef} position={[0, 0, radius * 0.04]} renderOrder={3}>
        <planeGeometry args={[faceSize, faceSize]} />
        <shaderMaterial
          vertexShader={FACE_VERT}
          fragmentShader={FACE_FRAG}
          uniforms={faceUniforms}
          transparent
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      {/* Label */}
      <group ref={labelRef} position={[0, labelY, 0]}>
        <Text
          fontSize={0.24}
          color="#ffffff"
          anchorX="center"
          anchorY="bottom"
          outlineWidth={0.018}
          outlineColor="#000000"
          outlineOpacity={0.95}
        >
          {PLUTCHIK_TITLE[emotion]}
        </Text>
        <Text
          position={[0, -0.04, 0]}
          fontSize={0.15}
          color={glowColor}
          anchorX="center"
          anchorY="top"
          outlineWidth={0.012}
          outlineColor="#000000"
          outlineOpacity={0.9}
        >
          {`${Math.round(rawIntensity)}%`}
        </Text>
        {hovered && (
          <Text
            position={[0, -0.28, 0]}
            fontSize={0.12}
            color="#f1efff"
            anchorX="center"
            anchorY="top"
            maxWidth={2.8}
            textAlign="center"
            outlineWidth={0.01}
            outlineColor="#000000"
            outlineOpacity={0.95}
          >
            {PLUTCHIK_DESCRIPTIONS[emotion]}
          </Text>
        )}
      </group>
    </group>
  );
}
