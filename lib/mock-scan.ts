import type { PlutchikEmotion } from "./plutchik/geometry";

export interface Scan {
  id: string;
  childName: string;
  timestamp: string;
  intensities: Record<PlutchikEmotion, number>;
  context: { trigger: string; location: string };
}

/**
 * The shared mock scan used across all 4 prototype canvases.
 * Anna, post-sibling-argument: anger+sadness dominant (colloquial "Jealousy",
 * Plutchik's Envy), with fear and disgust elevated.
 */
export const ANNA_JEALOUSY_SCAN: Scan = {
  id: "anna-jealousy",
  childName: "Anna",
  timestamp: "2026-04-19T15:45:00Z",
  intensities: {
    joy: 12,
    trust: 8,
    fear: 45,
    surprise: 5,
    sadness: 68,
    disgust: 55,
    anger: 85,
    anticipation: 20,
  },
  context: { trigger: "Sibling argument", location: "Living room" },
};
