import React from 'react';
import { AlertCircle, CheckCircle2, Grid, HelpCircle, XCircle } from 'lucide-react';
import { KatexBlock, MathText } from './MathText';

interface MatrixGuideCard {
  badge: string;
  title: string;
  summary: string;
  points: string[];
  latex: string;
  caption: string;
  tone: 'sky' | 'emerald' | 'rose' | 'indigo';
  icon: 'check' | 'x' | 'info' | 'help';
}

const TONE_CLASSES: Record<
  MatrixGuideCard['tone'],
  { card: string; badge: string; box: string; icon: string }
> = {
  sky: {
    card: 'border-sky-200 bg-sky-50/40',
    badge: 'bg-sky-100 text-sky-800 border-sky-200',
    box: 'border-sky-200/80 bg-white',
    icon: 'text-sky-600',
  },
  emerald: {
    card: 'border-emerald-200 bg-emerald-50/40',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    box: 'border-emerald-200/80 bg-white',
    icon: 'text-emerald-600',
  },
  rose: {
    card: 'border-rose-200 bg-rose-50/40',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    box: 'border-rose-200/80 bg-white',
    icon: 'text-rose-600',
  },
  indigo: {
    card: 'border-indigo-200 bg-indigo-50/40',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    box: 'border-indigo-200/80 bg-white',
    icon: 'text-indigo-600',
  },
};

const FORM_CARDS: MatrixGuideCard[] = [
  {
    badge: 'Echelon Form (EF)',
    title: 'The Basic Staircase',
    summary:
      'Think of a staircase going down and to the right, with ONLY zeros underneath each step.',
    points: [
      'Any all-zero rows sit at the very bottom.',
      'Each row’s first nonzero number (its **pivot**) sits strictly to the **right** of the pivot above it.',
      'Every number **below** a pivot is `0`. (Numbers *above* a pivot do NOT have to be `0`, and pivots don’t have to be `1`.)',
    ],
    latex: '\\begin{bmatrix} 2 & 3 & -1 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 0 \\end{bmatrix}',
    caption:
      'Pivots are `2` and `4` (stepping right), zeros are below them, and the all-zero row is at the bottom. Even with `3` sitting above `4`, it IS **Echelon Form**!',
    tone: 'sky',
    icon: 'info',
  },
  {
    badge: 'Reduced Echelon Form (RREF)',
    title: 'The Ultra-Clean Staircase',
    summary:
      'Passes every Echelon Form rule, PLUS every pivot is cleaned up to `1` and stands completely alone in its column.',
    points: [
      'Passes all 3 Echelon Form staircase rules first.',
      'Every **pivot equals `1`**.',
      'Every number **above AND below** each pivot is `0`.',
    ],
    latex: '\\begin{bmatrix} 1 & 0 & 5 \\\\ 0 & 1 & -2 \\\\ 0 & 0 & 0 \\end{bmatrix}',
    caption:
      'Pivots in columns 1 & 2 are `1` with `0`s both above and below. Column 3 has no pivot, so `5` and `-2` are totally allowed!',
    tone: 'emerald',
    icon: 'check',
  },
  {
    badge: 'Neither',
    title: 'Breaks the Staircase',
    summary:
      'If even ONE Echelon Form rule breaks, the matrix is **Neither**—you can’t skip straight to Reduced Form!',
    points: [
      'An all-zero row sitting **above** a nonzero row.',
      'A pivot lined up straight under—or to the **left** of—a higher pivot.',
      'Any nonzero number sitting **below** a pivot.',
    ],
    latex:
      '\\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 1 & 4 \\end{bmatrix} \\;\\;\\text{or}\\;\\; \\begin{bmatrix} 1 & 3 & 2 \\\\ 2 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}',
    caption:
      'Left matrix: zero row is stuck in the middle! Right matrix: `2` sits underneath the first pivot `1`. Both are **Neither**.',
    tone: 'rose',
    icon: 'x',
  },
];

const SOLUTION_CARDS: MatrixGuideCard[] = [
  {
    badge: 'No Solution',
    title: 'Inconsistent (Impossible Row)',
    summary: 'Look for a row that says zero equals a nonzero number.',
    points: [
      'All zeros on the **left** of the bar, and a **nonzero** number on the right: `[0  0  0 | 5]`.',
      'Even one impossible row anywhere means **0 solutions**—stop right there!',
    ],
    latex: '\\left[\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 0 & 0 & 5 \\end{array}\\right]',
    caption:
      'Row 2 translates to $0x_1 + 0x_2 = 5$, i.e. $0 = 5$. Since $0$ can never equal $5$, there is **no solution**.',
    tone: 'rose',
    icon: 'x',
  },
  {
    badge: 'Unique Solution',
    title: '1 Exact Answer',
    summary: 'No impossible row, and EVERY variable column has its own pivot.',
    points: [
      'No impossible `[0 ... 0 | nonzero]` row.',
      'Every column on the left of the bar has a pivot (so **0 free variables**).',
    ],
    latex: '\\left[\\begin{array}{cc|c} 1 & 0 & 4 \\\\ 0 & 1 & -2 \\end{array}\\right]',
    caption:
      'Both $x_1$ and $x_2$ have pivots, giving one single point right away: **$x_1 = 4$** and **$x_2 = -2$**.',
    tone: 'emerald',
    icon: 'check',
  },
  {
    badge: 'Infinite Solutions',
    title: 'At Least One Free Variable',
    summary: 'No impossible row, and at least one variable column has NO pivot.',
    points: [
      'No impossible row (`[0 0 0 | 0]` just means $0 = 0$, which is completely harmless!).',
      'At least one variable column has **no pivot**—that variable is **free** and can be ANY number.',
    ],
    latex:
      '\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 5 \\\\ 0 & 1 & -1 & 3 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]',
    caption:
      'Column 3 ($x_3$) has no pivot, so $x_3$ can be anything! Pick any $x_3$, and $x_1 = 5 - 2x_3$, $x_2 = 3 + x_3$ adjusts to match—**infinitely many solutions**.',
    tone: 'indigo',
    icon: 'help',
  },
];

function renderCardIcon(kind: MatrixGuideCard['icon'], className: string) {
  switch (kind) {
    case 'check':
      return <CheckCircle2 className={`h-4 w-4 ${className}`} />;
    case 'x':
      return <XCircle className={`h-4 w-4 ${className}`} />;
    case 'help':
      return <HelpCircle className={`h-4 w-4 ${className}`} />;
    default:
      return <AlertCircle className={`h-4 w-4 ${className}`} />;
  }
}

export const LinearAlgebraMatrixGuide: React.FC = () => {
  return (
    <section className="space-y-6 rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6 shadow-xs">
      {/* Section 1: Echelon, Reduced Echelon, Neither */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
            <Grid className="h-5 w-5 text-indigo-600" />
            Matrix Cheat Sheet: Echelon vs. Reduced Echelon vs. Neither
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Check Echelon rules first, then Reduced rules
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {FORM_CARDS.map((card) => {
            const styles = TONE_CLASSES[card.tone];
            return (
              <div
                key={card.badge}
                className={`flex flex-col justify-between rounded-xl border p-4 space-y-3 ${styles.card}`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${styles.badge}`}
                    >
                      {renderCardIcon(card.icon, styles.icon)}
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
                  <div className="text-xs leading-relaxed text-slate-700">
                    <MathText text={card.summary} />
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 pl-4 list-disc">
                    {card.points.map((pt, i) => (
                      <li key={i}>
                        <MathText text={pt} className="inline" />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-1">
                  <div
                    className={`overflow-x-auto rounded-lg border px-3 py-2 text-center text-slate-900 ${styles.box}`}
                  >
                    <KatexBlock latex={card.latex} display />
                  </div>
                  <div className="text-xs leading-relaxed text-slate-700">
                    <MathText text={card.caption} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: No Solution, Unique Solution, Infinite Solutions */}
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            How Many Solutions Does a Matrix Have?
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Row-reduce first, then read the left vs. right of the bar
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {SOLUTION_CARDS.map((card) => {
            const styles = TONE_CLASSES[card.tone];
            return (
              <div
                key={card.badge}
                className={`flex flex-col justify-between rounded-xl border p-4 space-y-3 ${styles.card}`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${styles.badge}`}
                    >
                      {renderCardIcon(card.icon, styles.icon)}
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{card.title}</h3>
                  <div className="text-xs leading-relaxed text-slate-700">
                    <MathText text={card.summary} />
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 pl-4 list-disc">
                    {card.points.map((pt, i) => (
                      <li key={i}>
                        <MathText text={pt} className="inline" />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-1">
                  <div
                    className={`overflow-x-auto rounded-lg border px-3 py-2 text-center text-slate-900 ${styles.box}`}
                  >
                    <KatexBlock latex={card.latex} display />
                  </div>
                  <div className="text-xs leading-relaxed text-slate-700">
                    <MathText text={card.caption} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
