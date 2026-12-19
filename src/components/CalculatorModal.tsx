import React, { useEffect, useState } from 'react';
import { Binary, Calculator, Delete, Equal, X } from 'lucide-react';
import { evaluateMathExpression } from '../utils/mathEval';

interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CalcHistoryEntry {
  expr: string;
  result: string;
  numeric: number;
}

const KEYPAD_ROWS: { label: string; insert: string; kind?: 'op' | 'fn' }[][] = [
  [
    { label: 'sqrt', insert: 'sqrt(', kind: 'fn' },
    { label: 'ln', insert: 'ln(', kind: 'fn' },
    { label: 'log₁₀', insert: 'log(', kind: 'fn' },
    { label: 'log₂', insert: 'log2(', kind: 'fn' },
    { label: 'n!', insert: '!', kind: 'fn' },
  ],
  [
    { label: 'nCr', insert: 'comb(', kind: 'fn' },
    { label: 'nPr', insert: 'perm(', kind: 'fn' },
    { label: 'eˣ', insert: 'exp(', kind: 'fn' },
    { label: '(', insert: '(', kind: 'op' },
    { label: ')', insert: ')', kind: 'op' },
  ],
  [
    { label: '7', insert: '7' },
    { label: '8', insert: '8' },
    { label: '9', insert: '9' },
    { label: '÷', insert: ' / ', kind: 'op' },
    { label: '^', insert: '^', kind: 'op' },
  ],
  [
    { label: '4', insert: '4' },
    { label: '5', insert: '5' },
    { label: '6', insert: '6' },
    { label: '×', insert: ' * ', kind: 'op' },
    { label: 'Ans', insert: 'ans', kind: 'fn' },
  ],
  [
    { label: '1', insert: '1' },
    { label: '2', insert: '2' },
    { label: '3', insert: '3' },
    { label: '−', insert: ' - ', kind: 'op' },
    { label: ',', insert: ', ', kind: 'op' },
  ],
  [
    { label: '0', insert: '0' },
    { label: '.', insert: '.' },
    { label: 'e', insert: 'e', kind: 'fn' },
    { label: '+', insert: ' + ', kind: 'op' },
    { label: 'π', insert: 'pi', kind: 'fn' },
  ],
];

function formatResult(num: number): string {
  if (Number.isInteger(num) && Math.abs(num) < 1e15) return String(num);
  return Number(num.toPrecision(10)).toString();
}

export const CalculatorModal: React.FC<CalculatorModalProps> = ({ isOpen, onClose }) => {
  const [tab, setTab] = useState<'calc' | 'bases'>('calc');
  const [expr, setExpr] = useState('');
  const [ans, setAns] = useState(0);
  const [displayResult, setDisplayResult] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [history, setHistory] = useState<CalcHistoryEntry[]>([]);

  // Base converter state
  const [decInput, setDecInput] = useState('42');
  const [binInput, setBinInput] = useState('101010');
  const [octInput, setOctInput] = useState('52');
  const [hexInput, setHexInput] = useState('2A');
  const [baseError, setBaseError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleEvaluate = () => {
    if (!expr.trim()) return;
    try {
      const val = evaluateMathExpression(expr, ans);
      const formatted = formatResult(val);
      setAns(val);
      setDisplayResult(formatted);
      setErrorMsg('');
      setHistory((prev) => [{ expr: expr.trim(), result: formatted, numeric: val }, ...prev].slice(0, 5));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Invalid expression');
      setDisplayResult('');
    }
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
    const parsed = parseInt(clean, base);
    syncFromInteger(parsed);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 p-0 sm:p-4 backdrop-blur-xs print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-indigo-600" />
            <span className="text-sm font-bold text-slate-900">Quick Math Helper</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setTab('calc')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                  tab === 'calc' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Calculator className="h-3 w-3" /> Calc
              </button>
              <button
                type="button"
                onClick={() => setTab('bases')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                  tab === 'bases' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Binary className="h-3 w-3" /> Bin / Hex
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
              aria-label="Close calculator"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {tab === 'calc' ? (
          <div className="p-4 space-y-3">
            {/* Expression Input + Result */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
              <input
                type="text"
                value={expr}
                onChange={(e) => setExpr(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleEvaluate();
                  }
                }}
                placeholder="e.g. comb(15, 3) or 5 / 137 or sqrt(400 / 4)"
                className="w-full bg-white rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                autoFocus
              />
              <div className="flex items-center justify-between min-h-6 px-1">
                {errorMsg ? (
                  <span className="text-xs font-medium text-rose-600">{errorMsg}</span>
                ) : displayResult ? (
                  <span className="text-base font-bold font-mono text-emerald-700">
                    = {displayResult}
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400">
                    Press Enter or = • Supports comb(n,r), perm(n,r), ln, log, log(b,x)
                  </span>
                )}
                {ans !== 0 && (
                  <span className="text-[11px] font-mono text-slate-500">Ans = {formatResult(ans)}</span>
                )}
              </div>
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-5 gap-1.5">
              {KEYPAD_ROWS.flat().map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => setExpr((prev) => prev + btn.insert)}
                  className={`rounded-lg py-2 text-xs font-semibold border transition cursor-pointer ${
                    btn.kind === 'fn'
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100'
                      : btn.kind === 'op'
                      ? 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
                      : 'bg-white text-slate-900 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Bottom Controls */}
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => {
                  setExpr('');
                  setDisplayResult('');
                  setErrorMsg('');
                }}
                className="rounded-lg border border-slate-300 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setExpr((prev) => prev.slice(0, -1))}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Delete className="h-3.5 w-3.5" /> Back
              </button>
              <button
                type="button"
                onClick={handleEvaluate}
                className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 py-2 text-xs font-bold text-white hover:bg-indigo-500 cursor-pointer shadow-xs"
              >
                <Equal className="h-3.5 w-3.5" /> Calculate
              </button>
            </div>

            {/* Recent History */}
            {history.length > 0 && (
              <div className="border-t border-slate-100 pt-2.5 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Recent (click to reuse)
                </div>
                {history.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setExpr(item.expr)}
                    className="w-full flex items-center justify-between rounded-md px-2 py-1 text-left font-mono text-xs text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <span className="truncate">{item.expr}</span>
                    <span className="font-semibold text-indigo-700 ml-2 shrink-0">
                      = {item.result}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 space-y-3">
            <p className="text-xs text-slate-600">
              Type into any base below to convert instantly—great for checking Section 02 practice problems!
            </p>
            <div className="space-y-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Decimal (Base 10)
                </label>
                <input
                  type="text"
                  value={decInput}
                  onChange={(e) => handleBaseChange(10, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Binary (Base 2)
                </label>
                <input
                  type="text"
                  value={binInput}
                  onChange={(e) => handleBaseChange(2, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Octal (Base 8)
                </label>
                <input
                  type="text"
                  value={octInput}
                  onChange={(e) => handleBaseChange(8, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Hexadecimal (Base 16)
                </label>
                <input
                  type="text"
                  value={hexInput}
                  onChange={(e) => handleBaseChange(16, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              {baseError && <div className="text-xs font-medium text-rose-600">{baseError}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
