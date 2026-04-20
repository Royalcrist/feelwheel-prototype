import type { PlutchikEmotion } from "./geometry";

export type DyadClass = "primary" | "secondary" | "tertiary";

export interface PlutchikDyad {
  primaries: [PlutchikEmotion, PlutchikEmotion];
  name: string;
  parentName: string;
  class: DyadClass;
  definition: string;
}

/**
 * Canonical Plutchik dyads (Plutchik 1980, 2001).
 * primaries sorted alphabetically for stable lookup.
 * Note: "Jealousy" is surfaced to parents as the parentName for Envy
 * (Anger+Sadness). Plutchik did not define a direct "jealousy" dyad.
 */
export const PLUTCHIK_DYADS: PlutchikDyad[] = [
  // Primary — adjacent on wheel, mild
  {
    primaries: ["joy", "trust"],
    name: "Love",
    parentName: "Love",
    class: "primary",
    definition:
      "When joy and trust combine — feeling safe and happy with someone.",
  },
  {
    primaries: ["fear", "trust"],
    name: "Submission",
    parentName: "Trusting",
    class: "primary",
    definition:
      "Fear meeting trust — leaning on someone you rely on when uncertain.",
  },
  {
    primaries: ["fear", "surprise"],
    name: "Awe",
    parentName: "Wonder",
    class: "primary",
    definition:
      "Fear and surprise together — astonishment at something overwhelming.",
  },
  {
    primaries: ["sadness", "surprise"],
    name: "Disapproval",
    parentName: "Let Down",
    class: "primary",
    definition:
      "Sadness meeting surprise — feeling let down by the unexpected.",
  },
  {
    primaries: ["disgust", "sadness"],
    name: "Remorse",
    parentName: "Sorry",
    class: "primary",
    definition:
      "Sadness with disgust toward oneself — regret about what happened.",
  },
  {
    primaries: ["anger", "disgust"],
    name: "Contempt",
    parentName: "Disrespect",
    class: "primary",
    definition:
      "Anger and disgust at once — looking down on someone or something.",
  },
  {
    primaries: ["anger", "anticipation"],
    name: "Aggressiveness",
    parentName: "Determined",
    class: "primary",
    definition: "Anger turned forward — pushing hard toward what's next.",
  },
  {
    primaries: ["anticipation", "joy"],
    name: "Optimism",
    parentName: "Hopeful",
    class: "primary",
    definition: "Joy pointing ahead — looking forward with happiness.",
  },
  // Secondary — one emotion apart, intense
  {
    primaries: ["fear", "joy"],
    name: "Guilt",
    parentName: "Guilt",
    class: "secondary",
    definition:
      "Joy tangled with fear — happy about something but worried it was wrong.",
  },
  {
    primaries: ["surprise", "trust"],
    name: "Curiosity",
    parentName: "Curious",
    class: "secondary",
    definition: "Surprise that feels safe — wanting to explore something new.",
  },
  {
    primaries: ["fear", "sadness"],
    name: "Despair",
    parentName: "Hopeless",
    class: "secondary",
    definition: "Fear and sadness together — feeling without a way forward.",
  },
  {
    primaries: ["disgust", "surprise"],
    name: "Unbelief",
    parentName: "Shocked",
    class: "secondary",
    definition: "Surprise crossed with disgust — 'I can't believe this.'",
  },
  {
    primaries: ["anger", "sadness"],
    // Plutchik official = Envy. Parent-facing label is "Jealousy"
    // because that's how parents and kids actually describe the feeling.
    name: "Envy",
    parentName: "Jealousy",
    class: "secondary",
    definition:
      "Sadness about what's missing mixed with anger that someone else has it.",
  },
  {
    primaries: ["anticipation", "disgust"],
    name: "Cynicism",
    parentName: "Distrust",
    class: "secondary",
    definition:
      "Disgust looking forward — expecting the worst from what's coming.",
  },
  {
    primaries: ["anger", "joy"],
    name: "Pride",
    parentName: "Pride",
    class: "secondary",
    definition: "Joy with a flash of anger — 'I did it my way.'",
  },
  {
    primaries: ["anticipation", "trust"],
    name: "Hope",
    parentName: "Hope",
    class: "secondary",
    definition:
      "Trust that good things are coming — quietly expecting the best.",
  },
  // Tertiary — two apart on wheel, conflicting
  {
    primaries: ["joy", "surprise"],
    name: "Delight",
    parentName: "Delighted",
    class: "tertiary",
    definition: "Joy with surprise — a happy moment you didn't see coming.",
  },
  {
    primaries: ["sadness", "trust"],
    name: "Sentimentality",
    parentName: "Tender",
    class: "tertiary",
    definition: "Trust and sadness together — tenderness about something gone.",
  },
  {
    primaries: ["disgust", "fear"],
    name: "Shame",
    parentName: "Shame",
    class: "tertiary",
    definition:
      "Fear and disgust at oneself — wishing no one saw what happened.",
  },
  {
    primaries: ["anger", "surprise"],
    name: "Outrage",
    parentName: "Furious",
    class: "tertiary",
    definition: "Sudden anger — shocked AND furious at the same time.",
  },
  {
    primaries: ["anticipation", "sadness"],
    name: "Pessimism",
    parentName: "Worried",
    class: "tertiary",
    definition: "Sadness looking forward — expecting things to go badly.",
  },
  {
    primaries: ["disgust", "joy"],
    name: "Morbidness",
    parentName: "Bittersweet",
    class: "tertiary",
    definition: "Joy tinged with disgust — liking what you know you shouldn't.",
  },
  {
    primaries: ["anger", "trust"],
    name: "Dominance",
    parentName: "Confident",
    class: "tertiary",
    definition: "Trust with an edge — sure of your ground and ready to defend.",
  },
  {
    primaries: ["anticipation", "fear"],
    name: "Anxiety",
    parentName: "Anxious",
    class: "tertiary",
    definition:
      "Fear about what's coming — bracing for something you can't control.",
  },
];

function sortPair(
  a: PlutchikEmotion,
  b: PlutchikEmotion,
): [PlutchikEmotion, PlutchikEmotion] {
  return (a < b ? [a, b] : [b, a]) as [PlutchikEmotion, PlutchikEmotion];
}

export function findDyad(
  a: PlutchikEmotion,
  b: PlutchikEmotion,
): PlutchikDyad | undefined {
  const [p1, p2] = sortPair(a, b);
  return PLUTCHIK_DYADS.find(
    (d) => d.primaries[0] === p1 && d.primaries[1] === p2,
  );
}

/**
 * Given 8 Plutchik intensities (0-100), return the dyad for the top-2
 * emotions, subject to gating thresholds that prevent noisy triads
 * from producing misleading dyads.
 */
export function detectedDyad(
  intensities: Record<PlutchikEmotion, number>,
): PlutchikDyad | undefined {
  const sorted = (
    Object.entries(intensities) as [PlutchikEmotion, number][]
  ).sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((s, [, v]) => s + v, 0) || 1;
  const p = sorted.map(([e, v]) => ({ emotion: e, p: v / total }));
  const [top1, top2, top3] = p;
  if (!top1 || !top2 || !top3) return undefined;
  // Gating: top-1 confident, clear gap to 3rd, top-2 substantial
  if (top1.p < 0.2) return undefined;
  if (top2.p < 0.12) return undefined;
  if (top1.p - top3.p < 0.08) return undefined;
  return findDyad(top1.emotion, top2.emotion);
}
