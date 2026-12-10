import { PRACTICE_PROBLEMS_PART_1 } from './practiceProblemsPart1';
import { PRACTICE_PROBLEMS_PART_2 } from './practiceProblemsPart2';
import { WARMUP_PROBLEMS } from './warmupProblems';
import { PROBLEM_SUPPORT } from './problemSupport';
import { PROBLEM_KHAN_LINKS } from './khanAcademyLinks';
import { PracticeProblem } from '../types';

function attachSupport(list: PracticeProblem[]): PracticeProblem[] {
  return list.map((p) => {
    const support = PROBLEM_SUPPORT[p.id];
    return {
      ...p,
      hints: support?.hints ?? [],
      helpText: support?.helpText ?? '',
      khanLinks: PROBLEM_KHAN_LINKS[p.id] ?? [],
    };
  });
}

export const PRACTICE_PROBLEMS: PracticeProblem[] = attachSupport([
  ...PRACTICE_PROBLEMS_PART_1,
  ...PRACTICE_PROBLEMS_PART_2,
]);

export const ALL_LEARNING_PROBLEMS: PracticeProblem[] = attachSupport([
  ...WARMUP_PROBLEMS,
  ...PRACTICE_PROBLEMS_PART_1,
  ...PRACTICE_PROBLEMS_PART_2,
]);

export const HARD_PROBLEM_IDS: string[] = PRACTICE_PROBLEMS.filter(
  (p) => p.difficulty === 'Hard' || p.difficulty === 'Medium'
).map((p) => p.id);

export const ALL_IMAGE_COUNT = PRACTICE_PROBLEMS.reduce(
  (sum, p) => sum + p.images.length,
  0
);
