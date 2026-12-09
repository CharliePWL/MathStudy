import { PRACTICE_PROBLEMS_PART_1 } from './practiceProblemsPart1';
import { PRACTICE_PROBLEMS_PART_2 } from './practiceProblemsPart2';
import { PracticeProblem } from '../types';

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  ...PRACTICE_PROBLEMS_PART_1,
  ...PRACTICE_PROBLEMS_PART_2,
];

export const HARD_PROBLEM_IDS: string[] = PRACTICE_PROBLEMS.filter(
  (p) => p.difficulty === 'Hard' || p.difficulty === 'Medium'
).map((p) => p.id);

export const ALL_IMAGE_COUNT = PRACTICE_PROBLEMS.reduce(
  (sum, p) => sum + p.images.length,
  0
);
