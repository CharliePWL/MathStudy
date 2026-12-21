import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Binary,
  Calculator,
  CheckCircle2,
  Compass,
  Dice5,
  Divide,
  FunctionSquare,
  Lightbulb,
  Sparkles,
} from 'lucide-react';

export interface CalculatorGuideViewProps {
  onOpenCalculator?: () => void;
}

interface KeyHighlightInfo {
  id: string;
  keyLabel: string;
  secondLabel?: string;
  zone: string;
  colorClass: string;
  sessions: string;
  pressSequence: string[];
  summary: string;
  examplePrompt: string;
  exampleResult: string;
}

const KEY_HIGHLIGHTS: KeyHighlightInfo[] = [
  {
    id: '2nd',
    keyLabel: '2nd',
    zone: 'Top-left cyan modifier',
    colorClass: 'bg-sky-500 text-white border-sky-600',
    sessions: 'All Sessions (01–12)',
    pressSequence: ['2nd', 'any key with cyan label above it'],
    summary:
      'Activates the cyan secondary function printed directly above every key (such as √, eˣ, 10ˣ, stat-reg, d/dx, and Ans). An indicator appears at the top-left of the LCD.',
    examplePrompt: 'Square root of 400 / 4',
    exampleResult: '[2nd] → [x²] (√) → 400 ÷ 4 → [enter] = 10',
  },
  {
    id: 'mode',
    keyLabel: 'mode',
    secondLabel: 'quit',
    zone: 'Top-left below 2nd',
    colorClass: 'bg-slate-800 text-white border-slate-900',
    sessions: 'Sessions 10–11 (Trig Calculus)',
    pressSequence: ['mode', 'Select DEG or RAD', 'enter'],
    summary:
      'Switches angle units between DEG and RAD, and number formatting between NORM and SCI. Press [2nd] [mode] (quit) from any menu to jump cleanly back to the calculation screen.',
    examplePrompt: 'Verify RAD mode before differentiating sin(x)',
    exampleResult: 'LCD top bar must show RAD (never DEG in calculus!)',
  },
  {
    id: 'log',
    keyLabel: 'logₐ□',
    secondLabel: '10ˣ / eˣ',
    zone: 'Upper function block',
    colorClass: 'bg-indigo-600 text-white border-indigo-700',
    sessions: 'Session 01 & Session 06 (Entropy)',
    pressSequence: ['logₐ□', 'type base', '▶', 'type argument', 'enter'],
    summary:
      'Opens an arbitrary-base logarithm template logₐ(□) directly on the MathPrint screen — no manual change-of-base formula needed!',
    examplePrompt: 'Compute log₂(64) or log₃(81)',
    exampleResult: '[logₐ□] → 2 [▶] 64 [enter] = 6',
  },
  {
    id: 'frac',
    keyLabel: 'n/d & ◄►',
    secondLabel: 'u n/d / f◄►d',
    zone: 'Fraction & toggle keys',
    colorClass: 'bg-emerald-600 text-white border-emerald-700',
    sessions: 'Sessions 01, 04, 05, 08',
    pressSequence: ['5', 'n/d', '137', 'enter', '◄►'],
    summary:
      '[n/d] builds stacked MathPrint fractions. [◄►] (f◄►d) flips any rational answer back and forth between an exact simplified fraction and a decimal.',
    examplePrompt: 'Convert 0.375 to simplified fraction',
    exampleResult: '0.375 [enter] → [◄►] displays 3/8',
  },
  {
    id: 'prb',
    keyLabel: 'prb',
    secondLabel: 'nPr / nCr / !',
    zone: 'Top-left nav cluster',
    colorClass: 'bg-purple-600 text-white border-purple-700',
    sessions: 'Session 04 (Combinatorics & Odds)',
    pressSequence: ['12', 'prb', '2: nCr', '2', 'enter'],
    summary:
      'Opens the Probability menu: 1: nPr (ordered permutations), 2: nCr (unordered combinations), and 3: ! (factorial). Type n first, pick nCr/nPr, then type r.',
    examplePrompt: 'Board committee: 15×14×13 × C(12, 2)',
    exampleResult: '15 × 14 × 13 × 12 [prb] → nCr → 2 = 180,180',
  },
  {
    id: 'data',
    keyLabel: 'data',
    secondLabel: 'stat-reg',
    zone: 'Top-left nav cluster',
    colorClass: 'bg-amber-600 text-white border-amber-700',
    sessions: 'Session 06 (Descriptive Statistics)',
    pressSequence: ['data', 'enter numbers in L1', '2nd', 'data (stat-reg)', '1-Var Stats'],
    summary:
      'Opens list L1 to type your dataset, then [2nd] [data] computes n, x̄, sample SD sx (ddof=1), population SD σx (ddof=0), Q1, Med, and Q3 in one shot.',
    examplePrompt: 'Dataset [12, 15, 18, 20, 22, 25]',
    exampleResult: 'x̄ = 18.67 • sx = 4.719 • σx = 4.308 • Med = 19',
  },
  {
    id: 'ddx',
    keyLabel: 'table',
    secondLabel: 'd/dx',
    zone: 'Upper function block',
    colorClass: 'bg-rose-600 text-white border-rose-700',
    sessions: 'Session 10 (Derivatives Check)',
    pressSequence: ['2nd', 'table (d/dx)', 'type f(x)', '▶', 'type x = a', 'enter'],
    summary:
      '[table] generates an x / f(x) table. [2nd] [table] launches numeric derivative d/dx(f(x))|ₓ₌ₐ so you can verify your hand-computed slope at a point.',
    examplePrompt: "Check f'(2) for f(x) = x³ − 4x",
    exampleResult: 'd/dx(x^3 − 4x, x=2) = 8 (matches 3(2)² − 4 = 8)',
  },
];

const KeyCap: React.FC<{
  children: React.ReactNode;
  variant?: 'default' | '2nd' | 'op' | 'num';
}> = ({ children, variant = 'default' }) => {
  const cls =
    variant === '2nd'
      ? 'bg-sky-500 text-white border-sky-700'
      : variant === 'op'
      ? 'bg-slate-200 text-slate-900 border-slate-400'
      : variant === 'num'
      ? 'bg-white text-slate-900 border-slate-300'
      : 'bg-slate-800 text-slate-100 border-slate-950';
  return (
    <kbd
      className={`inline-flex items-center rounded-md border border-b-2 px-2 py-0.5 font-mono text-xs font-bold shadow-2xs ${cls}`}
    >
      {children}
    </kbd>
  );
};

export const CalculatorGuideView: React.FC<CalculatorGuideViewProps> = ({
  onOpenCalculator,
}) => {
  const [selectedKeyId, setSelectedKeyId] = useState<string>('data');
  const activeKey =
    KEY_HIGHLIGHTS.find((k) => k.id === selectedKeyId) ?? KEY_HIGHLIGHTS[0];

  const renderMapButton = (
    id: string,
    primary: string,
    secondary?: string,
    accent?: '2nd' | 'dark'
  ) => {
    const selected = selectedKeyId === id;
    return (
      <button
        type="button"
        onClick={() => setSelectedKeyId(id)}
        className={`group flex flex-col items-center rounded-lg p-1 transition cursor-pointer ${
          selected
            ? 'ring-2 ring-sky-400 bg-sky-500/20'
            : 'hover:bg-slate-700/60'
        }`}
      >
        <span className="text-[9px] font-semibold text-sky-300 leading-tight h-3">
          {secondary ?? '\u00A0'}
        </span>
        <span
          className={`w-full rounded-md border border-b-2 px-1.5 py-1.5 text-[11px] font-bold text-center transition ${
            accent === '2nd'
              ? 'bg-sky-500 text-white border-sky-700'
              : 'bg-slate-700 text-slate-100 border-slate-900 group-hover:bg-slate-600'
          }`}
        >
          {primary}
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-sky-50/40 to-indigo-50/60 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 border border-sky-200">
              <Calculator className="h-3.5 w-3.5" />
              MSE1 Exam Calculator Playbook • TI-30X Pro MathPrint™
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Master the TI-30X Pro MathPrint for MSE1
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              The TI-30X Pro MathPrint is your fastest safeguard against algebra, combinatorics,
              quartile, and derivative mistakes on the exam. Learn the exact button sequences for
              each MSE1 topic and test them live in the simulator.
            </p>
          </div>

          {onOpenCalculator && (
            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500 transition cursor-pointer shrink-0"
            >
              <Calculator className="h-4 w-4" />
              Launch TI-30X Pro Simulator
            </button>
          )}
        </div>

        {/* Quick Topic Jump Pills */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-indigo-100 pt-4">
          {[
            { href: '#keymap', label: 'Key Map' },
            { href: '#s01', label: 'S01: Logs & Fractions' },
            { href: '#s02', label: 'S02: Binary & Hex' },
            { href: '#s04', label: 'S04: nCr / nPr / !' },
            { href: '#s06', label: 'S06: 1-Var Stats (sx vs σx)' },
            { href: '#s10', label: 'S10: d/dx Check' },
            { href: '#traps', label: 'Exam Traps' },
          ].map((pill) => (
            <a
              key={pill.href}
              href={pill.href}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition"
            >
              {pill.label}
            </a>
          ))}
        </div>
      </div>

      {/* 1. Interactive TI-30X Pro Key Map */}
      <section
        id="keymap"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Compass className="h-5 w-5 text-indigo-600" />
              1. Interactive TI-30X Pro Key Map
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Click any highlighted key on the faceplate below to see its <span className="font-semibold text-sky-700">2nd</span> function and MSE1 shortcut.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Cyan labels above keys = press <KeyCap variant="2nd">2nd</KeyCap> first
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Interactive Faceplate Mini-Diagram */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-white shadow-md space-y-3">
            <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-300">
              <span>TI-30X PRO</span>
              <span className="italic text-sky-400">MathPrint™</span>
            </div>

            {/* Mini LCD */}
            <div className="rounded-lg border border-slate-700 bg-[#cfd9c6] px-3 py-2 font-mono text-[11px] text-[#132015]">
              <div className="flex justify-between text-[9px] font-bold opacity-75 border-b border-[#b0bda5] pb-1 mb-1">
                <span>2nd &nbsp; RAD &nbsp; NORM</span>
                <span>MATHPRINT</span>
              </div>
              <div className="truncate font-bold">{activeKey.examplePrompt}</div>
              <div className="text-right font-extrabold text-[11px] mt-0.5">
                {activeKey.keyLabel}
              </div>
            </div>

            {/* Highlighted Keys Grid */}
            <div className="grid grid-cols-4 gap-1.5">
              {renderMapButton('2nd', '2nd', 'modifier', '2nd')}
              {renderMapButton('mode', 'mode', 'quit')}
              {renderMapButton('prb', 'prb', 'mod')}
              {renderMapButton('data', 'data', 'stat-reg')}
              {renderMapButton('frac', 'n/d', 'u n/d')}
              {renderMapButton('log', 'logₐ□', '10ˣ / eˣ')}
              {renderMapButton('ddx', 'table', 'd/dx')}
              {renderMapButton('frac', '◄►', 'f◄►d')}
            </div>

            <div className="text-[11px] text-slate-400 text-center pt-1">
              Click any key above to inspect its exam workflow
            </div>
          </div>

          {/* Selected Key Inspector Card */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded-lg border px-3 py-1 font-mono text-sm font-bold ${activeKey.colorClass}`}
                >
                  {activeKey.keyLabel}
                </span>
                {activeKey.secondLabel && (
                  <span className="rounded-md bg-sky-100 border border-sky-200 px-2 py-0.5 text-xs font-semibold text-sky-800">
                    2nd: {activeKey.secondLabel}
                  </span>
                )}
              </div>
              <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                {activeKey.sessions}
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{activeKey.summary}</p>

            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Button Sequence
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {activeKey.pressSequence.map((step, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <ArrowRight className="h-3.5 w-3.5 text-slate-400" />}
                    <KeyCap variant={step === '2nd' ? '2nd' : 'default'}>{step}</KeyCap>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1">
              <div className="text-xs font-bold text-slate-500">Example Check</div>
              <div className="text-sm font-semibold text-slate-900">
                {activeKey.examplePrompt}
              </div>
              <div className="font-mono text-xs text-emerald-700 font-semibold">
                {activeKey.exampleResult}
              </div>
            </div>

            {onOpenCalculator && (
              <button
                type="button"
                onClick={onOpenCalculator}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-500 cursor-pointer"
              >
                Try [{activeKey.keyLabel}] in the TI-30X Pro Simulator
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Session Playbooks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 2. Session 01: Logs & Fractions */}
        <section
          id="s01"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
              <Divide className="h-3.5 w-3.5" /> Session 01
            </span>
            <span className="text-xs font-medium text-slate-500">Logs, Fractions &amp; Checking</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Arbitrary-Base Logs &amp; Stacked Fractions
          </h3>
          <p className="text-sm text-slate-600">
            On the TI-30X Pro, you never have to memorize change-of-base to evaluate a log like{' '}
            <code className="font-mono bg-slate-100 px-1 rounded">log₂(64)</code> or{' '}
            <code className="font-mono bg-slate-100 px-1 rounded">log₅(125)</code>.
          </p>

          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
              <div className="font-bold text-slate-900">A. Arbitrary-Base Log: log₂(64)</div>
              <div className="flex flex-wrap items-center gap-1.5">
                <KeyCap>logₐ□</KeyCap>
                <ArrowRight className="h-3 w-3 text-slate-400" />
                <KeyCap variant="num">2</KeyCap>
                <ArrowRight className="h-3 w-3 text-slate-400" />
                <KeyCap variant="op">▶</KeyCap>
                <ArrowRight className="h-3 w-3 text-slate-400" />
                <KeyCap variant="num">64</KeyCap>
                <ArrowRight className="h-3 w-3 text-slate-400" />
                <KeyCap variant="op">enter</KeyCap>
                <span className="font-mono font-bold text-emerald-700 ml-1">= 6</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
              <div className="font-bold text-slate-900">
                B. Stack Fractions &amp; Flip Exact ↔ Decimal
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <KeyCap variant="num">3</KeyCap>
                <KeyCap>n/d</KeyCap>
                <KeyCap variant="num">8</KeyCap>
                <KeyCap variant="op">enter</KeyCap>
                <ArrowRight className="h-3 w-3 text-slate-400" />
                <KeyCap>◄►</KeyCap>
                <span className="font-mono font-bold text-emerald-700 ml-1">3/8 ◄► 0.375</span>
              </div>
              <p className="text-xs text-slate-600 pt-0.5">
                Solving equations? Plug your final <code className="font-mono">x</code> back into
                both sides of the original equation to confirm LHS = RHS before moving on!
              </p>
            </div>
          </div>
        </section>

        {/* 3. Session 02: Binary / Hex Checks */}
        <section
          id="s02"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
              <Binary className="h-3.5 w-3.5" /> Session 02
            </span>
            <span className="text-xs font-medium text-slate-500">Binary &amp; Hex Verification</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Fast Powers of 2 &amp; Mod-16 Remainders
          </h3>
          <p className="text-sm text-slate-600">
            Verify binary positional sums and repeated division remainders without arithmetic slips.
          </p>

          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
              <div className="font-bold text-slate-900">
                A. Check Binary Expansion Quickly
              </div>
              <p className="text-xs text-slate-600">
                Type <code className="font-mono text-indigo-700">2^8 + 2^6 + 2^2 + 1</code> using{' '}
                <KeyCap>^</KeyCap> to verify <code className="font-mono">101000101₂ = 325₁₀</code>.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5">
              <div className="font-bold text-slate-900">
                B. Find Remainder mod 16 (Decimal → Hex)
              </div>
              <div className="space-y-1 text-xs text-slate-700">
                <div>
                  1. Divide: <KeyCap variant="num">429</KeyCap> <KeyCap variant="op">÷</KeyCap>{' '}
                  <KeyCap variant="num">16</KeyCap> <KeyCap variant="op">enter</KeyCap> →{' '}
                  <span className="font-mono font-bold">26.8125</span> (quotient = 26)
                </div>
                <div>
                  2. Strip integer part: <KeyCap variant="op">−</KeyCap>{' '}
                  <KeyCap variant="num">26</KeyCap> <KeyCap variant="op">enter</KeyCap> →{' '}
                  <span className="font-mono font-bold">0.8125</span>
                </div>
                <div>
                  3. Multiply back: <KeyCap variant="op">×</KeyCap>{' '}
                  <KeyCap variant="num">16</KeyCap> <KeyCap variant="op">enter</KeyCap> →{' '}
                  <span className="font-mono font-bold text-emerald-700">13 (D₁₆)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Session 04: Combinatorics & Odds */}
        <section
          id="s04"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 border border-purple-200 px-2.5 py-0.5 text-xs font-bold text-purple-700">
              <Dice5 className="h-3.5 w-3.5" /> Session 04
            </span>
            <span className="text-xs font-medium text-slate-500">Combinatorics &amp; Probability</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Using [prb] for nCr, nPr, and Factorials
          </h3>
          <p className="text-sm text-slate-600">
            MSE1 committee and card problems combine ordered roles (<code className="font-mono">nPr</code>) with unordered seats (<code className="font-mono">nCr</code>).
          </p>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
            <div className="text-xs font-bold text-slate-900">
              Worked Example: 3 Officer Roles + 2 Equal Seats from 15 People
            </div>
            <div className="font-mono text-xs text-slate-700">
              Formula: 15 × 14 × 13 × C(12, 2)
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <KeyCap variant="num">15</KeyCap>
              <KeyCap variant="op">×</KeyCap>
              <KeyCap variant="num">14</KeyCap>
              <KeyCap variant="op">×</KeyCap>
              <KeyCap variant="num">13</KeyCap>
              <KeyCap variant="op">×</KeyCap>
              <KeyCap variant="num">12</KeyCap>
              <KeyCap>prb</KeyCap>
              <KeyCap>2: nCr</KeyCap>
              <KeyCap variant="num">2</KeyCap>
              <KeyCap variant="op">enter</KeyCap>
              <span className="font-mono font-bold text-emerald-700 ml-1">= 180,180</span>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 flex gap-2">
            <Lightbulb className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Watch for Scientific Notation:</strong> Tiny probabilities display as{' '}
              <code className="font-mono font-bold">1.45E-4</code> or{' '}
              <code className="font-mono font-bold">1.45×10⁻⁴</code>, which means{' '}
              <code className="font-mono">0.000145</code> — never write <code className="font-mono">1.45</code>!
            </div>
          </div>
        </section>

        {/* 5. Session 10: Derivatives Sanity Check */}
        <section
          id="s10"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-xs font-bold text-rose-700">
              <FunctionSquare className="h-3.5 w-3.5" /> Session 10
            </span>
            <span className="text-xs font-medium text-slate-500">Calculus Verification</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Numeric Derivative Sanity Check ([2nd] [d/dx])
          </h3>
          <p className="text-sm text-slate-600">
            Check any Product, Quotient, or Chain Rule derivative in seconds by evaluating the slope
            at a test point like <code className="font-mono">x = 2</code>.
          </p>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
            <div className="text-xs font-bold text-slate-900">
              Verify f&apos;(2) for f(x) = (x² + 1) · eˣ
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <KeyCap variant="2nd">2nd</KeyCap>
              <ArrowRight className="h-3 w-3 text-slate-400" />
              <KeyCap>table (d/dx)</KeyCap>
              <ArrowRight className="h-3 w-3 text-slate-400" />
              <span className="font-mono text-xs bg-white border border-slate-200 rounded px-2 py-0.5">
                (x²+1)*e^x
              </span>
              <ArrowRight className="h-3 w-3 text-slate-400" />
              <span className="font-mono text-xs bg-white border border-slate-200 rounded px-2 py-0.5">
                x = 2
              </span>
              <KeyCap variant="op">enter</KeyCap>
            </div>
            <div className="text-xs font-mono text-emerald-700 font-semibold">
              Calculator gives 66.5015... — check that your hand formula 9·e² gives the same!
            </div>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-950 flex gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong>Exam PDF Rule:</strong> <code className="font-mono">d/dx</code> only gives a
              number at one point. Always write out the full symbolic derivative steps on your exam
              paper!
            </div>
          </div>
        </section>
      </div>

      {/* 6. Session 06: Statistics Lifesaver (Full-width featured card) */}
      <section
        id="s06"
        className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-white via-amber-50/30 to-emerald-50/30 p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs font-bold text-amber-900">
              <BarChart3 className="h-3.5 w-3.5" /> Session 06 Lifesaver
            </span>
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              Huge Exam Time-Saver
            </span>
          </div>
          {onOpenCalculator && (
            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-50 cursor-pointer"
            >
              Test 1-Var Stats in Simulator →
            </button>
          )}
        </div>

        <h2 className="text-xl font-bold text-slate-900">
          One-Shot Descriptive Stats with [data] + [2nd] [stat-reg]
        </h2>
        <p className="text-sm text-slate-700">
          Instead of sorting 12 numbers by hand and computing squared deviations manually, enter the
          list once into <code className="font-mono font-bold">L1</code> and let{' '}
          <code className="font-mono font-bold">1-Var Stats</code> compute everything automatically.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
            <div className="text-xs font-bold text-indigo-700">Step 1: Enter List L1</div>
            <div className="flex flex-wrap items-center gap-1">
              <KeyCap>data</KeyCap>
              <span className="text-xs text-slate-600">(press again → ClrList to clear old data)</span>
            </div>
            <p className="text-xs text-slate-600">
              Type each number followed by <KeyCap variant="op">enter</KeyCap> or <KeyCap>▼</KeyCap>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
            <div className="text-xs font-bold text-indigo-700">Step 2: Run 1-Var Stats</div>
            <div className="flex flex-wrap items-center gap-1">
              <KeyCap variant="2nd">2nd</KeyCap>
              <ArrowRight className="h-3 w-3 text-slate-400" />
              <KeyCap>data (stat-reg)</KeyCap>
              <ArrowRight className="h-3 w-3 text-slate-400" />
              <KeyCap variant="op">1-Var Stats</KeyCap>
            </div>
            <p className="text-xs text-slate-600">
              Choose <code className="font-mono">DATA: L1</code>, <code className="font-mono">FRQ: 1</code>, then <code className="font-mono">CALC</code>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
            <div className="text-xs font-bold text-indigo-700">Step 3: Read Quartiles</div>
            <p className="text-xs text-slate-600">
              Scroll down with <KeyCap>▼</KeyCap> to read <code className="font-mono font-bold">minX</code>,{' '}
              <code className="font-mono font-bold">Q1</code>, <code className="font-mono font-bold">Med</code>,{' '}
              <code className="font-mono font-bold">Q3</code>, <code className="font-mono font-bold">maxX</code>.
              Then <code className="font-mono font-bold">IQR = Q3 − Q1</code>!
            </p>
          </div>
        </div>

        {/* sx vs sigmaX comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50/70 p-4 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-base font-extrabold text-emerald-900">
                sx (Sample SD)
              </span>
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                ddof = 1 (n − 1)
              </span>
            </div>
            <p className="text-xs text-emerald-950 leading-relaxed">
              Divides by <strong>n − 1</strong>. Use <code className="font-mono font-bold">sx</code>{' '}
              for <strong>sample standard deviation</strong>, sample variance{' '}
              <code className="font-mono">sx²</code>, and matching <strong>pandas</strong>{' '}
              <code className="font-mono">.std()</code>.
            </p>
          </div>

          <div className="rounded-xl border-2 border-indigo-300 bg-indigo-50/70 p-4 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-base font-extrabold text-indigo-900">
                σx (Population SD)
              </span>
              <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
                ddof = 0 (n)
              </span>
            </div>
            <p className="text-xs text-indigo-950 leading-relaxed">
              Divides by <strong>n</strong>. Use <code className="font-mono font-bold">σx</code>{' '}
              when the problem states the entire population is given, or when matching{' '}
              <strong>NumPy</strong> <code className="font-mono">np.std(arr)</code>!
            </p>
          </div>
        </div>
      </section>

      {/* 7. Classic TI-30X Pro Exam Traps */}
      <section
        id="traps"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
      >
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          Classic TI-30X Pro Exam Traps to Avoid
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            {
              title: 'Trap 1: DEG instead of RAD in Calculus',
              body: 'Always glance at the top of the LCD before Session 10–11 trig derivatives. In DEG mode, d/dx(sin(x)) at x=0 gives 0.01745 instead of 1!',
              fix: 'Press [mode] → switch to RAD whenever doing calculus.',
            },
            {
              title: 'Trap 2: Negative (-) vs Subtract (−)',
              body: 'Pressing the grey subtract key (−) for a negative exponent like 2^(−3) or negative number (−5)² triggers a SYNTAX ERROR or subtracts from Ans.',
              fix: 'Always use the white [(-)] key next to [.] for negative signs.',
            },
            {
              title: 'Trap 3: Rounding Intermediate Numbers',
              body: 'Rounding a step to 0.67 and re-typing it makes final answers drift past WiseFlow decimal tolerances.',
              fix: 'Keep full precision with [2nd] [(-)] (Ans) or exact fractions via [◄►].',
            },
            {
              title: 'Trap 4: Leftover Numbers in L1',
              body: 'Forgetting to clear L1 from an earlier question silently adds extra numbers to your next 1-Var Stats calculation!',
              fix: 'Always run [data] → ClrList before entering a fresh dataset.',
            },
          ].map((trap) => (
            <div
              key={trap.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5"
            >
              <div className="font-bold text-sm text-slate-900">{trap.title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{trap.body}</p>
              <div className="flex items-start gap-1.5 pt-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{trap.fix}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        {onOpenCalculator && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 mt-2">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-indigo-950">
              <Sparkles className="h-4 w-4 text-indigo-600 shrink-0" />
              Ready to practice these shortcuts on real MSE1 numbers?
            </div>
            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-indigo-500 transition cursor-pointer"
            >
              <Calculator className="h-4 w-4" />
              Launch TI-30X Pro Simulator
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
