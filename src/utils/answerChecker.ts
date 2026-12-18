export interface AnswerCheckResult {
  status: 'correct' | 'close' | 'incorrect';
  feedback: string;
}

function normalizeWhitespace(s: string): string {
  return s
    .replace(/\$/g, '')
    .replace(/^[a-zA-Z_]+\s*=\s*/, '') // strip leading "x ="
    .trim();
}

function parseFractionOrNumber(token: string): number | null {
  const cleaned = token.replace(/%$/, '').replace(/ms$/i, '').trim();
  if (!cleaned) return null;
  if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(cleaned)) {
    const [numStr, denStr] = cleaned.split('/');
    const num = Number(numStr);
    const den = Number(denStr);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
    return num / den;
  }
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function tokenizeList(raw: string): string[] {
  return raw
    .replace(/[()[\]{}]/g, ' ')
    .replace(/;/g, ' ')
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function numbersMatch(actual: number[], expected: number[], tol = 1e-3): boolean {
  if (actual.length !== expected.length) return false;
  return expected.every((exp, i) => Math.abs(actual[i] - exp) <= tol);
}

function toNumericList(tokens: string[]): number[] | null {
  const nums: number[] = [];
  for (const t of tokens) {
    const val = parseFractionOrNumber(t);
    if (val === null) return null;
    nums.push(val);
  }
  return nums;
}

export function checkUserAnswer(problemId: string, rawInput: string): AnswerCheckResult | null {
  const trimmed = normalizeWhitespace(rawInput);
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  const compactNoComma = trimmed.replace(/[,\s]/g, '');

  // Single-number problems (optionally accepting fractions)
  const singleNumberMap: Record<string, { val: number; tol?: number }> = {
    w04a: { val: 455 },
    w04b: { val: 1 / 6, tol: 0.002 },
    w10a: { val: 1 },
    q02: { val: 9 },
    q03: { val: 32 },
    q07: { val: 60 },
    q08a: { val: 91 },
    q09: { val: 10 },
    q11: { val: 168 },
    q12: { val: 98 },
    q13: { val: 6 },
    q14a: { val: 100000 },
    q21a: { val: 1 },
    q23a: { val: 2 },
  };

  if (problemId in singleNumberMap) {
    const spec = singleNumberMap[problemId];
    // Handle 10^5 or 100,000 for q14a
    if (problemId === 'q14a' && (compactNoComma === '100000' || lower === '10^5')) {
      return { status: 'correct', feedback: 'Exact match! 100,000 passwords.' };
    }
    const parsed = parseFractionOrNumber(trimmed.replace(/,/g, ''));
    if (parsed !== null && Math.abs(parsed - spec.val) <= (spec.tol ?? 1e-4)) {
      return { status: 'correct', feedback: 'Spot on! Your answer matches.' };
    }
    return { status: 'incorrect', feedback: 'Not quite — check the steps below to see why.' };
  }

  // WiseFlow "integer after 0." or "0,0" problems (accept both decimal and WiseFlow box integer)
  const wiseFlowDecimals: Record<
    string,
    { boxInt: number; decimal: number; tol: number; prefix: string }
  > = {
    q16: { boxInt: 79, decimal: 0.79, tol: 0.006, prefix: '0.' },
    q14b: { boxInt: 26, decimal: 9 / 35, tol: 0.006, prefix: '0.' },
    q15: { boxInt: 81, decimal: 0.81, tol: 0.005, prefix: '0.' },
    q18: { boxInt: 36, decimal: 5 / 137, tol: 0.001, prefix: '0,0' },
  };

  if (problemId in wiseFlowDecimals) {
    const spec = wiseFlowDecimals[problemId];
    const normalizedNum = parseFractionOrNumber(trimmed.replace(',', '.'));
    if (normalizedNum !== null) {
      if (Math.abs(normalizedNum - spec.boxInt) < 1e-4) {
        return {
          status: 'correct',
          feedback: `Exact match for the WiseFlow box (${spec.boxInt})!`,
        };
      }
      if (Math.abs(normalizedNum - spec.decimal) <= spec.tol) {
        return {
          status: 'close',
          feedback: `Right math! Just remember in WiseFlow "${spec.prefix}[ ]" is pre-printed, so type ${spec.boxInt}.`,
        };
      }
    }
    return { status: 'incorrect', feedback: 'Not quite — compare your steps with the guide below.' };
  }

  // Special text / multi-box problems
  switch (problemId) {
    case 'w05a': {
      const n = parseFractionOrNumber(trimmed.replace(',', '.'));
      if (n !== null && (Math.abs(n - 18 / 67) <= 0.002 || Math.abs(n - 26.87) <= 0.1)) {
        return { status: 'correct', feedback: 'Exact match! 18/67 ≈ 0.2687.' };
      }
      return { status: 'incorrect', feedback: 'Not quite — review the 1,000-people breakdown below.' };
    }
    case 'w07a': {
      if (
        lower.includes('no solution') ||
        lower.includes('inconsistent') ||
        lower === 'none' ||
        lower === '0'
      ) {
        return { status: 'correct', feedback: 'Correct! 0 = 5 means No solution (inconsistent).' };
      }
      return { status: 'incorrect', feedback: 'Hint: look at what Row 3 literally says as an equation.' };
    }
    case 'w11a': {
      const has3 = /\b3\b/.test(lower);
      const hasMax = lower.includes('max');
      if (has3 && hasMax) {
        return { status: 'correct', feedback: 'Correct! Local maximum at x = 3.' };
      }
      if (has3 || hasMax) {
        return {
          status: 'close',
          feedback: 'You got part of it! Make sure you have both x = 3 and local maximum.',
        };
      }
      return { status: 'incorrect', feedback: 'Not quite — check f\'(x) = 0 and f\'\'(3) below.' };
    }
    case 'q01': {
      const compactLog = lower.replace(/[\s_{}()]/g, '');
      if (compactLog === '6=log264') {
        return { status: 'correct', feedback: 'Exact match! 6 = log₂(64) (boxes: 6, 2, 64).' };
      }
      break;
    }
    case 'q08b': {
      const hex = trimmed.replace(/_?16$/i, '').replace(/\s+/g, '').toUpperCase();
      if (hex === 'DBF5') {
        return { status: 'correct', feedback: 'Correct! DBF5₁₆.' };
      }
      return { status: 'incorrect', feedback: 'Not quite — check each 4-bit chunk from right to left.' };
    }
    case 'q21b': {
      const n = parseFractionOrNumber(trimmed);
      if (n !== null && (Math.abs(n - 20) < 1e-4 || Math.abs(n - 20 / 9) < 1e-3)) {
        return { status: 'correct', feedback: 'Spot on! Numerator is 20 (giving 20/9).' };
      }
      return { status: 'incorrect', feedback: 'Not quite — check the Quotient Rule numerator below.' };
    }
    case 'q19': {
      const tokens = tokenizeList(lower).map((t) => {
        if (t.startsWith('d')) return 'd';
        if (t.startsWith('i')) return 'i';
        return t;
      });
      const expected = ['d', 'd', 'i', 'd', 'i', 'd'];
      if (
        tokens.length === 6 &&
        tokens.every((t, i) => t === expected[i])
      ) {
        return { status: 'correct', feedback: 'All 6 right! (Dep, Dep, Indep, Dep, Indep, Dep)' };
      }
      return {
        status: 'incorrect',
        feedback: 'Check all 6 sets below (you can type e.g. "d d i d i d").',
      };
    }
    case 'q20': {
      const mapForm = (t: string): string => {
        if (t === 'n' || t.startsWith('nei')) return 'n';
        if (t === 'r' || t === 'rref' || t.startsWith('red')) return 'rref';
        if (t === 'e' || t === 'ef' || t.startsWith('ech')) return 'ef';
        return t;
      };
      // Also support full phrase tokenization like "reduced echelon"
      const normalized = lower
        .replace(/reduced\s+echelon(\s+form)?/g, 'rref')
        .replace(/echelon(\s+form)?/g, 'ef');
      const tokens = tokenizeList(normalized).map(mapForm);
      const expected = ['ef', 'n', 'rref', 'n', 'ef', 'rref'];
      if (tokens.length === 6 && tokens.every((t, i) => t === expected[i])) {
        return { status: 'correct', feedback: 'All 6 matrices right! (EF, Neither, RREF, Neither, EF, RREF)' };
      }
      return {
        status: 'incorrect',
        feedback: 'Check the staircase rules below (you can type e.g. "ef, n, rref, n, ef, rref").',
      };
    }
  }

  // Ordered multi-number problems
  const multiNumberMap: Record<string, { vals: number[]; tol?: number }> = {
    w08a: { vals: [11, -4, 14] },
    q01: { vals: [6, 2, 64] },
    q04: { vals: [1, 3, 4] },
    q05: { vals: [0, 1, 1, 0] },
    q06: { vals: [0, 8, 6] },
    q28: { vals: [0, 6, 2] },
    q29: { vals: [1, 2, 0, 3, 1, 1] },
    q26: { vals: [4, 2, 7, 5] },
    q27: { vals: [3, 8, 4, 6, 2, 5] },
    q31: { vals: [140, 180, 240, 1] },
    q32: { vals: [10, 15, 20] },
    q33: { vals: [8, 11, 4, 13] },
    q23b: { vals: [14, 0] },
    q24: { vals: [4, 4, 1.6, 0.6], tol: 0.05 },
    q30: { vals: [6, 5.5, 6.8], tol: 0.05 },
  };

  if (problemId in multiNumberMap) {
    // Special convenience for q05: allow contiguous "0110"
    if (problemId === 'q05' && compactNoComma === '0110') {
      return { status: 'correct', feedback: 'Exact match! Boxes: 0, 1, 1, 0.' };
    }
    const spec = multiNumberMap[problemId];
    const tokens = tokenizeList(trimmed);
    const nums = toNumericList(tokens);
    if (nums && numbersMatch(nums, spec.vals, spec.tol ?? 1e-4)) {
      return { status: 'correct', feedback: 'Exact match! Every value is right.' };
    }
    if (nums && problemId === 'q24') {
      if (numbersMatch(nums, [4, 4], 0.05)) {
        return { status: 'close', feedback: 'Part (a) gradient (4, 4) is right! Check part (b) below.' };
      }
      if (numbersMatch(nums, [1.6, 0.6], 0.05)) {
        return { status: 'close', feedback: 'Part (b) updated weights (1.6, 0.6) are right! Check part (a) too.' };
      }
    }
    if (nums && problemId === 'q27') {
      if (numbersMatch(nums, [3])) {
        return { status: 'close', feedback: 'Part (a) k = 3 is right! Now check part (b) below.' };
      }
      if (numbersMatch(nums, [8, 4, 6, 2, 5])) {
        return { status: 'close', feedback: 'Part (b) inverse entries are right! (And part a is k = 3).' };
      }
    }
    return { status: 'incorrect', feedback: 'Not quite — compare each box with the steps below.' };
  }

  return null;
}
