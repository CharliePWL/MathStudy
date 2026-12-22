export type WebProblemStatus = 'unseen' | 'mastered' | 'needs_review';

export type WebQuestionKind =
  | 'conceptual'
  | 'predict_output'
  | 'spot_bug'
  | 'mcq_single'
  | 'mcq_multi'
  | 'true_false'
  | 'fill_blanks'
  | 'match';

export type WebCodeLanguage = 'html' | 'css' | 'javascript' | 'json' | 'bash' | 'text';

export type WebUnitName =
  | 'HTML & Web Basics'
  | 'CSS & Layout'
  | 'Design & Accessibility'
  | 'JavaScript & DOM'
  | 'APIs, Data & Exam Prep';

export interface WebCodeBlock {
  language: WebCodeLanguage;
  label?: string;
  code: string;
}

export interface WebCheatItem {
  id: string;
  moduleId: string;
  category: string;
  item: string;
  syntax: string;
  description: string;
  example?: string;
  highYield?: boolean;
}

export interface WebWalkthroughStep {
  title: string;
  explanation: string;
  codeBlock?: WebCodeBlock;
  keyTakeaway?: string;
}

export interface WebSolutionStep {
  title: string;
  explanation: string;
  codeBlock?: WebCodeBlock;
}

export interface WebQuestionOption {
  id: string;
  label: string;
}

export interface WebDragBlankSegment {
  text?: string;
  blankIndex?: number;
}

export interface WebFillBlanksSpec {
  segments: WebDragBlankSegment[];
  bank: string[];
  expected: string[];
}

export interface WebMatchSpec {
  pairs: {
    id: string;
    prompt: string;
    expectedLabel: string;
  }[];
  bank: string[];
}

export interface WebPracticeQuestion {
  id: string;
  moduleId: string;
  kind: WebQuestionKind;
  difficulty: 'Core' | 'Medium' | 'Hard';
  title: string;
  prompt: string;
  codeSnippet?: WebCodeBlock;
  options?: WebQuestionOption[];
  correctOptionIds?: string[];
  fillBlanksSpec?: WebFillBlanksSpec;
  matchSpec?: WebMatchSpec;
  expectedAnswer: string;
  hint?: string;
  steps: WebSolutionStep[];
  tags: string[];
}

export interface WebModuleData {
  id: string;
  number: string;
  title: string;
  courseUrl: string;
  unit: WebUnitName;
  overview: string;
  keyConcepts: string[];
  learningObjectives: string[];
  examTraps: string[];
  walkthrough: WebWalkthroughStep[];
  cheatSheet: WebCheatItem[];
  questions: WebPracticeQuestion[];
}
