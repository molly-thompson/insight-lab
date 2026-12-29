// Any functionality related to results-data processing

import { findOptionForAnswer, getOptionText } from "./utils/quiz-data-utils.js";
import {
  accumulateTraitScores,
  findDominantTrait,
  getPersonalityType,
} from "./utils/scoring.js";


export function processResultsData(questions, selectedAnswers) {
  const scores = {};
  const answers = [];

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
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

export function getTopScores(scores, limit = 5) {
  return Object.entries(scores)
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA)
    .slice(0, limit)
    .map(([trait, score]) => ({
      category: trait,
      value: score,
    }));
}
