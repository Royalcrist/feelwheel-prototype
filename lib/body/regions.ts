import * as THREE from "three";

export type BodyRegion =
  | "head"
  | "face"
  | "throat"
  | "chest"
  | "upperBack"
  | "shoulderL"
  | "shoulderR"
  | "armL"
  | "armR"
  | "handL"
  | "handR"
  | "abdomen"
  | "lowerBack"
  | "pelvis"
  | "legL"
  | "legR";

export const REGION_LABELS: Record<BodyRegion, string> = {
  head: "Head",
  face: "Face",
  throat: "Throat",
  chest: "Chest",
  upperBack: "Upper back",
  shoulderL: "Left shoulder",
  shoulderR: "Right shoulder",
  armL: "Left arm",
  armR: "Right arm",
  handL: "Left hand",
  handR: "Right hand",
  abdomen: "Stomach",
  lowerBack: "Lower back",
  pelvis: "Pelvis",
  legL: "Left leg",
  legR: "Right leg",
};

/**
 * Region centroids and radii for a standing humanoid centered at origin,
 * Y axis up. Measured in world units (total height ~3.2).
 */
export interface RegionDef {
  region: BodyRegion;
  center: [number, number, number];
  /** Sphere of influence for classifying nearby points */
  radius: number;
}

export const REGION_DEFS: RegionDef[] = [
  { region: "head", center: [0, 1.62, 0], radius: 0.22 },
  { region: "face", center: [0, 1.56, 0.18], radius: 0.15 },
  { region: "throat", center: [0, 1.34, 0.05], radius: 0.12 },
  { region: "chest", center: [0, 1.0, 0.15], radius: 0.28 },
  { region: "upperBack", center: [0, 1.0, -0.15], radius: 0.28 },
  { region: "shoulderL", center: [-0.33, 1.18, 0], radius: 0.17 },
  { region: "shoulderR", center: [0.33, 1.18, 0], radius: 0.17 },
  { region: "armL", center: [-0.4, 0.72, 0], radius: 0.28 },
  { region: "armR", center: [0.4, 0.72, 0], radius: 0.28 },
  { region: "handL", center: [-0.42, 0.25, 0], radius: 0.12 },
  { region: "handR", center: [0.42, 0.25, 0], radius: 0.12 },
  { region: "abdomen", center: [0, 0.7, 0.14], radius: 0.2 },
  { region: "lowerBack", center: [0, 0.7, -0.14], radius: 0.2 },
  { region: "pelvis", center: [0, 0.4, 0], radius: 0.22 },
  { region: "legL", center: [-0.14, -0.3, 0], radius: 0.35 },
  { region: "legR", center: [0.14, -0.3, 0], radius: 0.35 },
];

export function classifyPoint(p: THREE.Vector3): BodyRegion {
  let bestDist = Infinity;
  let bestRegion: BodyRegion = "chest";
  for (const d of REGION_DEFS) {
    const dx = p.x - d.center[0];
    const dy = p.y - d.center[1];
    const dz = p.z - d.center[2];
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist < bestDist) {
      bestDist = dist;
      bestRegion = d.region;
    }
  }
  return bestRegion;
}

export function centerOf(region: BodyRegion): THREE.Vector3 {
  const d = REGION_DEFS.find((r) => r.region === region);
  return new THREE.Vector3(...(d?.center ?? [0, 0, 0]));
}

/**
 * Sensation tags per quadrant of the Valence × Intensity matrix.
 * x: valence -1..1 (unpleasant → pleasant)
 * y: intensity 0..1 (low → high)
 * Returns array of tags relevant to the current quadrant.
 */
export function tagsForMatrix(valence: number, intensity: number): string[] {
  const high = intensity > 0.5;
  const pleasant = valence > 0;
  if (high && !pleasant) {
    return ["Achy", "Sore", "Tight", "Stiff", "Throbbing", "Pounding"];
  } else if (high && pleasant) {
    return ["Tingling", "Warm", "Buzzing", "Energized", "Pulsing"];
  } else if (!high && !pleasant) {
    return ["Numb", "Heavy", "Dull", "Constricted", "Empty"];
  }
  return ["Calm", "Soft", "Light", "Open", "Relaxed"];
}

/** Map matrix coords to an OKLCH-ish color for the reticle. */
export function colorForMatrix(valence: number, intensity: number): string {
  const high = intensity > 0.5;
  const pleasant = valence > 0;
  if (high && !pleasant) return "#e06055"; // anger-red
  if (high && pleasant) return "#f5c85c"; // joy-gold
  if (!high && !pleasant) return "#5a70c4"; // sadness-blue
  return "#62c9a6"; // trust-teal
}
