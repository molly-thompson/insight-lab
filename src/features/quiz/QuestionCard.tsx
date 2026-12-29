import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button.tsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import type { QuizQuestion } from "@/data/types.ts";
import { getOptionId, getOptionText } from "@/lib/quiz-data-utils.ts";

export interface QuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  autoFocusFirstOption: boolean;
  onSelect: (ansId: string | undefined) => void;
}

export function QuestionCard({
  question,
  questionNumber,
  autoFocusFirstOption,
  onSelect,
}: QuestionCardProps) {
  const firstOptionRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (autoFocusFirstOption && firstOptionRef.current) {
      firstOptionRef.current.focus();
    }
  }, [question.id, autoFocusFirstOption]);

  return (
    <Card className="insight-glass-card w-full max-w-3xl rounded-3xl border border-border p-2 text-left sm:p-4">
      <CardHeader className="gap-2">
        <CardTitle className="font-heading text-2xl font-bold text-foreground">
          <h3>Question {questionNumber}</h3>
        </CardTitle>
        <CardDescription className="text-base leading-relaxed text-foreground/85">
          {question.text}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {question.options.map((option, index) => {
          const ansId = getOptionId(option, `${question.id}_${index}`);
          const text = getOptionText(option);

          return (
            <Button
              key={ansId}
              ref={index === 0 ? firstOptionRef : undefined}
              type="button"
              variant="outline"
              onClick={() => onSelect(ansId)}
              className="h-auto min-h-14 w-full justify-start rounded-2xl border-brand-aqua/20 bg-background/40 px-4 py-3.5 text-left text-sm leading-snug font-normal whitespace-normal text-foreground transition-all hover:-translate-y-px hover:border-brand-aqua/45 hover:bg-accent hover:text-foreground sm:text-base"
            >
              {text}
            </Button>
          );
        })}
      </CardContent>
    </Card>
  );
}
