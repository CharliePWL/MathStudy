import { SESSIONS_PART_1 } from './sessionsPart1';
import { SESSIONS_PART_2 } from './sessionsPart2';
import { WALKTHROUGHS_PART_1 } from './walkthroughsPart1';
import { WALKTHROUGHS_PART_2 } from './walkthroughsPart2';
import { SESSION_KHAN_LINKS } from './khanAcademyLinks';
import { FormulaItem, SessionData } from '../types';

const ALL_WALKTHROUGHS = {
  ...WALKTHROUGHS_PART_1,
  ...WALKTHROUGHS_PART_2,
};

export const SESSIONS: SessionData[] = [...SESSIONS_PART_1, ...SESSIONS_PART_2].map((s) => ({
  ...s,
  walkthrough: ALL_WALKTHROUGHS[s.id] ?? [],
  khanLinks: SESSION_KHAN_LINKS[s.id] ?? [],
}));

export const ALL_FORMULAS: FormulaItem[] = SESSIONS.flatMap((s) => s.formulas);

export function getSessionById(id: string): SessionData | undefined {
  return SESSIONS.find((s) => s.id === id);
}
