import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Binary,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  RotateCcw,
  Table2,
  X,
} from 'lucide-react';

export interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGuide?: () => void;
}

type AngleMode = 'DEG' | 'RAD';
type NumFormat = 'NORM' | 'SCI';
type LcdPanel = 'home' | 'prb' | 'mode' | 'data' | 'stats' | 'table';

interface CalcHistoryEntry {
  expr: string;
  numeric: number;
  decimalStr: string;
  frac: FractionResult | null;
}

interface FractionResult {
  sign: number;
  num: number;
  den: number;
}

interface OneVarStats {
  n: number;
  mean: number;
  sx: number | null;
  sigmaX: number;
  sumX: number;
  sumX2: number;
  minX: number;
  q1: number;
  med: number;
  q3: number;
  maxX: number;
  iqr: number;
}

// ---------- Math Helpers ----------

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) {
    throw new Error('DOMAIN: n! needs integer 0..170');
  }
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function nPr(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
    throw new Error('DOMAIN: nPr needs 0 ≤ r ≤ n');
  }
  let res = 1;
  for (let i = 0; i < r; i++) res *= n - i;
  return res;
}

function nCr(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
    throw new Error('DOMAIN: nCr needs 0 ≤ r ≤ n');
  }
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
  }
  return Math.round(res);
}

function toFraction(value: number, maxDen = 10000): FractionResult | null {
  if (!Number.isFinite(value) || Math.abs(value) > 1e9) return null;
  const sign = value < 0 ? -1 : 1;
  const x = Math.abs(value);
  if (Math.abs(x - Math.round(x)) < 1e-10) return null; // integer already

  let h1 = 1;
  let h2 = 0;
  let k1 = 0;
  let k2 = 1;
  let b = x;
  for (let iter = 0; iter < 32; iter++) {
    const a = Math.floor(b);
    const hNext = a * h1 + h2;
    const kNext = a * k1 + k2;
    if (kNext > maxDen) break;
    h2 = h1;
    h1 = hNext;
    k2 = k1;
    k1 = kNext;
    const frac = b - a;
    if (frac < 1e-12) break;
    b = 1 / frac;
  }
  if (k1 <= 1 || k1 > maxDen) return null;
  if (Math.abs(x - h1 / k1) > 1e-9 * Math.max(1, x)) return null;
  return { sign, num: h1, den: k1 };
}

function formatTiNumber(num: number, format: NumFormat): string {
  if (Object.is(num, -0)) num = 0;
  if (format === 'SCI') {
    return num.toExponential(6).replace('e+', '×10^').replace('e', '×10^');
  }
  if (Number.isInteger(num) && Math.abs(num) < 1e12) return String(num);
  if (Math.abs(num) !== 0 && (Math.abs(num) < 1e-5 || Math.abs(num) >= 1e10)) {
    return num.toExponential(6).replace('e+', '×10^').replace('e', '×10^');
  }
  return Number(num.toPrecision(10)).toString();
}

type Token =
  | { type: 'num'; val: number }
  | { type: 'id'; name: string }
  | { type: 'op'; ch: string };

function preprocessDerivatives(
  raw: string,
  angleMode: AngleMode,
  ans: number
): string {
  let s = raw;
  const regex = /d\/dx\s*\(/i;
  let guard = 0;
  while (guard++ < 10) {
    const match = regex.exec(s);
    if (!match) break;
    const startIdx = match.index;
    const openIdx = startIdx + match[0].length - 1;
    let depth = 0;
    let closeIdx = -1;
    let commaIdx = -1;
    for (let i = openIdx; i < s.length; i++) {
      if (s[i] === '(') depth++;
      else if (s[i] === ')') {
        depth--;
        if (depth === 0) {
          closeIdx = i;
          break;
        }
      } else if (s[i] === ',' && depth === 1 && commaIdx === -1) {
        commaIdx = i;
      }
    }
    if (closeIdx === -1 || commaIdx === -1) {
      throw new Error('SYNTAX: d/dx(expr, x=val)');
    }
    const innerExpr = s.slice(openIdx + 1, commaIdx).trim();
    let valPart = s.slice(commaIdx + 1, closeIdx).trim();
    valPart = valPart.replace(/^x\s*=\s*/i, '').trim();
    if (!innerExpr || !valPart) {
      throw new Error('SYNTAX: d/dx(expr, x=val)');
    }
    const xAt = evaluateTiExpr(valPart, { angleMode, ans });
    const h = 1e-5 * Math.max(1, Math.abs(xAt));
    const fPlus = evaluateTiExpr(innerExpr, { angleMode, ans, xVal: xAt + h });
    const fMinus = evaluateTiExpr(innerExpr, { angleMode, ans, xVal: xAt - h });
    const deriv = (fPlus - fMinus) / (2 * h);
    const cleaned = Math.abs(deriv) < 1e-11 ? 0 : Number(deriv.toPrecision(10));
    s = s.slice(0, startIdx) + `(${cleaned})` + s.slice(closeIdx + 1);
  }
  return s;
}

function tokenizeTi(expr: string): Token[] {
  const tokens: Token[] = [];
  let s = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\(−\)/g, '-')
    .replace(/\(-\)/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√\(/g, 'sqrt(')
    .replace(/∛\(/g, 'cbrt(')
    .replace(/ˣ√/g, ' xroot ')
    .replace(/sin⁻¹/g, 'asin')
    .replace(/cos⁻¹/g, 'acos')
    .replace(/tan⁻¹/g, 'atan')
    .replace(/²/g, '^2')
    .replace(/⁻¹/g, '^(-1)');

  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let dots = 0;
      while (i < s.length && /[0-9.]/.test(s[i])) {
        if (s[i] === '.') dots++;
        numStr += s[i];
        i++;
      }
      if (dots > 1 || numStr === '.') throw new Error('SYNTAX: Invalid number');
      // Scientific E notation like 1.5E-4 (uppercase E; lowercase e is Euler's constant)
      if (i < s.length && s[i] === 'E' && /[+\-0-9]/.test(s[i + 1] ?? '')) {
        let expStr = s[i++];
        if (s[i] === '+' || s[i] === '-') expStr += s[i++];
        let digits = '';
        while (i < s.length && /[0-9]/.test(s[i])) digits += s[i++];
        if (!digits) throw new Error('SYNTAX: Invalid exponent');
        numStr += expStr + digits;
      }
      tokens.push({ type: 'num', val: Number(numStr) });
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let id = '';
      while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) {
        id += s[i];
        i++;
      }
      tokens.push({ type: 'id', name: id.toLowerCase() });
      continue;
    }
    if ('+-*/^!(),%'.includes(ch)) {
      tokens.push({ type: 'op', ch });
      i++;
      continue;
    }
    throw new Error(`SYNTAX: Unexpected "${ch}"`);
  }

  // Insert implicit multiplication tokens where appropriate
  const out: Token[] = [];
  const isValueEnd = (t: Token | undefined) =>
    t &&
    (t.type === 'num' ||
      (t.type === 'op' && (t.ch === ')' || t.ch === '!' || t.ch === '%')) ||
      (t.type === 'id' && ['e', 'pi', 'ans', 'x'].includes(t.name)));
  const isValueStart = (t: Token) =>
    t.type === 'num' ||
    (t.type === 'op' && t.ch === '(') ||
    (t.type === 'id' && t.name !== 'ncr' && t.name !== 'npr' && t.name !== 'xroot' && t.name !== 'mod');

  for (const tok of tokens) {
    const prev = out[out.length - 1];
    if (isValueEnd(prev) && isValueStart(tok)) {
      // Avoid inserting * between a function id and '(' (handled above because only constants are in isValueEnd)
      out.push({ type: 'op', ch: '*' });
    }
    out.push(tok);
  }
  return out;
}

function evaluateTiExpr(
  expr: string,
  opts: { angleMode: AngleMode; ans: number; xVal?: number }
): number {
  const { angleMode, ans, xVal } = opts;
  const preprocessed = preprocessDerivatives(expr, angleMode, ans);
  const rawTokens = tokenizeTi(preprocessed);
  if (rawTokens.length === 0) throw new Error('Enter an expression');

  const toRad = (v: number) => (angleMode === 'DEG' ? (v * Math.PI) / 180 : v);
  const fromRad = (v: number) => (angleMode === 'DEG' ? (v * 180) / Math.PI : v);

  let pos = 0;
  const peek = () => rawTokens[pos];
  const consume = () => rawTokens[pos++];

  function parseExpr(): number {
    let left = parseTerm();
    while (true) {
      const next = peek();
      if (!next || next.type !== 'op' || (next.ch !== '+' && next.ch !== '-')) break;
      consume();
      const right = parseTerm();
      left = next.ch === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseInfixCombinatorics();
    while (true) {
      const next = peek();
      if (next?.type === 'op' && (next.ch === '*' || next.ch === '/')) {
        consume();
        const right = parseInfixCombinatorics();
        if (next.ch === '/' && right === 0) throw new Error('DIVIDE BY 0');
        left = next.ch === '*' ? left * right : left / right;
        continue;
      }
      if (next?.type === 'id' && next.name === 'mod') {
        consume();
        const right = parseInfixCombinatorics();
        if (right === 0) throw new Error('DIVIDE BY 0');
        left = ((left % right) + right) % right;
        continue;
      }
      break;
    }
    return left;
  }

  function parseInfixCombinatorics(): number {
    let left = parseUnary();
    while (true) {
      const next = peek();
      if (next?.type === 'id' && (next.name === 'ncr' || next.name === 'npr' || next.name === 'xroot')) {
        consume();
        const right = parseUnary();
        if (next.name === 'ncr') left = nCr(left, right);
        else if (next.name === 'npr') left = nPr(left, right);
        else {
          if (left === 0) throw new Error('DOMAIN: 0th root');
          if (right < 0 && (!Number.isInteger(left) || left % 2 === 0)) {
            throw new Error('DOMAIN: even root of negative');
          }
          left = right < 0 ? -Math.pow(-right, 1 / left) : Math.pow(right, 1 / left);
        }
        continue;
      }
      break;
    }
    return left;
  }

  function parseUnary(): number {
    const t = peek();
    if (t?.type === 'op' && (t.ch === '+' || t.ch === '-')) {
      consume();
      const val = parseUnary();
      return t.ch === '-' ? -val : val;
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePostfix();
    const t = peek();
    if (t?.type === 'op' && t.ch === '^') {
      consume();
      const exp = parseUnary();
      return Math.pow(base, exp);
    }
    return base;
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (true) {
      const t = peek();
      if (t?.type === 'op' && t.ch === '!') {
        consume();
        val = factorial(val);
        continue;
      }
      if (t?.type === 'op' && t.ch === '%') {
        consume();
        val = val / 100;
        continue;
      }
      break;
    }
    return val;
  }

  function parsePrimary(): number {
    const t = consume();
    if (!t) throw new Error('SYNTAX: Incomplete');
    if (t.type === 'num') return t.val;
    if (t.type === 'op' && t.ch === '(') {
      const val = parseExpr();
      const close = consume();
      if (!close || close.type !== 'op' || close.ch !== ')') {
        throw new Error('SYNTAX: Missing )');
      }
      return val;
    }
    if (t.type === 'id') {
      if (t.name === 'e') return Math.E;
      if (t.name === 'pi') return Math.PI;
      if (t.name === 'ans') return ans;
      if (t.name === 'x') {
        if (xVal === undefined) throw new Error('x only valid inside table or d/dx');
        return xVal;
      }
      const open = consume();
      if (!open || open.type !== 'op' || open.ch !== '(') {
        throw new Error(`SYNTAX: Expected ( after ${t.name}`);
      }
      const args: number[] = [];
      if (!(peek()?.type === 'op' && (peek() as { ch: string }).ch === ')')) {
        args.push(parseExpr());
        while (peek()?.type === 'op' && (peek() as { ch: string }).ch === ',') {
          consume();
          args.push(parseExpr());
        }
      }
      const close = consume();
      if (!close || close.type !== 'op' || close.ch !== ')') {
        throw new Error('SYNTAX: Missing )');
      }

      switch (t.name) {
        case 'sqrt':
          if (args.length !== 1 || args[0] < 0) throw new Error('DOMAIN: √(x) needs x ≥ 0');
          return Math.sqrt(args[0]);
        case 'cbrt':
          if (args.length !== 1) throw new Error('cbrt takes 1 arg');
          return Math.cbrt(args[0]);
        case 'nthroot':
        case 'xroot':
          if (args.length !== 2 || args[0] === 0) throw new Error('DOMAIN: nthRoot(n, x)');
          return args[1] < 0 && args[0] % 2 !== 0
            ? -Math.pow(-args[1], 1 / args[0])
            : Math.pow(args[1], 1 / args[0]);
        case 'ln':
          if (args.length !== 1 || args[0] <= 0) throw new Error('DOMAIN: ln(x) needs x > 0');
          return Math.log(args[0]);
        case 'log':
          if (args.length === 1) {
            if (args[0] <= 0) throw new Error('DOMAIN: log(x) needs x > 0');
            return Math.log10(args[0]);
          }
          if (args.length === 2) {
            if (args[0] <= 0 || args[0] === 1 || args[1] <= 0) {
              throw new Error('DOMAIN: logBase(a, x)');
            }
            return Math.log(args[1]) / Math.log(args[0]);
          }
          throw new Error('log takes 1 or 2 args');
        case 'logbase':
          if (args.length !== 2 || args[0] <= 0 || args[0] === 1 || args[1] <= 0) {
            throw new Error('DOMAIN: logBase(a, x)');
          }
          return Math.log(args[1]) / Math.log(args[0]);
        case 'log2':
          if (args.length !== 1 || args[0] <= 0) throw new Error('DOMAIN: log2(x) needs x > 0');
          return Math.log2(args[0]);
        case 'exp':
          if (args.length !== 1) throw new Error('exp takes 1 arg');
          return Math.exp(args[0]);
        case 'abs':
          if (args.length !== 1) throw new Error('abs takes 1 arg');
          return Math.abs(args[0]);
        case 'sin':
          if (args.length !== 1) throw new Error('sin takes 1 arg');
          return Math.sin(toRad(args[0]));
        case 'cos':
          if (args.length !== 1) throw new Error('cos takes 1 arg');
          return Math.cos(toRad(args[0]));
        case 'tan': {
          if (args.length !== 1) throw new Error('tan takes 1 arg');
          const r = toRad(args[0]);
          if (Math.abs(Math.cos(r)) < 1e-12) throw new Error('DOMAIN: tan undefined');
          return Math.tan(r);
        }
        case 'asin':
          if (args.length !== 1 || args[0] < -1 || args[0] > 1) {
            throw new Error('DOMAIN: sin⁻¹ needs [-1, 1]');
          }
          return fromRad(Math.asin(args[0]));
        case 'acos':
          if (args.length !== 1 || args[0] < -1 || args[0] > 1) {
            throw new Error('DOMAIN: cos⁻¹ needs [-1, 1]');
          }
          return fromRad(Math.acos(args[0]));
        case 'atan':
          if (args.length !== 1) throw new Error('atan takes 1 arg');
          return fromRad(Math.atan(args[0]));
        case 'fact':
          if (args.length !== 1) throw new Error('fact takes 1 arg');
          return factorial(args[0]);
        case 'comb':
        case 'ncr':
          if (args.length !== 2) throw new Error('nCr(n, r) takes 2 args');
          return nCr(args[0], args[1]);
        case 'perm':
        case 'npr':
          if (args.length !== 2) throw new Error('nPr(n, r) takes 2 args');
          return nPr(args[0], args[1]);
        default:
          throw new Error(`Unknown fn "${t.name}"`);
      }
    }
    throw new Error('SYNTAX ERROR');
  }

  const out = parseExpr();
  if (pos < rawTokens.length) throw new Error('SYNTAX: Extra input');
  if (!Number.isFinite(out)) throw new Error('MATH ERROR');
  const cleaned = Math.abs(out) < 1e-13 ? 0 : out;
  return cleaned;
}

function medianOf(sorted: number[]): number {
  const m = sorted.length;
  if (m === 0) return 0;
  const mid = Math.floor(m / 2);
  return m % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function compute1VarStats(values: number[]): OneVarStats | null {
  if (values.length === 0) return null;
  const n = values.length;
  const sorted = [...values].sort((a, b) => a - b);
  const sumX = values.reduce((acc, v) => acc + v, 0);
  const sumX2 = values.reduce((acc, v) => acc + v * v, 0);
  const mean = sumX / n;
  const sqDiffSum = values.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const sx = n >= 2 ? Math.sqrt(sqDiffSum / (n - 1)) : null;
  const sigmaX = Math.sqrt(sqDiffSum / n);
  const med = medianOf(sorted);
  const halfLen = Math.floor(n / 2);
  const lower = sorted.slice(0, halfLen);
  const upper = n % 2 === 1 ? sorted.slice(halfLen + 1) : sorted.slice(halfLen);
  const q1 = n === 1 ? sorted[0] : medianOf(lower);
  const q3 = n === 1 ? sorted[0] : medianOf(upper);
  return {
    n,
    mean,
    sx,
    sigmaX,
    sumX,
    sumX2,
    minX: sorted[0],
    q1,
    med,
    q3,
    maxX: sorted[n - 1],
    iqr: q3 - q1,
  };
}

// ---------- Component ----------

export const CalculatorModal: React.FC<CalculatorModalProps> = ({
  isOpen,
  onClose,
  onOpenGuide,
}) => {
  const [modalTab, setModalTab] = useState<'ti30x' | 'bases'>('ti30x');
  const [expr, setExpr] = useState('');
  const [ans, setAns] = useState(0);
  const [angleMode, setAngleMode] = useState<AngleMode>('RAD');
  const [numFormat, setNumFormat] = useState<NumFormat>('NORM');
  const [is2nd, setIs2nd] = useState(false);
  const [lcdPanel, setLcdPanel] = useState<LcdPanel>('home');

  const [lastResult, setLastResult] = useState<{
    numeric: number;
    decimalStr: string;
    frac: FractionResult | null;
  } | null>(null);
  const [showFraction, setShowFraction] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [history, setHistory] = useState<CalcHistoryEntry[]>([]);
  const [historyNavIdx, setHistoryNavIdx] = useState<number>(-1);

  // L1 Data List for 1-Var Stats
  const [l1Values, setL1Values] = useState<number[]>([12, 15, 18, 20, 22, 25]);
  const [l1Draft, setL1Draft] = useState('12, 15, 18, 20, 22, 25');
  const [l1NewItem, setL1NewItem] = useState('');

  // Table f(x) state
  const [tableExpr, setTableExpr] = useState('x^2 - 4*x + 3');
  const [tableStart, setTableStart] = useState('0');
  const [tableStep, setTableStep] = useState('1');

  // Bin / Hex quick converter state
  const [decInput, setDecInput] = useState('42');
  const [binInput, setBinInput] = useState('101010');
  const [octInput, setOctInput] = useState('52');
  const [hexInput, setHexInput] = useState('2A');
  const [baseError, setBaseError] = useState('');

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const stats = useMemo(() => compute1VarStats(l1Values), [l1Values]);

  const tableRows = useMemo(() => {
    const start = Number(tableStart);
    const step = Number(tableStep);
    if (!Number.isFinite(start) || !Number.isFinite(step) || step === 0) return [];
    const rows: { x: number; y: string }[] = [];
    for (let i = 0; i < 6; i++) {
      const x = Number((start + i * step).toPrecision(10));
      try {
        const val = evaluateTiExpr(tableExpr, { angleMode, ans, xVal: x });
        rows.push({ x, y: formatTiNumber(val, numFormat) });
      } catch {
        rows.push({ x, y: 'ERR' });
      }
    }
    return rows;
  }, [tableExpr, tableStart, tableStep, angleMode, ans, numFormat]);

  if (!isOpen) return null;

  const insertAtCursor = (text: string, cursorBackOffset = 0) => {
    const el = inputRef.current;
    if (el && document.activeElement === el) {
      const start = el.selectionStart ?? expr.length;
      const end = el.selectionEnd ?? expr.length;
      const next = expr.slice(0, start) + text + expr.slice(end);
      setExpr(next);
      requestAnimationFrame(() => {
        const pos = Math.max(0, start + text.length - cursorBackOffset);
        el.focus();
        el.setSelectionRange(pos, pos);
      });
    } else {
      const next = expr + text;
      setExpr(next);
      requestAnimationFrame(() => {
        if (inputRef.current) {
          const pos = Math.max(0, next.length - cursorBackOffset);
          inputRef.current.focus();
          inputRef.current.setSelectionRange(pos, pos);
        }
      });
    }
  };

  const handleEvaluate = () => {
    if (!expr.trim()) return;
    try {
      const val = evaluateTiExpr(expr, { angleMode, ans });
      const decimalStr = formatTiNumber(val, numFormat);
      const frac = toFraction(val);
      setAns(val);
      setLastResult({ numeric: val, decimalStr, frac });
      setShowFraction(Boolean(frac && expr.includes('/')));
      setErrorMsg('');
      setHistoryNavIdx(-1);
      setHistory((prev) => [
        { expr: expr.trim(), numeric: val, decimalStr, frac },
        ...prev.slice(0, 9),
      ]);
      setLcdPanel('home');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'SYNTAX ERROR');
      setLastResult(null);
    }
  };

  const handleBackspace = () => {
    const el = inputRef.current;
    if (el) {
      const start = el.selectionStart ?? expr.length;
      const end = el.selectionEnd ?? expr.length;
      if (start !== end) {
        const next = expr.slice(0, start) + expr.slice(end);
        setExpr(next);
        requestAnimationFrame(() => {
          el.focus();
          el.setSelectionRange(start, start);
        });
        return;
      }
      if (start > 0) {
        const next = expr.slice(0, start - 1) + expr.slice(start);
        setExpr(next);
        requestAnimationFrame(() => {
          el.focus();
          el.setSelectionRange(start - 1, start - 1);
        });
        return;
      }
    }
    setExpr((prev) => prev.slice(0, -1));
  };

  const moveCursor = (delta: -1 | 1) => {
    const el = inputRef.current;
    if (!el) return;
    const cur = el.selectionStart ?? expr.length;
    const nextPos = Math.max(0, Math.min(expr.length, cur + delta));
    el.focus();
    el.setSelectionRange(nextPos, nextPos);
  };

  const cycleHistory = (dir: 'up' | 'down') => {
    if (history.length === 0) return;
    if (dir === 'up') {
      const nextIdx = Math.min(history.length - 1, historyNavIdx + 1);
      setHistoryNavIdx(nextIdx);
      setExpr(history[nextIdx].expr);
    } else {
      const nextIdx = historyNavIdx - 1;
      if (nextIdx < 0) {
        setHistoryNavIdx(-1);
        setExpr('');
      } else {
        setHistoryNavIdx(nextIdx);
        setExpr(history[nextIdx].expr);
      }
    }
  };

  const handleClear = () => {
    if (lcdPanel !== 'home') {
      setLcdPanel('home');
      return;
    }
    if (expr) {
      setExpr('');
      setErrorMsg('');
    } else {
      setLastResult(null);
      setErrorMsg('');
    }
  };

  const handleOnReset = () => {
    setExpr('');
    setLastResult(null);
    setErrorMsg('');
    setIs2nd(false);
    setLcdPanel('home');
    setShowFraction(false);
  };

  const parseL1Text = (raw: string) => {
    setL1Draft(raw);
    const nums = raw
      .split(/[\s,;]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number)
      .filter((n) => Number.isFinite(n));
    setL1Values(nums);
  };

  const syncFromInteger = (n: number) => {
    if (!Number.isSafeInteger(n) || n < 0) {
      setBaseError('Enter a non-negative integer');
      return;
    }
    setBaseError('');
    setDecInput(n.toString(10));
    setBinInput(n.toString(2));
    setOctInput(n.toString(8));
    setHexInput(n.toString(16).toUpperCase());
  };

  const handleBaseChange = (base: 10 | 2 | 8 | 16, raw: string) => {
    const clean = raw.trim().replace(/\s+/g, '');
    if (base === 10) setDecInput(raw);
    if (base === 2) setBinInput(raw);
    if (base === 8) setOctInput(raw);
    if (base === 16) setHexInput(raw.toUpperCase());

    if (!clean) {
      setBaseError('');
      setDecInput('');
      setBinInput('');
      setOctInput('');
      setHexInput('');
      return;
    }
    const regexByBase: Record<number, RegExp> = {
      10: /^[0-9]+$/,
      2: /^[01]+$/,
      8: /^[0-7]+$/,
      16: /^[0-9a-fA-F]+$/,
    };
    if (!regexByBase[base].test(clean)) {
      setBaseError(`Invalid base-${base} digits`);
      return;
    }
    syncFromInteger(parseInt(clean, base));
  };

  // Wrapper that consumes 2nd mode automatically after a non-2nd key press
  const pressKey = (primaryAction: () => void, secondAction?: () => void) => {
    if (is2nd) {
      setIs2nd(false);
      if (secondAction) secondAction();
      else primaryAction();
    } else {
      primaryAction();
    }
  };

  const renderKey = (opts: {
    label: React.ReactNode;
    secondLabel?: string;
    onClick: () => void;
    variant?: '2nd' | 'dark' | 'num' | 'op' | 'enter';
    title?: string;
  }) => {
    const variant = opts.variant ?? 'dark';
    const buttonClasses =
      variant === '2nd'
        ? 'bg-sky-500 hover:bg-sky-400 text-white border-sky-700 font-bold'
        : variant === 'num'
        ? 'bg-slate-100 hover:bg-white text-slate-900 border-slate-400 font-bold text-sm'
        : variant === 'op'
        ? 'bg-slate-300 hover:bg-slate-200 text-slate-900 border-slate-500 font-bold text-sm'
        : variant === 'enter'
        ? 'bg-sky-100 hover:bg-white text-slate-950 border-sky-400 font-bold'
        : 'bg-slate-700 hover:bg-slate-600 text-slate-100 border-slate-900 font-semibold';

    return (
      <div className="flex flex-col items-center">
        <div
          className={`h-3.5 text-[10px] leading-none font-semibold tracking-tight select-none flex items-end pb-0.5 ${
            is2nd && opts.secondLabel ? 'text-sky-300' : 'text-sky-400/90'
          }`}
        >
          {opts.secondLabel ?? '\u00A0'}
        </div>
        <button
          type="button"
          title={opts.title}
          onClick={opts.onClick}
          className={`w-full h-9 rounded-md border border-b-2 text-xs transition active:translate-y-px cursor-pointer flex items-center justify-center shadow-2xs select-none ${buttonClasses} ${
            variant === '2nd' && is2nd ? 'ring-2 ring-sky-300' : ''
          }`}
        >
          {opts.label}
        </button>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 p-0 sm:p-4 backdrop-blur-xs print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[430px] max-h-[95vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/90 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <div className="inline-flex rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setModalTab('ti30x')}
                className={`rounded-md px-2.5 py-1 font-semibold transition cursor-pointer ${
                  modalTab === 'ti30x'
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                TI-30X Pro
              </button>
              <button
                type="button"
                onClick={() => setModalTab('bases')}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-semibold transition cursor-pointer ${
                  modalTab === 'bases'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Binary className="h-3 w-3" /> Bin/Hex
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {onOpenGuide && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenGuide();
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-sky-500/40 bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/25 hover:text-sky-200 transition cursor-pointer"
              >
                <BookOpen className="h-3 w-3" />
                Open TI-30X Pro Guide
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              aria-label="Close calculator"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {modalTab === 'ti30x' ? (
          <div className="p-3.5 space-y-2.5 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950">
            {/* Hardware Nameplate */}
            <div className="flex items-center justify-between px-1">
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] font-extrabold tracking-wider text-slate-200 uppercase">
                  TI-30X Pro
                </span>
                <span className="text-[10px] font-semibold italic text-sky-400">
                  MathPrint™
                </span>
              </div>
              <span className="text-[10px] font-medium text-slate-400">
                MSE1 Exam Simulator
              </span>
            </div>

            {/* MathPrint Multi-line LCD Screen */}
            <div className="rounded-xl border-2 border-slate-700 bg-[#cfd9c6] text-[#132015] shadow-inner overflow-hidden">
              {/* LCD Status Bar */}
              <div className="flex items-center justify-between border-b border-[#b2bfa8] bg-[#c2ceba] px-2.5 py-1 text-[10px] font-mono font-bold">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`rounded px-1 py-0.2 ${
                      is2nd ? 'bg-[#132015] text-[#cfd9c6]' : 'opacity-25'
                    }`}
                  >
                    2nd
                  </span>
                  <button
                    type="button"
                    onClick={() => setAngleMode((m) => (m === 'DEG' ? 'RAD' : 'DEG'))}
                    className="rounded border border-[#8e9d85] px-1.5 hover:bg-[#b5c3ab] cursor-pointer"
                    title="Click to toggle DEG / RAD"
                  >
                    {angleMode}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNumFormat((f) => (f === 'NORM' ? 'SCI' : 'NORM'))}
                    className="rounded border border-[#8e9d85] px-1.5 hover:bg-[#b5c3ab] cursor-pointer"
                    title="Click to toggle NORM / SCI"
                  >
                    {numFormat}
                  </button>
                  {l1Values.length > 0 && (
                    <span className="rounded bg-[#132015]/10 px-1">
                      L1({l1Values.length})
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  {lcdPanel !== 'home' && (
                    <button
                      type="button"
                      onClick={() => setLcdPanel('home')}
                      className="rounded bg-[#132015] px-1.5 text-[#cfd9c6] cursor-pointer"
                    >
                      QUIT
                    </button>
                  )}
                  <span className="opacity-75">MATHPRINT</span>
                </div>
              </div>

              {/* LCD Main Viewport */}
              {lcdPanel === 'home' && (
                <div className="p-2.5 font-mono space-y-1.5 min-h-[126px] flex flex-col justify-between">
                  {/* Recent History inside LCD */}
                  <div className="space-y-0.5 max-h-[52px] overflow-y-auto">
                    {history.length === 0 ? (
                      <div className="text-[11px] opacity-60">
                        Tip: try 12 nCr 2, log(2, 64), or d/dx(x^3, x=2)
                      </div>
                    ) : (
                      history
                        .slice(0, 3)
                        .reverse()
                        .map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between text-[11px] opacity-80 hover:opacity-100"
                          >
                            <button
                              type="button"
                              onClick={() => setExpr(item.expr)}
                              className="truncate text-left hover:underline cursor-pointer"
                            >
                              {item.expr}
                            </button>
                            <button
                              type="button"
                              onClick={() => insertAtCursor(item.decimalStr)}
                              className="ml-2 shrink-0 font-bold hover:underline cursor-pointer"
                            >
                              {item.frac && showFraction
                                ? `${item.frac.sign < 0 ? '−' : ''}${item.frac.num}/${item.frac.den}`
                                : item.decimalStr}
                            </button>
                          </div>
                        ))
                    )}
                  </div>

                  {/* Active Expression Line */}
                  <div className="border-t border-[#b8c5ae] pt-1.5">
                    <input
                      ref={inputRef}
                      type="text"
                      value={expr}
                      onChange={(e) => setExpr(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleEvaluate();
                        }
                      }}
                      placeholder="0"
                      className="w-full bg-transparent text-sm font-bold text-[#132015] placeholder-[#132015]/40 focus:outline-none"
                      autoFocus
                    />

                    {/* Result / Error Row */}
                    <div className="mt-1 flex items-center justify-between min-h-[28px]">
                      <span className="text-[10px] opacity-70">
                        {ans !== 0 ? `Ans=${formatTiNumber(ans, numFormat)}` : ''}
                      </span>

                      {errorMsg ? (
                        <span className="text-xs font-bold text-rose-800 bg-rose-200/70 px-1.5 py-0.5 rounded">
                          {errorMsg}
                        </span>
                      ) : lastResult ? (
                        <div className="flex items-center gap-2">
                          {lastResult.frac && (
                            <button
                              type="button"
                              onClick={() => setShowFraction((s) => !s)}
                              className="rounded border border-[#8e9d85] px-1 text-[10px] font-bold hover:bg-[#b5c3ab] cursor-pointer"
                              title="f◄►d Toggle exact fraction / decimal"
                            >
                              {showFraction ? 'f►d' : 'd►f'}
                            </button>
                          )}
                          {showFraction && lastResult.frac ? (
                            <div className="inline-flex items-center gap-1 text-base font-extrabold leading-none">
                              {lastResult.frac.sign < 0 && <span>−</span>}
                              <span className="inline-flex flex-col items-center text-xs leading-tight">
                                <span className="border-b border-[#132015] px-1">
                                  {lastResult.frac.num}
                                </span>
                                <span className="px-1">{lastResult.frac.den}</span>
                              </span>
                            </div>
                          ) : (
                            <span className="text-lg font-extrabold tracking-tight">
                              {lastResult.decimalStr}
                            </span>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              )}

              {/* PRB LCD Menu */}
              {lcdPanel === 'prb' && (
                <div className="p-2.5 font-mono space-y-2 min-h-[126px]">
                  <div className="flex items-center justify-between text-xs font-bold border-b border-[#a7b59d] pb-1">
                    <span>PRB MENU</span>
                    <span className="text-[10px] opacity-75">Select &amp; return</span>
                  </div>
                  <div className="space-y-1">
                    {[
                      { num: '1', label: 'nPr', desc: 'Permutations (order matters)', insert: ' nPr ' },
                      { num: '2', label: 'nCr', desc: 'Combinations (order ignored)', insert: ' nCr ' },
                      { num: '3', label: '!', desc: 'Factorial (n!)', insert: '!' },
                    ].map((item) => (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => {
                          insertAtCursor(item.insert);
                          setLcdPanel('home');
                        }}
                        className="w-full flex items-center justify-between rounded px-2 py-1 text-xs hover:bg-[#132015] hover:text-[#cfd9c6] transition cursor-pointer"
                      >
                        <span className="font-bold">
                          {item.num}: {item.label}
                        </span>
                        <span className="text-[10px] opacity-80">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* MODE LCD Menu */}
              {lcdPanel === 'mode' && (
                <div className="p-2.5 font-mono space-y-2.5 min-h-[126px]">
                  <div className="text-xs font-bold border-b border-[#a7b59d] pb-1">
                    MODE SETTINGS
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold">ANGLE:</span>
                    <div className="flex gap-1.5">
                      {(['DEG', 'RAD'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setAngleMode(m)}
                          className={`rounded px-2 py-0.5 font-bold cursor-pointer ${
                            angleMode === m
                              ? 'bg-[#132015] text-[#cfd9c6]'
                              : 'border border-[#8e9d85]'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold">FORMAT:</span>
                    <div className="flex gap-1.5">
                      {(['NORM', 'SCI'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setNumFormat(f)}
                          className={`rounded px-2 py-0.5 font-bold cursor-pointer ${
                            numFormat === f
                              ? 'bg-[#132015] text-[#cfd9c6]'
                              : 'border border-[#8e9d85]'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setLcdPanel('home')}
                      className="rounded bg-[#132015] px-2.5 py-0.5 text-[11px] font-bold text-[#cfd9c6] cursor-pointer"
                    >
                      Done (QUIT)
                    </button>
                  </div>
                </div>
              )}

              {/* L1 Data Editor */}
              {lcdPanel === 'data' && (
                <div className="p-2.5 font-mono space-y-2 min-h-[126px]">
                  <div className="flex items-center justify-between text-xs font-bold border-b border-[#a7b59d] pb-1">
                    <span>DATA EDITOR — L1</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => parseL1Text('')}
                        className="rounded border border-[#8e9d85] px-1.5 text-[10px] hover:bg-[#b5c3ab] cursor-pointer"
                      >
                        ClrList
                      </button>
                      <button
                        type="button"
                        onClick={() => setLcdPanel('stats')}
                        className="rounded bg-[#132015] px-2 text-[10px] text-[#cfd9c6] cursor-pointer"
                      >
                        1-Var Stats →
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold opacity-80 mb-0.5">
                      Paste or type L1 values (comma or space separated):
                    </label>
                    <input
                      type="text"
                      value={l1Draft}
                      onChange={(e) => parseL1Text(e.target.value)}
                      placeholder="e.g. 10, 12, 15, 18, 22"
                      className="w-full rounded border border-[#8e9d85] bg-[#dce4d5] px-2 py-1 text-xs font-bold text-[#132015] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      value={l1NewItem}
                      onChange={(e) => setL1NewItem(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && l1NewItem.trim() !== '') {
                          e.preventDefault();
                          const next = [...l1Values, Number(l1NewItem)];
                          setL1Values(next);
                          setL1Draft(next.join(', '));
                          setL1NewItem('');
                        }
                      }}
                      placeholder="Add value..."
                      className="flex-1 rounded border border-[#8e9d85] bg-[#dce4d5] px-2 py-0.5 text-xs focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (l1NewItem.trim() === '' || !Number.isFinite(Number(l1NewItem))) return;
                        const next = [...l1Values, Number(l1NewItem)];
                        setL1Values(next);
                        setL1Draft(next.join(', '));
                        setL1NewItem('');
                      }}
                      className="rounded border border-[#8e9d85] px-2 py-0.5 text-[10px] font-bold hover:bg-[#b5c3ab] cursor-pointer"
                    >
                      + Row
                    </button>
                  </div>

                  <div className="max-h-[58px] overflow-y-auto grid grid-cols-3 gap-1 text-[11px]">
                    {l1Values.map((v, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded bg-[#c2ceba] px-1.5 py-0.5"
                      >
                        <span className="opacity-70">L1({idx + 1})</span>
                        <span className="font-bold">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 1-Var Stats Readout */}
              {lcdPanel === 'stats' && (
                <div className="p-2.5 font-mono space-y-1.5 min-h-[126px]">
                  <div className="flex items-center justify-between text-xs font-bold border-b border-[#a7b59d] pb-1">
                    <span>1-Var Stats (L1)</span>
                    <button
                      type="button"
                      onClick={() => setLcdPanel('data')}
                      className="rounded border border-[#8e9d85] px-1.5 text-[10px] hover:bg-[#b5c3ab] cursor-pointer"
                    >
                      Edit L1
                    </button>
                  </div>
                  {!stats ? (
                    <div className="text-xs opacity-75 py-4 text-center">
                      L1 is empty. Click Edit L1 to add data.
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[11px]">
                        {[
                          { label: 'n', val: String(stats.n) },
                          { label: 'x̄ (mean)', val: formatTiNumber(stats.mean, numFormat) },
                          {
                            label: 'sx (ddof=1)',
                            val: stats.sx === null ? '—' : formatTiNumber(stats.sx, numFormat),
                            highlight: true,
                          },
                          {
                            label: 'σx (ddof=0)',
                            val: formatTiNumber(stats.sigmaX, numFormat),
                            highlight: true,
                          },
                          { label: 'Q1', val: formatTiNumber(stats.q1, numFormat) },
                          { label: 'Med', val: formatTiNumber(stats.med, numFormat) },
                          { label: 'Q3', val: formatTiNumber(stats.q3, numFormat) },
                          { label: 'IQR', val: formatTiNumber(stats.iqr, numFormat) },
                          { label: 'minX', val: formatTiNumber(stats.minX, numFormat) },
                          { label: 'maxX', val: formatTiNumber(stats.maxX, numFormat) },
                        ].map((row) => (
                          <button
                            key={row.label}
                            type="button"
                            onClick={() => {
                              if (row.val !== '—') {
                                insertAtCursor(row.val);
                                setLcdPanel('home');
                              }
                            }}
                            title="Click to insert into expression"
                            className={`flex items-center justify-between rounded px-1 py-0.5 hover:bg-[#b5c3ab] cursor-pointer ${
                              row.highlight ? 'font-bold bg-[#c2ceba]/70' : ''
                            }`}
                          >
                            <span className="opacity-80">{row.label}=</span>
                            <span className="font-bold">{row.val}</span>
                          </button>
                        ))}
                      </div>
                      <div className="text-[10px] opacity-80 border-t border-[#a7b59d] pt-1">
                        sx uses n−1 (sample) • σx uses n (population)
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Function Table f(x) */}
              {lcdPanel === 'table' && (
                <div className="p-2.5 font-mono space-y-1.5 min-h-[126px]">
                  <div className="flex items-center justify-between text-xs font-bold border-b border-[#a7b59d] pb-1">
                    <span className="inline-flex items-center gap-1">
                      <Table2 className="h-3 w-3" /> TABLE f(x)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        insertAtCursor('d/dx(, x=)', 5);
                        setLcdPanel('home');
                      }}
                      className="rounded bg-[#132015] px-1.5 text-[10px] text-[#cfd9c6] cursor-pointer"
                    >
                      Use d/dx instead
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 text-[11px]">
                    <input
                      type="text"
                      value={tableExpr}
                      onChange={(e) => setTableExpr(e.target.value)}
                      placeholder="f(x)"
                      className="col-span-2 rounded border border-[#8e9d85] bg-[#dce4d5] px-1.5 py-0.5 font-bold focus:outline-none"
                    />
                    <input
                      type="number"
                      value={tableStart}
                      onChange={(e) => setTableStart(e.target.value)}
                      placeholder="Start"
                      title="Start x"
                      className="rounded border border-[#8e9d85] bg-[#dce4d5] px-1.5 py-0.5 font-bold focus:outline-none"
                    />
                    <input
                      type="number"
                      value={tableStep}
                      onChange={(e) => setTableStep(e.target.value)}
                      placeholder="Step"
                      title="Step"
                      className="rounded border border-[#8e9d85] bg-[#dce4d5] px-1.5 py-0.5 font-bold focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-1 text-[11px]">
                    {tableRows.map((r, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between rounded bg-[#c2ceba] px-1.5 py-0.5"
                      >
                        <span className="opacity-75">{r.x}</span>
                        <span className="font-bold">{r.y}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Top Navigation + D-Pad Cluster */}
            <div className="grid grid-cols-5 gap-1.5 items-end pt-0.5">
              {/* Col 1: 2nd / mode */}
              <div className="space-y-1">
                {renderKey({
                  label: '2nd',
                  variant: '2nd',
                  onClick: () => setIs2nd((v) => !v),
                  title: 'Access cyan 2nd functions above keys',
                })}
                {renderKey({
                  label: 'mode',
                  secondLabel: 'quit',
                  onClick: () =>
                    pressKey(
                      () => setLcdPanel((p) => (p === 'mode' ? 'home' : 'mode')),
                      () => setLcdPanel('home')
                    ),
                  title: 'mode: DEG/RAD & format • 2nd: quit to home',
                })}
              </div>

              {/* Col 2: prb / data */}
              <div className="space-y-1">
                {renderKey({
                  label: 'prb',
                  secondLabel: 'mod',
                  onClick: () =>
                    pressKey(
                      () => setLcdPanel((p) => (p === 'prb' ? 'home' : 'prb')),
                      () => insertAtCursor(' mod ')
                    ),
                  title: 'prb: nPr, nCr, ! • 2nd: mod remainder',
                })}
                {renderKey({
                  label: 'data',
                  secondLabel: 'stat-reg',
                  onClick: () =>
                    pressKey(
                      () => setLcdPanel((p) => (p === 'data' ? 'home' : 'data')),
                      () => setLcdPanel('stats')
                    ),
                  title: 'data: Edit L1 • 2nd (stat-reg): 1-Var Stats',
                })}
              </div>

              {/* Cols 3-4: Directional D-Pad */}
              <div className="col-span-2 flex flex-col items-center justify-center">
                <div className="h-3.5 text-[10px] text-slate-400 select-none">nav</div>
                <div className="grid grid-cols-3 gap-1 w-full rounded-xl bg-slate-800/90 p-1.5 border border-slate-700">
                  <div />
                  <button
                    type="button"
                    onClick={() => cycleHistory('up')}
                    className="h-6 rounded bg-slate-300 hover:bg-white text-slate-900 flex items-center justify-center border-b-2 border-slate-500 cursor-pointer"
                    title="Previous history entry"
                    aria-label="Up"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </button>
                  <div />
                  <button
                    type="button"
                    onClick={() => moveCursor(-1)}
                    className="h-6 rounded bg-slate-300 hover:bg-white text-slate-900 flex items-center justify-center border-b-2 border-slate-500 cursor-pointer"
                    title="Move cursor left"
                    aria-label="Left"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <div className="h-6 rounded-full bg-slate-700/70 border border-slate-600" />
                  <button
                    type="button"
                    onClick={() => moveCursor(1)}
                    className="h-6 rounded bg-slate-300 hover:bg-white text-slate-900 flex items-center justify-center border-b-2 border-slate-500 cursor-pointer"
                    title="Move cursor right"
                    aria-label="Right"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                  <div />
                  <button
                    type="button"
                    onClick={() => cycleHistory('down')}
                    className="h-6 rounded bg-slate-300 hover:bg-white text-slate-900 flex items-center justify-center border-b-2 border-slate-500 cursor-pointer"
                    title="Newer history entry"
                    aria-label="Down"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  <div />
                </div>
              </div>

              {/* Col 5: delete / clear */}
              <div className="space-y-1">
                {renderKey({
                  label: 'delete',
                  secondLabel: 'ins',
                  onClick: () =>
                    pressKey(handleBackspace, () => inputRef.current?.focus()),
                  title: 'Delete character at cursor',
                })}
                {renderKey({
                  label: 'clear',
                  secondLabel: 'clr all',
                  onClick: () =>
                    pressKey(handleClear, handleOnReset),
                  title: 'Clear line / quit menu',
                })}
              </div>
            </div>

            {/* Scientific & Numeric Keypad (5 Columns) */}
            <div className="grid grid-cols-5 gap-1.5">
              {/* Row 1: Fractions, Log Base, Table/d/dx, Constants, f<->d */}
              {renderKey({
                label: 'n/d',
                secondLabel: 'u n/d',
                onClick: () =>
                  pressKey(
                    () => {
                      if (/[0-9)]$/.test(expr.trimEnd())) insertAtCursor('/');
                      else insertAtCursor('()/()', 4);
                    },
                    () => insertAtCursor('+()/()', 4)
                  ),
                title: 'n/d fraction • 2nd: mixed u n/d',
              })}
              {renderKey({
                label: 'logₐ□',
                secondLabel: 'log₂',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('log(, )', 3),
                    () => insertAtCursor('log2()', 1)
                  ),
                title: 'Arbitrary base log(base, x) • 2nd: log2(x)',
              })}
              {renderKey({
                label: 'table',
                secondLabel: 'd/dx',
                onClick: () =>
                  pressKey(
                    () => setLcdPanel((p) => (p === 'table' ? 'home' : 'table')),
                    () => {
                      setLcdPanel('home');
                      insertAtCursor('d/dx(, x=)', 5);
                    }
                  ),
                title: 'table: f(x) table • 2nd: numeric derivative d/dx',
              })}
              {renderKey({
                label: 'π',
                secondLabel: 'e',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('π'),
                    () => insertAtCursor('e')
                  ),
                title: 'π • 2nd: Euler e',
              })}
              {renderKey({
                label: '◄►',
                secondLabel: 'f◄►d',
                onClick: () =>
                  pressKey(() => {
                    if (lastResult?.frac) setShowFraction((s) => !s);
                    else if (expr.trim()) handleEvaluate();
                  }),
                title: 'Toggle exact fraction ↔ decimal (f◄►d)',
              })}

              {/* Row 2: Trig & Powers */}
              {renderKey({
                label: 'x⁻¹',
                secondLabel: '∛',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('⁻¹'),
                    () => insertAtCursor('∛()', 1)
                  ),
                title: 'Reciprocal x⁻¹ • 2nd: cube root ∛',
              })}
              {renderKey({
                label: 'sin',
                secondLabel: 'sin⁻¹',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('sin()', 1),
                    () => insertAtCursor('sin⁻¹()', 1)
                  ),
              })}
              {renderKey({
                label: 'cos',
                secondLabel: 'cos⁻¹',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('cos()', 1),
                    () => insertAtCursor('cos⁻¹()', 1)
                  ),
              })}
              {renderKey({
                label: 'tan',
                secondLabel: 'tan⁻¹',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('tan()', 1),
                    () => insertAtCursor('tan⁻¹()', 1)
                  ),
              })}
              {renderKey({
                label: '^',
                secondLabel: 'ˣ√',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('^'),
                    () => insertAtCursor('ˣ√')
                  ),
                title: 'Exponent ^ • 2nd: nth root (n ˣ√ x)',
              })}

              {/* Row 3: x², (, ), comma, ÷ */}
              {renderKey({
                label: 'x²',
                secondLabel: '√',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('²'),
                    () => insertAtCursor('√()', 1)
                  ),
              })}
              {renderKey({
                label: '(',
                secondLabel: 'nCr',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('('),
                    () => insertAtCursor(' nCr ')
                  ),
              })}
              {renderKey({
                label: ')',
                secondLabel: 'nPr',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor(')'),
                    () => insertAtCursor(' nPr ')
                  ),
              })}
              {renderKey({
                label: ',',
                secondLabel: '!',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor(', '),
                    () => insertAtCursor('!')
                  ),
              })}
              {renderKey({
                label: '÷',
                variant: 'op',
                onClick: () => pressKey(() => insertAtCursor('÷')),
              })}

              {/* Row 4: ln, 7, 8, 9, × */}
              {renderKey({
                label: 'ln',
                secondLabel: 'eˣ',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('ln()', 1),
                    () => insertAtCursor('e^()', 1)
                  ),
              })}
              {renderKey({
                label: '7',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('7')),
              })}
              {renderKey({
                label: '8',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('8')),
              })}
              {renderKey({
                label: '9',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('9')),
              })}
              {renderKey({
                label: '×',
                variant: 'op',
                onClick: () => pressKey(() => insertAtCursor('×')),
              })}

              {/* Row 5: log, 4, 5, 6, − */}
              {renderKey({
                label: 'log',
                secondLabel: '10ˣ',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('log()', 1),
                    () => insertAtCursor('10^')
                  ),
              })}
              {renderKey({
                label: '4',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('4')),
              })}
              {renderKey({
                label: '5',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('5')),
              })}
              {renderKey({
                label: '6',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('6')),
              })}
              {renderKey({
                label: '−',
                variant: 'op',
                onClick: () => pressKey(() => insertAtCursor('−')),
              })}

              {/* Row 6: abs/x, 1, 2, 3, + */}
              {renderKey({
                label: 'x',
                secondLabel: 'abs',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('x'),
                    () => insertAtCursor('abs()', 1)
                  ),
                title: 'Variable x (for d/dx) • 2nd: abs()',
              })}
              {renderKey({
                label: '1',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('1')),
              })}
              {renderKey({
                label: '2',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('2')),
              })}
              {renderKey({
                label: '3',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('3')),
              })}
              {renderKey({
                label: '+',
                variant: 'op',
                onClick: () => pressKey(() => insertAtCursor('+')),
              })}

              {/* Row 7: on, 0, ., (-), enter */}
              {renderKey({
                label: (
                  <span className="inline-flex items-center gap-0.5">
                    <RotateCcw className="h-2.5 w-2.5" /> on
                  </span>
                ),
                secondLabel: 'reset',
                onClick: () => pressKey(handleOnReset, handleOnReset),
                title: 'Reset / clear all',
              })}
              {renderKey({
                label: '0',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('0')),
              })}
              {renderKey({
                label: '.',
                variant: 'num',
                onClick: () => pressKey(() => insertAtCursor('.')),
              })}
              {renderKey({
                label: '(-)',
                secondLabel: 'ans',
                variant: 'num',
                onClick: () =>
                  pressKey(
                    () => insertAtCursor('(-)'),
                    () => insertAtCursor('ans')
                  ),
                title: 'Negative sign (-) • 2nd: Ans',
              })}
              {renderKey({
                label: 'enter',
                secondLabel: 'ans',
                variant: 'enter',
                onClick: () =>
                  pressKey(handleEvaluate, () => insertAtCursor('ans')),
                title: 'Evaluate • 2nd: insert Ans',
              })}
            </div>
          </div>
        ) : (
          /* Bin / Oct / Hex Quick Converter Tab */
          <div className="p-4 space-y-3 bg-white">
            <p className="text-xs text-slate-600">
              Type into any base below to convert instantly — great for checking Session 02 binary &amp; hex problems!
            </p>
            <div className="space-y-2.5">
              {[
                { label: 'Decimal (Base 10)', val: decInput, base: 10 as const },
                { label: 'Binary (Base 2)', val: binInput, base: 2 as const },
                { label: 'Octal (Base 8)', val: octInput, base: 8 as const },
                { label: 'Hexadecimal (Base 16)', val: hexInput, base: 16 as const },
              ].map((field) => (
                <div key={field.base}>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={field.val}
                    onChange={(e) => handleBaseChange(field.base, e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              ))}
              {baseError && <div className="text-xs font-medium text-rose-600">{baseError}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
