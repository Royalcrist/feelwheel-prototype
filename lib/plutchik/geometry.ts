export type PlutchikEmotion =
  | "joy"
  | "trust"
  | "fear"
  | "surprise"
  | "sadness"
  | "disgust"
  | "anger"
  | "anticipation";

export const PLUTCHIK_EMOTIONS: PlutchikEmotion[] = [
  "joy",
  "trust",
  "fear",
  "surprise",
  "sadness",
  "disgust",
  "anger",
  "anticipation",
];

export const PLUTCHIK_ANGLES: Record<PlutchikEmotion, number> = {
  joy: 0,
  anticipation: 45,
  anger: 90,
  disgust: 135,
  sadness: 180,
  surprise: 225,
  fear: 270,
  trust: 315,
};

export const PLUTCHIK_CSS_VAR: Record<PlutchikEmotion, string> = {
  joy: "--plutchik-joy",
  trust: "--plutchik-trust",
  fear: "--plutchik-fear",
  surprise: "--plutchik-surprise",
  sadness: "--plutchik-sadness",
  disgust: "--plutchik-disgust",
  anger: "--plutchik-anger",
  anticipation: "--plutchik-anticipation",
};

export const PLUTCHIK_HEX: Record<PlutchikEmotion, string> = {
  joy: "#f5c85c",
  trust: "#62c9a6",
  fear: "#6a63c9",
  surprise: "#5aa9e6",
  sadness: "#5a70c4",
  disgust: "#b260c2",
  anger: "#e06055",
  anticipation: "#e89b4e",
};

export function polarToXY(angleDeg: number, radius: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: Math.cos(rad) * radius, y: Math.sin(rad) * radius };
}

export function emotionPositionUnit(
  emotion: PlutchikEmotion,
): [number, number] {
  const { x, y } = polarToXY(PLUTCHIK_ANGLES[emotion], 1);
  return [x, -y];
}
