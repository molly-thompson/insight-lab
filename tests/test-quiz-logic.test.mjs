import { test } from "vite-plus/test";
import assert from "node:assert/strict";
import {
  initializeQuiz,
  resetQuiz,
  getCurrentQuestion,
  getQuestionCount,
  getCurrentIndex,
  answerCurrentQuestion,
  getQuizState,
} from "../assets/js/modules/quiz-logic.js";

test("advances through quiz answers and exposes state", () => {
  initializeQuiz(2);
  assert.strictEqual(getQuestionCount(), 2);
  assert.strictEqual(getCurrentIndex(), 0);
  assert.ok(getCurrentQuestion());

  const first = answerCurrentQuestion("1A");
  assert.deepEqual(first, { next: true });
  assert.strictEqual(getCurrentIndex(), 1);

  const second = answerCurrentQuestion("2A");
  assert.deepEqual(second, { done: true });
  assert.deepEqual(getQuizState().userAnswers, ["1A", "2A"]);
});

test("reset clears quiz state", () => {
  initializeQuiz(2);
  resetQuiz();
  assert.strictEqual(getQuestionCount(), 0);
  assert.strictEqual(getCurrentIndex(), 0);
  assert.strictEqual(getCurrentQuestion(), null);
  assert.deepEqual(getQuizState().userAnswers, []);
});
