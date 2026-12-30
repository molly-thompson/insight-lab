import { useCallback, useState } from "react";
import { questions as defaultQuestionPool } from "@/data/questions.ts";
import type { QuizEngineState, QuizQuestion, ResultsPayload, Screen } from "@/data/types.ts";
import {
  answerQuestionState,
  createInitialQuizState,
  getCurrentQuestion,
  getProgressPercent,
  startQuizState,
} from "@/lib/quiz-engine.ts";
import { processResultsData } from "@/lib/results-data.ts";

export interface UseQuizOptions {
  questionPool?: readonly QuizQuestion[];
  maxQuestions?: number;
}

export function useQuiz(options: UseQuizOptions = {}) {
  const { questionPool = defaultQuestionPool, maxQuestions = 30 } = options;

  const [screen, setScreen] = useState<Screen>("welcome");
  const [quizState, setQuizState] = useState<QuizEngineState>(createInitialQuizState);
  const [results, setResults] = useState<ResultsPayload | null>(null);

  const startAssessment = useCallback(() => {
    setQuizState(startQuizState(questionPool, maxQuestions));
    setResults(null);
    setScreen("quiz");
  }, [questionPool, maxQuestions]);

  const answerQuestion = useCallback((ansId: string | undefined) => {
    setQuizState((current) => {
      const { state: nextState, done } = answerQuestionState(current, ansId);
      if (done) {
        setResults(processResultsData(nextState.activeQuestions, nextState.userAnswers));
        setScreen("results");
      }
      return nextState;
    });
  }, []);

  const resetToWelcome = useCallback(() => {
    setQuizState(createInitialQuizState());
    setResults(null);
    setScreen("welcome");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return {
    screen,
    currentQuestion: getCurrentQuestion(quizState),
    currentIndex: quizState.currentIndex,
    totalQuestions: quizState.activeQuestions.length,
    progressPercent: getProgressPercent(quizState),
    results,
    startAssessment,
    answerQuestion,
    resetToWelcome,
  };
}
