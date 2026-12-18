export type ProblemStatus = 'unseen' | 'mastered' | 'almost_there' | 'needs_review';

export type Difficulty = 'Core' | 'Medium' | 'Hard';

export type VisualDiagramId =
  | 'q02-log-graph'
  | 'q12-nested-venn'
  | 'q13-three-venn'
  | 'wt-function-machine'
  | 'wt-set-ops'
  | 'wt-tree-probability'
  | 'wt-outliers-numberline'
  | 'wt-derivative-tangent'
  | 'wt-gradient-hill';

export interface KhanLink {
  title: string;
  url: string;
}

export interface FormulaItem {
  id: string;
  sessionId: string;
  title: string;
  latex: string;
  note?: string;
  highYield?: boolean;
}

export interface ConceptBlock {
  title: string;
  content: string;
}

export interface WalkthroughStep {
  title: string;
  explanation: string;
  visual?: VisualDiagramId;
  workedExample?: {
    problem: string;
    solution: string;
  };
  whyItWorks?: string;
}

export interface SessionData {
  id: string;
  number: string;
  week: string;
  title: string;
  courseUrl: string;
  day: number;
  overview: string;
  keyConcepts: string[];
  learningObjectives: string[];
  definitions: ConceptBlock[];
  theorems: ConceptBlock[];
  formulas: FormulaItem[];
  pitfalls: string[];
  walkthrough?: WalkthroughStep[];
  khanLinks?: KhanLink[];
}

export interface PracticeImageRef {
  filename: string;
  label: string;
}

export interface SolutionStep {
  title: string;
  content: string;
}

export interface PracticeProblem {
  id: string;
  examQuestionNumber: string;
  sessionId: string;
  day: number;
  title: string;
  difficulty: Difficulty;
  images: PracticeImageRef[];
  visual?: VisualDiagramId;
  prompt: string;
  wiseFlowFormatHint: string;
  finalAnswer: string;
  steps: SolutionStep[];
  tags: string[];
  hints?: string[];
  helpText?: string;
  khanLinks?: KhanLink[];
}

export interface StudyDay {
  day: number;
  title: string;
  subtitle: string;
  type: 'core' | 'mock' | 'final';
  estimatedHours: number;
  sessionIds: string[];
  goals: string[];
}
