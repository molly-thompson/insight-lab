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

export interface QuizEngineState {
  activeQuestions: QuizQuestion[];
  currentIndex: number;
  userAnswers: Array<string | undefined>;
}

export type Screen = "welcome" | "quiz" | "results";
