import type { PlutchikEmotion } from "./geometry";

export const PLUTCHIK_DESCRIPTIONS: Record<PlutchikEmotion, string> = {
  joy: "A bright, light feeling. Things feel good.",
  trust: "Feeling safe. Knowing someone is there.",
  fear: "Something feels scary or uncertain.",
  surprise: "Something unexpected just happened.",
  sadness: "Hurt about something missing or lost.",
  disgust: "Something feels wrong or off.",
  anger: "Something feels unfair. A fire inside.",
  anticipation: "Waiting, expecting, leaning forward.",
};

export const PLUTCHIK_TITLE: Record<PlutchikEmotion, string> = {
  joy: "Joy",
  trust: "Trust",
  fear: "Fear",
  surprise: "Surprise",
  sadness: "Sadness",
  disgust: "Disgust",
  anger: "Anger",
  anticipation: "Anticipation",
};
