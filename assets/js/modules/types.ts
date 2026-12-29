export type TraitScores = Record<string, number>;

export type TraitValues = Record<string, number | string>;

export type QuizTraitWeights = {
  sociable: number;
  impulsive: number;
  planner: number;
  empathic: number;
  logical: number;
};

export interface QuizOption {
  ansId?: string;
  text?: string;
  answer?: string;
  type?: string;
  vals?: TraitValues;
}

export interface QuizQuestionOption {
  ansId: string;
  text: string;
  vals: QuizTraitWeights;
}

export interface Question {
  id?: number | string;
  title?: string;
  text: string;
  options: readonly QuizOption[];
}

export interface QuizQuestion extends Question {
  id: number;
  title: string;
  text: string;
  options: QuizQuestionOption[];
}

export interface DominantTraitResult {
  overall: string;
  winners: string[];
}

export interface ProcessedAnswer {
  question: string;
  choice: string;
  label: string;
}

export interface ResultsPayload {
  overall: string;
  winners: string[];
  scores: TraitScores;
  answers: ProcessedAnswer[];
}

export interface ChartDataPoint {
  category: string;
  value: number;
}

export interface ResultsInput {
  questions?: readonly Question[];
  answers?: ReadonlyArray<string | undefined>;
}

export interface ResultsLayout {
  container: HTMLElement;
  chartDesktopSlot: HTMLElement | null;
  chartMobileSlot: HTMLElement | null;
  mobileChartTabTrigger: HTMLElement | null;
  restartButton: HTMLElement | null;
}

export interface TraitRankStyle {
  border: number;
  base: number;
  toneClass: string;
}

export type AnswerStepResult = { next: true } | { done: true };

export interface QuizState {
  activeQuestions: QuizQuestion[];
  userAnswers: Array<string | undefined>;
}
