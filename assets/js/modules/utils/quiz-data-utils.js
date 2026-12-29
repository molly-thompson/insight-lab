export function findOptionForAnswer(question, ansId) {
  if (!question || !Array.isArray(question.options)) return undefined;
  return question.options.find((option) => option.ansId === ansId);
}

export function getOptionId(option, fallback) {
  return option && option.ansId !== undefined ? option.ansId : fallback;
}

export function getOptionText(option) {
  if (!option) return "";
  if (typeof option.text === "string") return option.text;
  if (typeof option.answer === "string") return option.answer;
  return String(option);
}
