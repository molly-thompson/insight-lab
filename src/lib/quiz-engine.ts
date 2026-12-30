import type { QuizEngineState, QuizQuestion } from "../data/types.ts";

export function createInitialQuizState(): QuizEngineState {
  return {
    activeQuestions: [],
    currentIndex: 0,
    userAnswers: [],
  };
}

export function startQuizState(
  questionPool: readonly QuizQuestion[],
  maxQuestions = 30,
): QuizEngineState {
  const pool = questionPool.slice();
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
    return {
      activeQuestions: pool.slice(0, maxQuestions),
      currentIndex: 0,
      userAnswers: [],
    };
  }

  return {
    activeQuestions: pool,
    currentIndex: 0,
    userAnswers: [],
  };
}

export function answerQuestionState(
  state: QuizEngineState,
  ansId: string | undefined,
): { state: QuizEngineState; done: boolean } {
  const userAnswers = state.userAnswers.slice();
  userAnswers[state.currentIndex] = ansId;

  if (state.currentIndex < state.activeQuestions.length - 1) {
    return {
      state: {
        activeQuestions: state.activeQuestions,
        currentIndex: state.currentIndex + 1,
        userAnswers,
      },
      done: false,
    };
  }

  return {
    state: {
      activeQuestions: state.activeQuestions,
      currentIndex: state.currentIndex,
      userAnswers,
    },
    done: true,
  };
}

export function getCurrentQuestion(state: QuizEngineState): QuizQuestion | null {
  return state.activeQuestions[state.currentIndex] ?? null;
}

export function getProgressPercent(state: QuizEngineState): number {
  const total = state.activeQuestions.length;
  if (total === 0) return 0;
  return Math.round(((state.currentIndex + 1) / total) * 100);
}
