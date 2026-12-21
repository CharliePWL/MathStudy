export type SlotStatus = 'correct' | 'close' | 'incorrect';

export interface AnswerCheckResult {
  status: 'correct' | 'close' | 'incorrect';
  feedback: string;
  slotResults?: SlotStatus[];
  slotHints?: (string | undefined)[];
}

function normalizeWhitespace(s: string): string {
  return s
    .replace(/\$/g, '')
    .replace(/^[a-zA-Z_]+\s*=\s*/, '') // strip leading "x ="
    .trim();
}

function parseFractionOrNumber(token: string): number | null {
  const cleaned = token
    .replace(/%$/, '')
    .replace(/ms$/i, '')
    .replace(/,/g, '.')
    .trim();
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

function parseStrictNumeric(raw: string): number | null {
  const stripped = raw
    .replace(/\$/g, '')
    .replace(/^[a-zA-Z_]+\s*=\s*/, '')
    .replace(/%$/, '')
    .replace(/ms$/i, '')
    .trim();
  if (!stripped) return null;
  // Support European comma decimals like "0,88" or "5,5" when no thousands separator ambiguity
  if (/^[+-]?\d+,\d+$/.test(stripped)) {
    return Number(stripped.replace(',', '.'));
  }
  return parseFractionOrNumber(stripped.replace(/,/g, ''));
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

function checkTrueFalseList(
  rawInput: string,
  expected: ('t' | 'f')[],
  successFeedback: string,
  hintFeedback: string
): AnswerCheckResult {
  const cleaned = rawInput
    .replace(/\$/g, '')
    .replace(/\b(?:[a-f]|[1-6])\s*[:.)=]\s*/gi, ' ')
    .trim()
    .toLowerCase();

  const compact = cleaned.replace(/[\s,;()[\]{}]/g, '');
  let tokens: string[];
  if (compact.length === expected.length && /^[tf01yn]+$/.test(compact)) {
    tokens = compact.split('');
  } else {
    tokens = tokenizeList(cleaned);
  }

  const mapped = tokens.map((t) => {
    if (t === 't' || t === 'true' || t === 'y' || t === 'yes' || t === '1') return 't';
    if (t === 'f' || t === 'false' || t === 'n' || t === 'no' || t === '0') return 'f';
    return t;
  });

  if (mapped.length === expected.length && mapped.every((v, i) => v === expected[i])) {
    return { status: 'correct', feedback: successFeedback };
  }
  return { status: 'incorrect', feedback: hintFeedback };
}

interface WiseFlowSpec {
  boxInt: number;
  decimal: number;
  tol: number;
  prefix: string;
  displayDec: string;
}

const WISEFLOW_SPECS: Record<string, WiseFlowSpec> = {
  q16: { boxInt: 79, decimal: 0.79, tol: 0.006, prefix: '0.', displayDec: '0.79' },
  q14b: { boxInt: 26, decimal: 9 / 35, tol: 0.006, prefix: '0.', displayDec: '0.26' },
  q15: { boxInt: 81, decimal: 0.81, tol: 0.005, prefix: '0.', displayDec: '0.81' },
  q18: { boxInt: 36, decimal: 5 / 137, tol: 0.001, prefix: '0,0', displayDec: '0.036' },
  'p36-q01': { boxInt: 26, decimal: 9 / 35, tol: 0.006, prefix: '0,', displayDec: '0.26' },
  'p36-q05': { boxInt: 5, decimal: 7 / 139, tol: 0.002, prefix: '0,0', displayDec: '0.05' },
  'p36-q06': { boxInt: 15, decimal: 0.15, tol: 0.001, prefix: '0,', displayDec: '0.15' },
  'p36-q07': { boxInt: 83, decimal: 5 / 6, tol: 0.005, prefix: '0,', displayDec: '0.83' },
  'p36-q11': { boxInt: 75, decimal: 0.75, tol: 0.001, prefix: '0,', displayDec: '0.75' },
  'p36-q14': { boxInt: 50, decimal: 0.5, tol: 0.001, prefix: '0,', displayDec: '0.50' },
  'p36-q15': { boxInt: 19, decimal: 6 / 31, tol: 0.005, prefix: '0,', displayDec: '0.19' },
  'p36-q17': { boxInt: 77, decimal: 0.7681915, tol: 0.005, prefix: '0,', displayDec: '0.77' },
  'p36-q18': { boxInt: 74, decimal: 0.74, tol: 0.001, prefix: '0,', displayDec: '0.74' },
  'p64-q11a': { boxInt: 88, decimal: 7 / 8, tol: 0.006, prefix: '0.', displayDec: '0.88' },
};

const SINGLE_NUMBER_MAP: Record<string, { val: number; tol?: number }> = {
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
  'p36-q09': { val: 180180 },
  'p36-q10': { val: 66 },
  'p36-q12': { val: 4 },
  'p36-q13': { val: 16 },
  'p36-q16': { val: 8 },
  'p36-q19': { val: 3 },
  'p36-q20': { val: 2 },
  'p36-q24': { val: 7 },
  'p36-q25': { val: 9 },
  'p64-q01': { val: 13 },
  'p64-q03': { val: 4 },
  'p64-q05': { val: 2 },
  'p64-q10': { val: 98 },
  'p64-q16': { val: 60 },
  'p64-q17': { val: 8 },
  'p64-q18': { val: 9 },
  'p64-q19': { val: 5 },
  'p64-q24': { val: 3 },
  'p64-q27b': { val: 4 },
};

const MULTI_NUMBER_MAP: Record<string, { vals: number[]; tol?: number }> = {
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
  'p36-q02': { vals: [2, 7, 49] },
  'p64-q08b': { vals: [2, 1, 8, 0] },
  'p64-q26': { vals: [2, 12] },
};

export function checkUserAnswer(problemId: string, rawInput: string): AnswerCheckResult | null {
  const rawCleaned = rawInput.replace(/\$/g, '').trim();
  const trimmed = normalizeWhitespace(rawInput);
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  const compactNoComma = trimmed.replace(/[,\s]/g, '');

  if (problemId in SINGLE_NUMBER_MAP) {
    const spec = SINGLE_NUMBER_MAP[problemId];
    if (problemId === 'q14a' && (compactNoComma === '100000' || lower === '10^5')) {
      return { status: 'correct', feedback: 'Exact match! 100,000 passwords.' };
    }
    if (problemId === 'p36-q13' && (compactNoComma === '16' || lower === '2^4')) {
      return { status: 'correct', feedback: 'Exact match! 2^4 = 16 binary strings.' };
    }
    const parsed = parseFractionOrNumber(trimmed.replace(/,/g, ''));
    if (parsed !== null && Math.abs(parsed - spec.val) <= (spec.tol ?? 1e-4)) {
      return { status: 'correct', feedback: 'Spot on! Your answer matches.' };
    }
    return { status: 'incorrect', feedback: 'Not quite — check a hint or step below to see why.' };
  }

  // Original Paper 39 WiseFlow "integer after 0." / "0,0" problems
  const paper39WiseFlowIds = new Set(['q16', 'q14b', 'q15', 'q18']);
  if (problemId in WISEFLOW_SPECS) {
    const spec = WISEFLOW_SPECS[problemId];
    const normalizedNum = parseFractionOrNumber(trimmed.replace(',', '.'));
    if (normalizedNum !== null) {
      if (Math.abs(normalizedNum - spec.boxInt) < 1e-4) {
        return {
          status: 'correct',
          feedback: `Exact match for the WiseFlow box (${spec.boxInt})!`,
        };
      }
      if (Math.abs(normalizedNum - spec.decimal) <= spec.tol) {
        if (paper39WiseFlowIds.has(problemId)) {
          return {
            status: 'close',
            feedback: `Right math! Just remember in WiseFlow "${spec.prefix}[ ]" is pre-printed, so type ${spec.boxInt}.`,
          };
        }
        return {
          status: 'correct',
          feedback: `Correct (${spec.displayDec})! In WiseFlow "${spec.prefix}[ ]", enter ${spec.boxInt}.`,
        };
      }
      if (problemId === 'p36-q14' && Math.abs(normalizedNum - 5) < 1e-4) {
        return {
          status: 'close',
          feedback: 'Careful: in WiseFlow "0,[ ]" with 2-decimal precision, 0.50 is 50 (not 5).',
        };
      }
    }
    return { status: 'incorrect', feedback: 'Not quite — check a hint or step below.' };
  }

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
        return { status: 'correct', feedback: 'Exact match! 6 = log₂(64).' };
      }
      break;
    }
    case 'p36-q02': {
      const compactLog = rawCleaned.toLowerCase().replace(/[\s_{}()]/g, '');
      if (compactLog === '2=log749') {
        return { status: 'correct', feedback: 'Exact match! 2 = log₇(49).' };
      }
      break;
    }
    case 'p36-q04': {
      const nums = toNumericList(tokenizeList(trimmed));
      if (nums) {
        if (numbersMatch(nums, [10, 3, 4])) {
          return { status: 'correct', feedback: 'Exact match! Excluded values: 10/3 and 4.' };
        }
        if (
          numbersMatch(nums, [10 / 3, 4], 1e-3) ||
          numbersMatch(nums, [4, 10 / 3], 1e-3)
        ) {
          return {
            status: 'correct',
            feedback: 'Correct excluded values (10/3 and 4)!',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — check both denominators below.' };
    }
    case 'p36-q08': {
      const tokens = tokenizeList(trimmed.replace(/(^|[^\d.])0,(\d+)/g, '$10.$2'));
      const nums = toNumericList(tokens);
      if (nums) {
        if (numbersMatch(nums, [6, 44])) {
          return { status: 'correct', feedback: 'Exact match for the WiseFlow boxes (6 and 44)!' };
        }
        const matchInter = Math.abs(nums[0] - 6) < 1e-4 || Math.abs(nums[0] - 1 / 18) <= 0.005;
        const matchUnion =
          nums.length >= 2 &&
          (Math.abs(nums[1] - 44) < 1e-4 || Math.abs(nums[1] - 4 / 9) <= 0.005);
        if (nums.length === 2 && matchInter && matchUnion) {
          return {
            status: 'correct',
            feedback: 'Correct! 0.06 and 0.44 (WiseFlow boxes: 6 in 0,0[ ] and 44 in 0,[ ]).',
          };
        }
        if (nums.length === 1 && (matchInter || Math.abs(nums[0] - 44) < 1e-4 || Math.abs(nums[0] - 4 / 9) <= 0.005)) {
          return {
            status: 'close',
            feedback: 'One part is right! Include both P(A ∩ B) and P(A ∪ B).',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — check the 36-outcome count below.' };
    }
    case 'p36-q21':
    case 'p64-q07': {
      const bin = trimmed.replace(/^(0b)/i, '').replace(/(_?2|₂)$/i, '').replace(/\s+/g, '');
      if (bin === '1000100') {
        return { status: 'correct', feedback: 'Exact match! 1000100₂ (= 68).' };
      }
      if (bin === '68') {
        return {
          status: 'close',
          feedback: '68 is the decimal value — convert it to binary!',
        };
      }
      return { status: 'incorrect', feedback: 'Not quite — try powers of 2 (64 + 4).' };
    }
    case 'p36-q23': {
      const hex = trimmed.replace(/^(0x)/i, '').replace(/(_?16|₁₆)$/i, '').replace(/\s+/g, '').toUpperCase();
      if (hex === '161') {
        return { status: 'correct', feedback: 'Exact match! 161₁₆.' };
      }
      if (hex === '353') {
        return {
          status: 'close',
          feedback: '353 is the decimal sum — convert it to hexadecimal!',
        };
      }
      return { status: 'incorrect', feedback: 'Not quite — remember A + 7 = 17 = 16 + 1 (carry 1).' };
    }
    case 'q08b': {
      const hex = trimmed.replace(/^(0x)/i, '').replace(/(_?16|₁₆)$/i, '').replace(/\s+/g, '').toUpperCase();
      if (hex === 'DBF5') {
        return { status: 'correct', feedback: 'Correct! DBF5₁₆.' };
      }
      return { status: 'incorrect', feedback: 'Not quite — check each 4-bit chunk from right to left.' };
    }
    case 'p64-q08a': {
      const hex = trimmed.replace(/^(0x)/i, '').replace(/(_?16|₁₆)$/i, '').replace(/\s+/g, '').toUpperCase();
      if (hex === '55D4') {
        return { status: 'correct', feedback: 'Exact match! 55D4₁₆.' };
      }
      return {
        status: 'incorrect',
        feedback: 'Not quite — pad a leading 0 on the left to group by 4 bits.',
      };
    }
    case 'p36-q26': {
      const stripped = rawCleaned
        .replace(/\b[a-h]\s*[:.)=]\s*/gi, ' ')
        .toLowerCase()
        .replace(/not\s+in\s+rref|not-rref/g, 'notrref');

      const mapToken = (t: string) => {
        if (t === 'rref' || t === 'r' || t === 'y' || t === 'yes' || t === 't' || t === 'true' || t === '1') {
          return 'rref';
        }
        if (t === 'notrref' || t === 'not' || t === 'nr' || t === 'n' || t === 'no' || t === 'f' || t === 'false' || t === '0') {
          return 'not';
        }
        return t;
      };

      const rawTokens = tokenizeList(stripped).map(mapToken);
      let mapped: string[];
      const compact = stripped.replace(/[\s,;()[\]{}]/g, '');
      if (rawTokens.length === 8 && rawTokens.every((t) => t === 'rref' || t === 'not')) {
        mapped = rawTokens;
      } else if (compact.length === 8 && /^[rnytf01]+$/.test(compact)) {
        mapped = compact.split('').map(mapToken);
      } else {
        mapped = tokenizeList(stripped.replace(/\bnot\s+rref\b/g, 'notrref')).map(mapToken);
      }

      const expected = ['rref', 'rref', 'not', 'not', 'rref', 'rref', 'rref', 'not'];
      if (mapped.length === 8 && mapped.every((v, i) => v === expected[i])) {
        return {
          status: 'correct',
          feedback: 'All 8 matrices right!',
        };
      }
      return {
        status: 'incorrect',
        feedback: 'Double-check the 5 RREF rules on each matrix.',
      };
    }
    case 'p36-q27':
      return checkTrueFalseList(
        rawInput,
        ['f', 'f', 'f', 't', 'f', 't'],
        'All 6 statements right!',
        'Double-check statements A–F with the hints below.'
      );
    case 'p36-q28': {
      const cleaned = rawCleaned
        .replace(/\(a\)|\(b\)/gi, ' ')
        .replace(/\b(q1|q3|iqr)\s*[:=]\s*/gi, ' ')
        .toLowerCase();
      const hasExtreme = /\bextreme\b/.test(cleaned);
      const hasWrongClass = /\bmild\b|\bnot\b/.test(cleaned);
      const nums = toNumericList(tokenizeList(cleaned.replace(/\b(extreme|mild|not|an|outlier)\b/g, ' ')));
      if (nums && numbersMatch(nums, [180, 350, 170])) {
        if (hasWrongClass) {
          return {
            status: 'close',
            feedback: 'Q1, Q3, and IQR are right — check the 3×IQR extreme outlier fence for 1200!',
          };
        }
        return {
          status: 'correct',
          feedback: hasExtreme
            ? 'Exact match! Q1 = 180, Q3 = 350, IQR = 170, Extreme outlier.'
            : 'All 3 values (180, 350, 170) are right — and 1200 is an Extreme outlier!',
        };
      }
      if (hasExtreme) {
        return {
          status: 'close',
          feedback: 'Extreme outlier is right! Check Q1, Q3, and IQR too.',
        };
      }
      return {
        status: 'incorrect',
        feedback: 'Not quite — remember to exclude the overall median when n is odd.',
      };
    }
    case 'p36-q29': {
      const cleaned = rawCleaned
        .replace(/\(a\)|\(b\)/gi, ' ')
        .replace(/\bsize\s*[:=]?\s*/gi, ' ')
        .replace(/\bc_?21\s*=\s*/gi, ' ')
        .replace(/(\d+)\s*[x×*]\s*(\d+)/gi, '$1 $2');
      const nums = toNumericList(tokenizeList(cleaned));
      if (nums) {
        if (numbersMatch(nums, [3, 2, 6])) {
          return { status: 'correct', feedback: 'Exact match! Size 3×2 and c₂₁ = 6.' };
        }
        if (numbersMatch(nums, [6])) {
          return {
            status: 'close',
            feedback: 'Part (b) c₂₁ is right! Include the matrix size in (a) too.',
          };
        }
        if (numbersMatch(nums, [3, 2])) {
          return {
            status: 'close',
            feedback: 'Part (a) size 3×2 is right! Now compute part (b) c₂₁.',
          };
        }
      }
      return {
        status: 'incorrect',
        feedback: 'Not quite — check inner/outer dimensions and Row 2 × Col 1.',
      };
    }
    case 'p64-q02': {
      const nums = toNumericList(tokenizeList(trimmed));
      if (nums) {
        if (numbersMatch(nums, [2, 2])) {
          return { status: 'correct', feedback: 'Exact match! ℝ \\ {−2, 2}.' };
        }
        if (numbersMatch(nums, [-2, 2]) || numbersMatch(nums, [2, -2])) {
          return {
            status: 'correct',
            feedback: 'Correct (-2 and 2)! Note {-□, □} already prints the minus sign, so enter 2, 2.',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — set x² − 4 = 0.' };
    }
    case 'p64-q04': {
      const nums = toNumericList(tokenizeList(trimmed));
      if (nums) {
        if (numbersMatch(nums, [3, 6])) {
          return { status: 'correct', feedback: 'Exact match! Excluded values: 3, 6.' };
        }
        if (numbersMatch(nums, [6, 3])) {
          return {
            status: 'close',
            feedback: 'Right numbers — just put them in ascending order (smaller first)!',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — factor x² − 9x + 18 = 0.' };
    }
    case 'p64-q06': {
      const n = parseFractionOrNumber(trimmed.replace(',', '.'));
      if (n !== null) {
        if (Math.abs(n - 8) < 1e-4) {
          return { status: 'correct', feedback: 'Exact match! (h ∘ g)(0) = 1/8.' };
        }
        if (Math.abs(n - 1 / 8) <= 1e-3) {
          return {
            status: 'correct',
            feedback: 'Correct (1/8)! In WiseFlow "1/□", enter 8.',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — compute g(0) first, then plug into h.' };
    }
    case 'p64-q11b': {
      const cleanExp = trimmed.replace(/\s+/g, '').replace(/^10\^/, '');
      const n = parseFractionOrNumber(cleanExp);
      if (n !== null) {
        if (Math.abs(n - 3) < 1e-4) {
          return { status: 'correct', feedback: 'Exact match! 10⁻³ (exponent box: 3).' };
        }
        if (Math.abs(n - -3) < 1e-4 || Math.abs(n - 0.001) < 1e-6) {
          return {
            status: 'correct',
            feedback: 'Correct (10⁻³)! Since the minus sign is pre-printed in 10^-□, enter 3.',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — compute 10⁸ / 10¹¹.' };
    }
    case 'p64-q13': {
      const cleaned = rawCleaned
        .replace(/\([a-e]\)/gi, ' ')
        .replace(/\boption\s+/gi, '')
        .trim();
      const optMatch = cleaned.match(/\b([abcd])\b/i);
      const opt = optMatch ? optMatch[1].toUpperCase() : null;
      const numericPart = cleaned
        .replace(/\b[abcd]\b/gi, ' ')
        .replace(/(^|[^\d.])0,(\d+)/g, '$10.$2');
      const nums = toNumericList(tokenizeList(numericPart));

      const expectedTable = [57, 87, 103, 50, 42, 49, 42, 22, 26];
      const matchProb = (actual: number, exact: number, roundedBox: number) =>
        Math.abs(actual - exact) <= 0.006 || Math.abs(actual - roundedBox) < 1e-4;
      const checkProbs = (p: number[]) =>
        p.length === 3 &&
        matchProb(p[0], 22 / 478, 5) &&
        matchProb(p[1], 22 / 90, 24) &&
        matchProb(p[2], 22 / 151, 15);

      if (opt && opt !== 'A') {
        return {
          status: 'incorrect',
          feedback: `Option ${opt} isn't right for (e) — compare P(Grades | Rural) vs P(Grades).`,
        };
      }
      if (nums) {
        if (nums.length === 12 && numbersMatch(nums.slice(0, 9), expectedTable) && checkProbs(nums.slice(9))) {
          return opt === 'A'
            ? { status: 'correct', feedback: 'Every single part (a)–(e) is spot on!' }
            : { status: 'close', feedback: 'Table and probabilities (a)–(d) are right! Select Option A for (e).' };
        }
        if (nums.length === 3 && checkProbs(nums)) {
          return opt === 'A'
            ? { status: 'correct', feedback: 'Parts (b)–(e) match!' }
            : { status: 'close', feedback: 'Probabilities (b)–(d) are right! Select Option A for (e).' };
        }
        if (nums.length === 9 && numbersMatch(nums, expectedTable)) {
          return {
            status: 'close',
            feedback: 'All 9 table counts are right! Now finish parts (b)–(e).',
          };
        }
      }
      if (opt === 'A' && (!nums || nums.length === 0)) {
        return {
          status: 'close',
          feedback: 'Part (e) is right! Check parts (a)–(d) too.',
        };
      }
      return {
        status: 'incorrect',
        feedback: 'Not quite — double-check the row and column totals.',
      };
    }
    case 'p64-q14': {
      const nums = toNumericList(tokenizeList(trimmed.replace(/(^|[^\d.])0,(\d+)/g, '$10.$2')));
      if (nums) {
        if (
          nums.length === 2 &&
          Math.abs(nums[0] - 0.32) <= 0.002 &&
          Math.abs(nums[1] - 27 / 32) <= 0.001
        ) {
          return { status: 'correct', feedback: 'Exact match! P(B) = 0.32 and P(A | B) = 0.8438.' };
        }
        if (
          nums.length === 1 &&
          (Math.abs(nums[0] - 0.32) <= 0.002 || Math.abs(nums[0] - 27 / 32) <= 0.001)
        ) {
          return {
            status: 'close',
            feedback: 'One part is right! Include both P(B) and P(A | B).',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — check Total Probability and Bayes below.' };
    }
    case 'p64-q15': {
      const tokens = tokenizeList(trimmed.replace(/(^|[^\d.])0,(\d+)/g, '$10.$2'));
      const nums = toNumericList(tokens);
      if (nums) {
        if (numbersMatch(nums, [8, 58])) {
          return { status: 'correct', feedback: 'Exact match for the WiseFlow boxes (8 and 58)!' };
        }
        const matchInter = Math.abs(nums[0] - 8) < 1e-4 || Math.abs(nums[0] - 1 / 12) <= 0.005;
        const matchUnion =
          nums.length >= 2 &&
          (Math.abs(nums[1] - 58) < 1e-4 || Math.abs(nums[1] - 7 / 12) <= 0.005);
        if (nums.length === 2 && matchInter && matchUnion) {
          return {
            status: 'correct',
            feedback: 'Correct! 0.08 and 0.58 (WiseFlow boxes: 8 in 0,0[ ] and 58 in 0,[ ]).',
          };
        }
        if (nums.length === 1 && (matchInter || Math.abs(nums[0] - 58) < 1e-4 || Math.abs(nums[0] - 7 / 12) <= 0.005)) {
          return {
            status: 'close',
            feedback: 'One part is right! Include both P(A ∩ B) and P(A ∪ B).',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — check the 36-outcome count below.' };
    }
    case 'p64-q20': {
      const n = parseFractionOrNumber(trimmed);
      if (n !== null && Math.abs(n - 85) < 1e-4) {
        return { status: 'correct', feedback: 'Exact match! 01010101₂ = 85.' };
      }
      if (compactNoComma === '01010101') {
        return {
          status: 'close',
          feedback: 'That is the binary column — convert it to decimal!',
        };
      }
      return {
        status: 'incorrect',
        feedback: 'Not quite — remember ∩ binds tighter than ∪.',
      };
    }
    case 'p64-q21':
      return checkTrueFalseList(
        rawInput,
        ['t', 'f', 't', 'f', 't', 't'],
        'All 6 IMT implications right!',
        'Double-check all 6 Invertible Matrix Theorem implications.'
      );
    case 'p64-q22': {
      const cleaned = rawCleaned
        .replace(/\bm?[1-6]\s*[:.)=]\s*/gi, ' ')
        .toLowerCase()
        .replace(/infinitely\s+many(\s+solutions?)?|infinite(\s+solutions?)?/g, 'infinite')
        .replace(/unique(\s+solutions?)?/g, 'unique')
        .replace(/inconsistent|no\s+solutions?|none/g, 'inconsistent');
      const tokens = tokenizeList(cleaned).map((t) => {
        if (t === 'u' || t === 'unique' || t === '1') return 'u';
        if (t === 'inc' || t === 'inconsistent' || t === 'no' || t === 'n' || t === '0') return 'inc';
        if (t === 'inf' || t === 'infinite' || t === 'many' || t === 'm') return 'inf';
        return t;
      });
      const expected = ['u', 'inc', 'inf', 'inf', 'u', 'inc'];
      if (tokens.length === 6 && tokens.every((v, i) => v === expected[i])) {
        return {
          status: 'correct',
          feedback: 'All 6 systems classified right!',
        };
      }
      return {
        status: 'incorrect',
        feedback: 'Look at the bottom row and pivot positions in M1–M6.',
      };
    }
    case 'p64-q23': {
      const n = parseFractionOrNumber(trimmed);
      if (n !== null) {
        if (Math.abs(n - 1) < 1e-4) {
          return { status: 'correct', feedback: 'Exact match for −□ (1)!' };
        }
        if (Math.abs(n - -1) < 1e-4) {
          return {
            status: 'correct',
            feedback: 'Correct (-1)! Since the minus sign is pre-printed in -□, enter 1.',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — rewrite 4/x as 4x⁻¹ and differentiate.' };
    }
    case 'p64-q25': {
      const n = parseFractionOrNumber(trimmed.replace(',', '.'));
      if (n !== null) {
        if (Math.abs(n - 2) < 1e-4) {
          return { status: 'correct', feedback: 'Exact match! f\'(4) = 2/5.' };
        }
        if (Math.abs(n - 2 / 5) <= 1e-3) {
          return {
            status: 'correct',
            feedback: 'Correct (2/5)! Since denominator 5 is pre-printed, enter 2.',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — use Chain Rule on √(4x + 9).' };
    }
    case 'p64-q27a': {
      const n = parseFractionOrNumber(trimmed);
      if (n !== null && Math.abs(n - 2) < 1e-4) {
        return { status: 'correct', feedback: 'Exact match! Range is [2, ∞).' };
      }
      if (/^\[?\s*2\s*,\s*(inf|infinity|∞)\s*\)?$/i.test(trimmed)) {
        return { status: 'correct', feedback: 'Exact match! Range is [2, ∞).' };
      }
      return { status: 'incorrect', feedback: 'Not quite — maximize √(81 − x² − 9y²) first.' };
    }
    case 'p64-q29': {
      const cleanedK = trimmed.replace(/^k\s*(!=|≠|=)\s*/i, '');
      const n = parseFractionOrNumber(cleanedK);
      if (n !== null && Math.abs(n - 5) < 1e-4) {
        return { status: 'correct', feedback: 'Exact match! Spans ℝ³ for k ≠ 5.' };
      }
      return { status: 'incorrect', feedback: 'Not quite — row reduce or set det = 0.' };
    }
    case 'p64-q30': {
      const nums = toNumericList(tokenizeList(trimmed));
      if (nums) {
        if (numbersMatch(nums, [5, 7])) {
          return { status: 'correct', feedback: 'Exact match! a = 5/7.' };
        }
        if (nums.length === 1 && Math.abs(nums[0] - 5 / 7) <= 0.002) {
          return {
            status: 'correct',
            feedback: 'Exact match! a = 5/7.',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — set det(B) = 0 and solve for a.' };
    }
    case 'p64-q31': {
      const cleanOpt = lower.replace(/^option\s+/, '').replace(/[.!)]+$/, '').trim();
      if (cleanOpt === 'c' || lower.includes('53.3') || lower.includes('multimodal') || lower.includes('103')) {
        return {
          status: 'correct',
          feedback: 'Correct! Option C (53.3% within 1 SD vs 68.3%, plus gap at 103–104).',
        };
      }
      return {
        status: 'incorrect',
        feedback: 'Not quite — check both the 68% Empirical Rule and the 103–104 gap.',
      };
    }
    case 'p64-q32': {
      const n = parseFractionOrNumber(trimmed.replace(',', '.'));
      if (n !== null) {
        if (Math.abs(n - 78.5584) <= 0.001) {
          return { status: 'correct', feedback: 'Exact match! CV = 78.5584%.' };
        }
        if (Math.abs(n - 78.56) <= 0.06) {
          return {
            status: 'close',
            feedback: 'Right math! Round to 4 decimal places.',
          };
        }
        if (Math.abs(n - 0.785584) <= 0.001) {
          return {
            status: 'close',
            feedback: 'Remember × 100% to express CV as a percentage.',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — check s with ddof=1 (divide by 14).' };
    }
    case 'p64-q33': {
      const cleaned = rawCleaned.replace(/\b(mean|median|xbar)\s*[:=]\s*/gi, ' ');
      const nums = toNumericList(tokenizeList(cleaned));
      if (nums) {
        if (numbersMatch(nums, [155.35, 71], 0.02)) {
          return { status: 'correct', feedback: 'Exact match! Mean = 155.35, Median = 71.00.' };
        }
        if (nums.length === 1 && (Math.abs(nums[0] - 155.35) <= 0.02 || Math.abs(nums[0] - 71) <= 0.02)) {
          return {
            status: 'close',
            feedback: 'One value is right! Include both Mean and Median.',
          };
        }
      }
      return { status: 'incorrect', feedback: 'Not quite — compute sum/20 and average the 10th & 11th numbers.' };
    }
    case 'q21b': {
      const n = parseFractionOrNumber(trimmed);
      if (n !== null && (Math.abs(n - 20) < 1e-4 || Math.abs(n - 20 / 9) < 1e-3)) {
        return { status: 'correct', feedback: 'Spot on! f\'(2) = 20/9.' };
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
      if (tokens.length === 6 && tokens.every((t, i) => t === expected[i])) {
        return { status: 'correct', feedback: 'All 6 sets right!' };
      }
      return {
        status: 'incorrect',
        feedback: 'Check all 6 sets with the hints below.',
      };
    }
    case 'q20': {
      const mapForm = (t: string): string => {
        if (t === 'n' || t.startsWith('nei')) return 'n';
        if (t === 'r' || t === 'rref' || t.startsWith('red')) return 'rref';
        if (t === 'e' || t === 'ef' || t.startsWith('ech')) return 'ef';
        return t;
      };
      const normalized = lower
        .replace(/reduced\s+echelon(\s+form)?/g, 'rref')
        .replace(/echelon(\s+form)?/g, 'ef');
      const tokens = tokenizeList(normalized).map(mapForm);
      const expected = ['ef', 'n', 'rref', 'n', 'ef', 'rref'];
      if (tokens.length === 6 && tokens.every((t, i) => t === expected[i])) {
        return { status: 'correct', feedback: 'All 6 matrices right!' };
      }
      return {
        status: 'incorrect',
        feedback: 'Check the staircase and leading-1 rules.',
      };
    }
  }

  if (problemId in MULTI_NUMBER_MAP) {
    if (problemId === 'q05' && compactNoComma === '0110') {
      return { status: 'correct', feedback: 'Exact match! Boxes: 0, 1, 1, 0.' };
    }
    const spec = MULTI_NUMBER_MAP[problemId];
    const tokens = tokenizeList(trimmed);
    const nums = toNumericList(tokens);
    if (nums && numbersMatch(nums, spec.vals, spec.tol ?? 1e-4)) {
      return { status: 'correct', feedback: 'Exact match! Every value is right.' };
    }
    if (nums && problemId === 'q24') {
      if (numbersMatch(nums, [4, 4], 0.05)) {
        return { status: 'close', feedback: 'Part (a) gradient is right! Now compute part (b).' };
      }
      if (numbersMatch(nums, [1.6, 0.6], 0.05)) {
        return { status: 'close', feedback: 'Part (b) updated weights are right! Check part (a) too.' };
      }
    }
    if (nums && problemId === 'q27') {
      if (numbersMatch(nums, [3])) {
        return { status: 'close', feedback: 'Part (a) k = 3 is right! Now check part (b).' };
      }
      if (numbersMatch(nums, [8, 4, 6, 2, 5])) {
        return { status: 'close', feedback: 'Part (b) inverse entries are right! Check part (a) too.' };
      }
    }
    return { status: 'incorrect', feedback: 'Not quite — check a hint or step below.' };
  }

  return null;
}

// ---------- Per-slot validation for InlineAnswerWidget ----------

interface SlotEval {
  status: SlotStatus;
  hint?: string;
}

function evalNum(raw: string, expected: number, tol = 1e-4): SlotEval {
  const n = parseStrictNumeric(raw);
  if (n !== null && Math.abs(n - expected) <= tol) {
    return { status: 'correct' };
  }
  return { status: 'incorrect' };
}

function evalWiseFlowSlot(raw: string, spec: WiseFlowSpec): SlotEval {
  const n = parseStrictNumeric(raw);
  if (n === null) return { status: 'incorrect' };
  if (Math.abs(n - spec.boxInt) < 1e-4) {
    return { status: 'correct' };
  }
  if (Math.abs(n - spec.decimal) <= spec.tol) {
    return {
      status: 'correct',
      hint: `Correct (${spec.displayDec}) — in WiseFlow "${spec.prefix}[ ]", enter ${spec.boxInt}.`,
    };
  }
  if (spec.boxInt === 50 && Math.abs(n - 5) < 1e-4) {
    return {
      status: 'close',
      hint: 'In 2-decimal format after 0., 0.50 is 50 (not 5).',
    };
  }
  return { status: 'incorrect' };
}

function evalPrePrintedMinus(raw: string, expectedPos: number): SlotEval {
  const n = parseStrictNumeric(raw);
  if (n === null) return { status: 'incorrect' };
  if (Math.abs(n - expectedPos) < 1e-4) return { status: 'correct' };
  if (Math.abs(n + expectedPos) < 1e-4) {
    return {
      status: 'close',
      hint: 'The minus sign is already pre-printed before this box — enter the positive number.',
    };
  }
  return { status: 'incorrect' };
}

function evalExactString(raw: string, expected: string, normFn: (s: string) => string): SlotEval {
  const normalized = normFn(raw);
  if (!normalized) return { status: 'incorrect' };
  return normalized === expected ? { status: 'correct' } : { status: 'incorrect' };
}

function evaluateSlotsForProblem(problemId: string, rawSlots: string[]): SlotEval[] | null {
  const val = (i: number) => (rawSlots[i] ?? '').trim();

  // WiseFlow single-slot problems
  if (problemId in WISEFLOW_SPECS && problemId !== 'p36-q08' && problemId !== 'p64-q15') {
    return [evalWiseFlowSlot(val(0), WISEFLOW_SPECS[problemId])];
  }

  // Special single-number / single-slot problems
  switch (problemId) {
    case 'w04b': {
      const n0 = parseStrictNumeric(val(0));
      const n1 = parseStrictNumeric(val(1));
      if (n0 === null || n1 === null || n1 === 0) {
        return [evalNum(val(0), 1), evalNum(val(1), 6)];
      }
      if (Math.abs(n0 - 1) < 1e-4 && Math.abs(n1 - 6) < 1e-4) {
        return [{ status: 'correct' }, { status: 'correct' }];
      }
      if (Math.abs(n0 / n1 - 1 / 6) <= 1e-4) {
        return [
          { status: 'close', hint: 'Simplify the fraction to lowest terms.' },
          { status: 'close', hint: 'Simplify the fraction to lowest terms.' },
        ];
      }
      return [evalNum(val(0), 1), evalNum(val(1), 6)];
    }
    case 'w05a': {
      const n = parseStrictNumeric(val(0));
      if (n !== null && (Math.abs(n - 18 / 67) <= 0.002 || Math.abs(n - 26.87) <= 0.1)) {
        return [{ status: 'correct' }];
      }
      return [{ status: 'incorrect' }];
    }
    case 'w07a': {
      const lower = val(0).toLowerCase();
      return [
        lower === 'none' || lower.includes('no solution') || lower.includes('inconsistent')
          ? { status: 'correct' }
          : { status: 'incorrect' },
      ];
    }
    case 'w11a': {
      const e0 = evalNum(val(0), 3);
      const lower1 = val(1).toLowerCase();
      const e1: SlotEval =
        lower1 === 'max' || lower1.includes('maximum')
          ? { status: 'correct' }
          : { status: 'incorrect' };
      return [e0, e1];
    }
    case 'q14a': {
      const compact = val(0).replace(/[,\s]/g, '').toLowerCase();
      if (compact === '100000' || compact === '10^5') return [{ status: 'correct' }];
      return [evalNum(val(0), 100000)];
    }
    case 'p36-q13': {
      const compact = val(0).replace(/[,\s]/g, '').toLowerCase();
      if (compact === '16' || compact === '2^4') return [{ status: 'correct' }];
      return [evalNum(val(0), 16)];
    }
    case 'q04': {
      const n0 = parseStrictNumeric(val(0));
      const n1 = parseStrictNumeric(val(1));
      const e2 = evalNum(val(2), 4);
      if (n0 === 3 && n1 === 1) {
        return [
          { status: 'close', hint: 'Put the ± values in ascending order (smallest first).' },
          { status: 'close', hint: 'Put the ± values in ascending order (smallest first).' },
          e2,
        ];
      }
      return [evalNum(val(0), 1), evalNum(val(1), 3), e2];
    }
    case 'p64-q02':
      return [evalPrePrintedMinus(val(0), 2), evalNum(val(1), 2)];
    case 'p64-q04': {
      const n0 = parseStrictNumeric(val(0));
      const n1 = parseStrictNumeric(val(1));
      if (n0 === 6 && n1 === 3) {
        return [
          { status: 'close', hint: 'Put excluded values in ascending order (smaller first).' },
          { status: 'close', hint: 'Put excluded values in ascending order (smaller first).' },
        ];
      }
      return [evalNum(val(0), 3), evalNum(val(1), 6)];
    }
    case 'p36-q04':
      return [evalNum(val(0), 10), evalNum(val(1), 3), evalNum(val(2), 4)];
    case 'p36-q08':
      return [
        evalWiseFlowSlot(val(0), { boxInt: 6, decimal: 1 / 18, tol: 0.005, prefix: '0,0', displayDec: '0.06' }),
        evalWiseFlowSlot(val(1), { boxInt: 44, decimal: 4 / 9, tol: 0.005, prefix: '0,', displayDec: '0.44' }),
      ];
    case 'p64-q15':
      return [
        evalWiseFlowSlot(val(0), { boxInt: 8, decimal: 1 / 12, tol: 0.005, prefix: '0,0', displayDec: '0.08' }),
        evalWiseFlowSlot(val(1), { boxInt: 58, decimal: 7 / 12, tol: 0.005, prefix: '0,', displayDec: '0.58' }),
      ];
    case 'q08b':
      return [
        evalExactString(val(0), 'DBF5', (s) =>
          s.replace(/^(0x)/i, '').replace(/(_?16|₁₆)$/i, '').replace(/\s+/g, '').toUpperCase()
        ),
      ];
    case 'p64-q08a':
      return [
        evalExactString(val(0), '55D4', (s) =>
          s.replace(/^(0x)/i, '').replace(/(_?16|₁₆)$/i, '').replace(/\s+/g, '').toUpperCase()
        ),
      ];
    case 'p36-q23': {
      const cleaned = val(0).replace(/^(0x)/i, '').replace(/(_?16|₁₆)$/i, '').replace(/\s+/g, '').toUpperCase();
      if (cleaned === '161') return [{ status: 'correct' }];
      if (cleaned === '353') {
        return [{ status: 'close', hint: '353 is the decimal sum — convert it to hexadecimal!' }];
      }
      return [{ status: 'incorrect' }];
    }
    case 'p36-q21':
    case 'p64-q07': {
      const cleaned = val(0).replace(/^(0b)/i, '').replace(/(_?2|₂)$/i, '').replace(/\s+/g, '');
      if (cleaned === '1000100') return [{ status: 'correct' }];
      if (cleaned === '68') {
        return [{ status: 'close', hint: '68 is the decimal value — convert it to binary!' }];
      }
      return [{ status: 'incorrect' }];
    }
    case 'p64-q20': {
      const n = parseStrictNumeric(val(0));
      if (n !== null && Math.abs(n - 85) < 1e-4) return [{ status: 'correct' }];
      if (val(0).replace(/\s+/g, '') === '01010101') {
        return [{ status: 'close', hint: 'That is the binary column — convert it to decimal!' }];
      }
      return [{ status: 'incorrect' }];
    }
    case 'p64-q06': {
      const n = parseStrictNumeric(val(0));
      if (n !== null && (Math.abs(n - 8) < 1e-4 || Math.abs(n - 1 / 8) <= 1e-3)) {
        return [{ status: 'correct' }];
      }
      return [{ status: 'incorrect' }];
    }
    case 'p64-q11b':
      return [evalPrePrintedMinus(val(0), 3)];
    case 'p64-q23':
      return [evalPrePrintedMinus(val(0), 1)];
    case 'p64-q25': {
      const n = parseStrictNumeric(val(0));
      if (n !== null && (Math.abs(n - 2) < 1e-4 || Math.abs(n - 2 / 5) <= 1e-3)) {
        return [{ status: 'correct' }];
      }
      return [{ status: 'incorrect' }];
    }
    case 'q21b': {
      const n = parseStrictNumeric(val(0));
      if (n !== null && (Math.abs(n - 20) < 1e-4 || Math.abs(n - 20 / 9) <= 1e-3)) {
        return [{ status: 'correct' }];
      }
      return [{ status: 'incorrect' }];
    }
    case 'p64-q27a': {
      if (/^\[?\s*2\s*,\s*(inf|infinity|∞)\s*\)?$/i.test(val(0))) {
        return [{ status: 'correct' }];
      }
      return [evalNum(val(0), 2)];
    }
    case 'p64-q29':
      return [evalNum(val(0).replace(/^k\s*(!=|≠|=)\s*/i, ''), 5)];
    case 'p64-q30':
      return [evalNum(val(0), 5), evalNum(val(1), 7)];
    case 'p64-q31': {
      const opt = val(0).toUpperCase().replace(/^OPTION\s+/, '');
      return [opt === 'C' ? { status: 'correct' } : { status: 'incorrect' }];
    }
    case 'p64-q32': {
      const n = parseStrictNumeric(val(0));
      if (n === null) return [{ status: 'incorrect' }];
      if (Math.abs(n - 78.5584) <= 0.001) return [{ status: 'correct' }];
      if (Math.abs(n - 78.56) <= 0.06) {
        return [{ status: 'close', hint: 'Right math — round to 4 decimal places.' }];
      }
      if (Math.abs(n - 0.785584) <= 0.001) {
        return [{ status: 'close', hint: 'Multiply by 100% to report as a percentage.' }];
      }
      return [{ status: 'incorrect' }];
    }
    case 'p64-q33':
      return [evalNum(val(0), 155.35, 0.02), evalNum(val(1), 71, 0.02)];
    case 'p64-q14':
      return [evalNum(val(0), 0.32, 0.002), evalNum(val(1), 27 / 32, 0.001)];
    case 'p64-q13': {
      const expectedTable = [57, 87, 103, 50, 42, 49, 42, 22, 26];
      const tableEvals = expectedTable.map((exp, idx) => evalNum(val(idx), exp));
      const checkProb = (raw: string, exact: number, boxInt: number): SlotEval => {
        const n = parseStrictNumeric(raw);
        if (n === null) return { status: 'incorrect' };
        if (Math.abs(n - exact) <= 0.006 || Math.abs(n - boxInt) < 1e-4) {
          return { status: 'correct' };
        }
        return { status: 'incorrect' };
      };
      const opt = val(12).toUpperCase().replace(/^OPTION\s+/, '');
      return [
        ...tableEvals,
        checkProb(val(9), 22 / 478, 5),
        checkProb(val(10), 22 / 90, 24),
        checkProb(val(11), 22 / 151, 15),
        opt === 'A' ? { status: 'correct' } : { status: 'incorrect' },
      ];
    }
    case 'q27':
      return [
        evalNum(val(0), 3),
        evalNum(val(1), 8),
        evalNum(val(2), 4),
        evalPrePrintedMinus(val(3), 6),
        evalPrePrintedMinus(val(4), 2),
        evalNum(val(5), 5),
      ];
    case 'q29':
      return [
        evalNum(val(0), 1),
        evalNum(val(1), 2),
        evalNum(val(2), 0),
        evalPrePrintedMinus(val(3), 3),
        evalNum(val(4), 1),
        evalNum(val(5), 1),
      ];
    case 'q30':
      return [
        evalNum(val(0), 6, 0.05),
        evalNum(val(1), 5.5, 0.05),
        evalNum(val(2), 6.8, 0.05),
        val(3) === 'var_ddof1' ? { status: 'correct' } : { status: 'incorrect' },
      ];
    case 'q32':
      return [
        evalNum(val(0), 10),
        evalNum(val(1), 15),
        evalNum(val(2), 20),
        val(3) === 'n_not_n1' ? { status: 'correct' } : { status: 'incorrect' },
      ];
    case 'p36-q28': {
      const cls = val(3).toLowerCase();
      return [
        evalNum(val(0), 180),
        evalNum(val(1), 350),
        evalNum(val(2), 170),
        cls === 'extreme' ? { status: 'correct' } : { status: 'incorrect' },
      ];
    }
    case 'p36-q29':
      return [evalNum(val(0), 3), evalNum(val(1), 2), evalNum(val(2), 6)];
    case 'q19': {
      const exp = ['d', 'd', 'i', 'd', 'i', 'd'];
      return exp.map((e, i) => {
        const t = val(i).toLowerCase();
        const norm = t.startsWith('d') ? 'd' : t.startsWith('i') ? 'i' : t;
        return norm === e ? { status: 'correct' } : { status: 'incorrect' };
      });
    }
    case 'q20': {
      const exp = ['ef', 'n', 'rref', 'n', 'ef', 'rref'];
      return exp.map((e, i) => {
        const t = val(i).toLowerCase();
        const norm = t === 'n' || t.startsWith('nei')
          ? 'n'
          : t === 'r' || t === 'rref' || t.startsWith('red')
          ? 'rref'
          : t === 'e' || t === 'ef' || t.startsWith('ech')
          ? 'ef'
          : t;
        return norm === e ? { status: 'correct' } : { status: 'incorrect' };
      });
    }
    case 'p36-q26': {
      const exp = ['rref', 'rref', 'not', 'not', 'rref', 'rref', 'rref', 'not'];
      return exp.map((e, i) => {
        const t = val(i).toLowerCase();
        const norm = t === 'rref' || t === 'r' ? 'rref' : t === 'not' || t === 'notrref' ? 'not' : t;
        return norm === e ? { status: 'correct' } : { status: 'incorrect' };
      });
    }
    case 'p36-q27': {
      const exp = ['f', 'f', 'f', 't', 'f', 't'];
      return exp.map((e, i) => (val(i).toLowerCase() === e ? { status: 'correct' } : { status: 'incorrect' }));
    }
    case 'p64-q21': {
      const exp = ['t', 'f', 't', 'f', 't', 't'];
      return exp.map((e, i) => (val(i).toLowerCase() === e ? { status: 'correct' } : { status: 'incorrect' }));
    }
    case 'p64-q22': {
      const exp = ['u', 'inc', 'inf', 'inf', 'u', 'inc'];
      return exp.map((e, i) => (val(i).toLowerCase() === e ? { status: 'correct' } : { status: 'incorrect' }));
    }
  }

  if (problemId in SINGLE_NUMBER_MAP) {
    const spec = SINGLE_NUMBER_MAP[problemId];
    return [evalNum(val(0), spec.val, spec.tol ?? 1e-4)];
  }

  if (problemId in MULTI_NUMBER_MAP) {
    const spec = MULTI_NUMBER_MAP[problemId];
    return spec.vals.map((v, i) => evalNum(val(i), v, spec.tol ?? 1e-4));
  }

  return null;
}

export function checkSlotAnswers(
  problemId: string,
  rawSlots: string[],
  slotLabels?: string[]
): AnswerCheckResult | null {
  const hasAny = rawSlots.some((s) => s.trim().length > 0);
  if (!hasAny) return null;

  const evals = evaluateSlotsForProblem(problemId, rawSlots);
  if (!evals) {
    return checkUserAnswer(problemId, rawSlots.join(', '));
  }

  const total = evals.length;
  const filledMask = rawSlots.map((s) => s.trim().length > 0);
  const slotResults: SlotStatus[] = evals.map((e, i) => (filledMask[i] ? e.status : 'incorrect'));
  const slotHints = evals.map((e) => e.hint);

  const correctCount = slotResults.filter((s) => s === 'correct').length;
  const closeCount = slotResults.filter((s) => s === 'close').length;
  const emptyCount = filledMask.filter((f) => !f).length;

  // Single-slot problem
  if (total === 1) {
    if (slotResults[0] === 'correct') {
      return {
        status: 'correct',
        feedback: slotHints[0] ?? 'Nice work! Your answer matches.',
        slotResults,
        slotHints,
      };
    }
    if (slotResults[0] === 'close') {
      return {
        status: 'close',
        feedback: slotHints[0] ?? 'Very close — check the formatting detail.',
        slotResults,
        slotHints,
      };
    }
    return {
      status: 'incorrect',
      feedback: 'Not quite yet — double-check your work or try a hint below.',
      slotResults,
      slotHints,
    };
  }

  // Multi-slot problem
  if (correctCount === total) {
    const firstNote = slotHints.find(Boolean);
    return {
      status: 'correct',
      feedback: firstNote
        ? `Nice work! All ${total} boxes match. (${firstNote})`
        : `Nice work! All ${total} boxes match.`,
      slotResults,
      slotHints,
    };
  }

  const firstHint = slotHints.find((h, i) => Boolean(h) && (slotResults[i] === 'close' || !filledMask[i]));
  const issueIndices = slotResults
    .map((s, i) => (s !== 'correct' ? i : -1))
    .filter((i) => i >= 0);

  const describeSlot = (idx: number) => {
    const lbl = slotLabels?.[idx];
    return lbl ? `Box ${idx + 1} (${lbl})` : `Box ${idx + 1}`;
  };

  if (closeCount > 0 && correctCount + closeCount === total) {
    return {
      status: 'close',
      feedback: firstHint ?? `Almost there! Double-check ${describeSlot(issueIndices[0])}.`,
      slotResults,
      slotHints,
    };
  }

  if (correctCount > 0) {
    const targetIdx = issueIndices[0];
    const targetDesc =
      issueIndices.length === 1
        ? describeSlot(targetIdx)
        : issueIndices.length <= 2
        ? `${describeSlot(issueIndices[0])} and ${describeSlot(issueIndices[1])}`
        : `${emptyCount > 0 ? 'the remaining' : 'the highlighted'} ${issueIndices.length} boxes`;

    const actionVerb = !filledMask[targetIdx] && emptyCount === issueIndices.length
      ? 'fill in'
      : 'double-check';

    return {
      status: closeCount > 0 ? 'close' : 'incorrect',
      feedback: firstHint
        ? `${correctCount} of ${total} boxes look right — ${firstHint}`
        : `${correctCount} of ${total} boxes look right — ${actionVerb} ${targetDesc}!`,
      slotResults,
      slotHints,
    };
  }

  if (closeCount > 0) {
    return {
      status: 'close',
      feedback: firstHint ?? 'Close! Check the highlighted box formatting.',
      slotResults,
      slotHints,
    };
  }

  return {
    status: 'incorrect',
    feedback: 'Not quite yet — check the highlighted boxes or click "Get a hint" below.',
    slotResults,
    slotHints,
  };
}
