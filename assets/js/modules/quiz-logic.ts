import { questions as questionPool } from "./quiz.ts";
import { findOptionForAnswer } from "./utils/quiz-data-utils.ts";
import type { AnswerStepResult, QuizQuestion, QuizState } from "./types.ts";

export { findOptionForAnswer };

let activeQuestions: QuizQuestion[] = [];
let currentQuestionIndex = 0;
let userAnswers: Array<string | undefined> = [];

export function initializeQuiz(maxQuestions = 30): void {
  const pool = Array.isArray(questionPool) ? questionPool.slice() : [];
  if (pool.length > maxQuestions) {
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const current = pool[i];
      const target = pool[j];
      if (current !== undefined && target !== undefined) {
        pool[i] = target;
        pool[j] = current;
      }
    }
    activeQuestions = pool.slice(0, maxQuestions);
  } else {
    activeQuestions = pool;
  }
  currentQuestionIndex = 0;
  userAnswers = [];
}

export function resetQuiz(): void {
  activeQuestions = [];
  currentQuestionIndex = 0;
  userAnswers = [];
}

export function getCurrentQuestion(): QuizQuestion | null {
  return activeQuestions[currentQuestionIndex] ?? null;
}

export function getQuestionCount(): number {
  return activeQuestions.length;
}

export function getCurrentIndex(): number {
  return currentQuestionIndex;
}

export function answerCurrentQuestion(ansId: string | undefined): AnswerStepResult {
  userAnswers[currentQuestionIndex] = ansId;
  if (currentQuestionIndex < activeQuestions.length - 1) {
    currentQuestionIndex += 1;
    return { next: true };
  }
  return { done: true };
}

// expose current quiz state for consumers that need raw questions/answers
export function getQuizState(): QuizState {
  return {
    activeQuestions: Array.isArray(activeQuestions) ? activeQuestions.slice() : [],
    userAnswers: Array.isArray(userAnswers) ? userAnswers.slice() : [],
  };
}
