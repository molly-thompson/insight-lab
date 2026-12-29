import type { QuizOption } from "../data/types.ts";

export function findOptionForAnswer<TOption extends { ansId?: unknown }>(
  question: { options?: readonly TOption[] } | null | undefined,
  ansId: unknown,
): TOption | undefined {
  if (!question || !Array.isArray(question.options)) return undefined;
  return question.options.find((option) => option.ansId === ansId);
}

export function getOptionId<TId = string>(
  option: { ansId?: TId } | null | undefined,
): TId | undefined;
export function getOptionId<TId = string, TFallback = undefined>(
  option: { ansId?: TId } | null | undefined,
  fallback: TFallback,
): TId | TFallback;
export function getOptionId<TId = string, TFallback = undefined>(
  option: { ansId?: TId } | null | undefined,
  fallback?: TFallback,
): TId | TFallback | undefined {
  if (option?.ansId !== undefined) return option.ansId;
  return fallback;
}

export function getOptionText(
  option: QuizOption | string | number | boolean | null | undefined,
): string {
  if (!option) return "";
  if (typeof option !== "object") return String(option);
  if (typeof option.text === "string") return option.text;
  if (typeof option.answer === "string") return option.answer;
  return String(Object(option));
}
