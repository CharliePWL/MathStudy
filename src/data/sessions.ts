import { SESSIONS_PART_1 } from './sessionsPart1';
import { SESSIONS_PART_2 } from './sessionsPart2';
import { FormulaItem, SessionData } from '../types';

export const SESSIONS: SessionData[] = [...SESSIONS_PART_1, ...SESSIONS_PART_2];

export const ALL_FORMULAS: FormulaItem[] = SESSIONS.flatMap((s) => s.formulas);

export function getSessionById(id: string): SessionData | undefined {
  return SESSIONS.find((s) => s.id === id);
}
