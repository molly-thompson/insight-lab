import type { DominantTraitResult, QuizOption, TraitScores } from "../data/types.ts";

export function getPersonalityType(optionObj: QuizOption | null | undefined): string {
  if (!optionObj) return "Unknown";
  if (optionObj.type) return optionObj.type;

  const traits = optionObj.vals;
  if (traits && typeof traits === "object") {
    let top: string | null = null;
    let topVal = -Infinity;

    for (const trait in traits) {
      const value = Number(traits[trait] || 0);
      if (value > topVal) {
        topVal = value;
        top = trait;
      }
    }
    return top || "Unknown";
  }

  return "Unknown";
}

export function findDominantTrait(scores: TraitScores): DominantTraitResult {
  const entries = Object.entries(scores);
  if (entries.length === 0) {
    return { overall: "Balanced", winners: [] };
  }

  let max = -Infinity;
  const winners: string[] = [];

  for (const [, score] of entries) {
    if (score > max) max = score;
  }
  for (const [trait, score] of entries) {
    if (score === max) winners.push(trait);
  }

  let overall = winners.length === 1 ? (winners[0] ?? "Balanced") : "Balanced";
  if (overall === "Unknown" && entries.length > 1) {
    overall = "Balanced";
  }

  return { overall, winners };
}

export function accumulateTraitScores(
  scores: TraitScores,
  optionObj: QuizOption | null | undefined,
): void {
  const traits = optionObj && optionObj.vals;

  if (traits && typeof traits === "object") {
    for (const trait in traits) {
      const value = Number(traits[trait] || 0);
      scores[trait] = (scores[trait] || 0) + value;
    }
    return;
  }

  const typeLabel = optionObj && optionObj.type ? optionObj.type : "Unknown";
  scores[typeLabel] = (scores[typeLabel] || 0) + 1;
}
