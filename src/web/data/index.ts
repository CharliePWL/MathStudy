import { WEB_HTML_MODULES } from './web-html';
import { WEB_CSS_MODULES } from './web-css';
import { WEB_JS_MODULES } from './web-js';
import { WEB_FETCH_MODULES } from './web-fetch';
import { WebCheatItem, WebModuleData, WebPracticeQuestion } from '../types';

const UNSORTED_MODULES: WebModuleData[] = [
  ...WEB_HTML_MODULES,
  ...WEB_CSS_MODULES,
  ...WEB_JS_MODULES,
  ...WEB_FETCH_MODULES,
];

export const WEB_MODULES: WebModuleData[] = [...UNSORTED_MODULES].sort((a, b) =>
  a.number.localeCompare(b.number)
);

export const WEB_ALL_QUESTIONS: WebPracticeQuestion[] = WEB_MODULES.flatMap((m) => m.questions);

export const WEB_ALL_CHEAT_ITEMS: WebCheatItem[] = WEB_MODULES.flatMap((m) => m.cheatSheet);

export function getWebModuleById(id: string): WebModuleData | undefined {
  return WEB_MODULES.find((m) => m.id === id);
}
