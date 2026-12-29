import { useEffect, useRef } from "react";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/ui/progress.tsx";
import type { QuizQuestion } from "@/data/types.ts";
import { QuestionCard } from "./QuestionCard.tsx";

export interface QuizScreenProps {
  question: QuizQuestion | null;
  currentIndex: number;
  totalQuestions: number;
  progressPercent: number;
  onSelect: (ansId: string | undefined) => void;
}

export function QuizScreen({
  question,
  currentIndex,
  totalQuestions,
  progressPercent,
  onSelect,
}: QuizScreenProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section
      aria-labelledby="quiz-heading"
      className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 py-10"
    >
      <h2
        id="quiz-heading"
        ref={headingRef}
        tabIndex={-1}
        className="font-heading text-3xl font-bold tracking-tight text-foreground outline-none"
      >
        Personality assessment
      </h2>

      <div className="flex w-full flex-col gap-2">
        <div className="flex items-center justify-between text-sm font-medium text-foreground">
          <p className="font-heading">
            Question {currentIndex + 1} of {totalQuestions}
          </p>
          <span className="font-mono text-xs text-brand-aqua tabular-nums">{progressPercent}%</span>
        </div>

        <Progress value={progressPercent} aria-label="Assessment progress" className="w-full gap-0">
          <ProgressTrack className="h-5 rounded-full border border-brand-aqua/25 bg-foreground/10">
            <ProgressIndicator className="insight-cta-gradient rounded-full transition-all duration-300" />
          </ProgressTrack>
        </Progress>
      </div>

      {question ? (
        <QuestionCard
          key={question.id}
          question={question}
          questionNumber={currentIndex + 1}
          autoFocusFirstOption={currentIndex > 0}
          onSelect={onSelect}
        />
      ) : null}
    </section>
  );
}
