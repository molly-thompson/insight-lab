import { test } from "vite-plus/test";
import assert from "node:assert/strict";
import {
  answerQuestionState,
  createInitialQuizState,
  getCurrentQuestion,
  getProgressPercent,
  startQuizState,
} from "../src/lib/quiz-engine.ts";
import type { QuizQuestion } from "../src/data/types.ts";

const samplePool: QuizQuestion[] = [
  {
    id: 1,
    title: "Question 1",
    text: "First?",
    options: [
      {
        ansId: "1A",
        text: "A",
        vals: { sociable: 1, impulsive: 0, planner: 0, empathic: 0, logical: 0 },
      },
    ],
  },
  {
    id: 2,
    title: "Question 2",
    text: "Second?",
    options: [
      {
        ansId: "2A",
        text: "A",
        vals: { sociable: 0, impulsive: 0, planner: 1, empathic: 0, logical: 0 },
      },
    ],
  },
  {
    id: 3,
    title: "Question 3",
    text: "Third?",
    options: [
      {
        ansId: "3A",
        text: "A",
        vals: { sociable: 0, impulsive: 0, planner: 0, empathic: 1, logical: 0 },
      },
    ],
  },
];

test("starts quiz with capped question count and initial index", () => {
  const state = startQuizState(samplePool, 2);
  assert.strictEqual(state.activeQuestions.length, 2);
  assert.strictEqual(state.currentIndex, 0);
  assert.deepEqual(state.userAnswers, []);
  assert.ok(getCurrentQuestion(state));
  assert.strictEqual(getProgressPercent(state), 50);
});

test("advances immutably through answers and finishes on the last question", () => {
  const initial = startQuizState(samplePool, 2);
  const firstStep = answerQuestionState(initial, "1A");
  assert.strictEqual(firstStep.done, false);
  assert.strictEqual(firstStep.state.currentIndex, 1);
  assert.deepEqual(firstStep.state.userAnswers, ["1A"]);
  assert.strictEqual(initial.currentIndex, 0);
  assert.deepEqual(initial.userAnswers, []);
  assert.strictEqual(getProgressPercent(firstStep.state), 100);

  const secondStep = answerQuestionState(firstStep.state, "2A");
  assert.strictEqual(secondStep.done, true);
  assert.deepEqual(secondStep.state.userAnswers, ["1A", "2A"]);
});

test("createInitialQuizState resets questions, index, answers, and progress", () => {
  const empty = createInitialQuizState();
  assert.strictEqual(empty.activeQuestions.length, 0);
  assert.strictEqual(empty.currentIndex, 0);
  assert.strictEqual(getCurrentQuestion(empty), null);
  assert.strictEqual(getProgressPercent(empty), 0);
  assert.deepEqual(empty.userAnswers, []);
});
