import { questions as questionPool } from "./quiz.js";
import { findOptionForAnswer } from "./utils/quiz-data-utils.js";

export { findOptionForAnswer };

let activeQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];

export function initializeQuiz(maxQuestions = 30) {
  const pool = Array.isArray(questionPool) ? questionPool.slice() : [];
  if (pool.length > maxQuestions) {
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    activeQuestions = pool.slice(0, maxQuestions);
  } else {
    activeQuestions = pool;
  }
  currentQuestionIndex = 0;
  userAnswers = [];
}

export function resetQuiz() {
  activeQuestions = [];
  currentQuestionIndex = 0;
  userAnswers = [];
}

export function getCurrentQuestion() {
  return activeQuestions[currentQuestionIndex] || null;
}

export function getQuestionCount() {
  return activeQuestions.length;
}

export function getCurrentIndex() {
  return currentQuestionIndex;
}

export function answerCurrentQuestion(ansId) {
  userAnswers[currentQuestionIndex] = ansId;
  if (currentQuestionIndex < activeQuestions.length - 1) {
    currentQuestionIndex += 1;
    return { next: true };
  }
  return { done: true };
}

// expose current quiz state for consumers that need raw questions/answers
export function getQuizState() {
  return {
    activeQuestions: Array.isArray(activeQuestions) ? activeQuestions.slice() : [],
    userAnswers: Array.isArray(userAnswers) ? userAnswers.slice() : [],
  };
}
