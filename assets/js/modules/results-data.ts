// Any functionality related to results-data processing

import { findOptionForAnswer, getOptionText } from "./utils/quiz-data-utils.ts";
import { accumulateTraitScores, findDominantTrait, getPersonalityType } from "./utils/scoring.ts";
import type {
  ChartDataPoint,
  ProcessedAnswer,
  Question,
  ResultsPayload,
  TraitScores,
} from "./types.ts";

export function processResultsData(
  questions: readonly Question[],
  selectedAnswers: ReadonlyArray<string | undefined>,
): ResultsPayload {
  const scores: TraitScores = {};
  const answers: ProcessedAnswer[] = [];

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    if (!question) continue;
    const selectedAnsId = selectedAnswers[i];

    const optionObj = findOptionForAnswer(question, selectedAnsId);
    const choice = optionObj ? getOptionText(optionObj) : "(no answer)";

    accumulateTraitScores(scores, optionObj);

    answers.push({
      question: question.text,
      choice,
      label: getPersonalityType(optionObj),
    });
  }

  const results = findDominantTrait(scores);

  return {
    overall: results.overall,
    winners: results.winners,
    scores,
    answers,
  };
}

export function getTopScores(scores: TraitScores, limit = 5): ChartDataPoint[] {
  return Object.entries(scores)
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA)
    .slice(0, limit)
    .map(([trait, score]) => ({
      category: trait,
      value: score,
    }));
}
