import React from 'react';
import { ShieldAlert, Zap } from 'lucide-react';
import { MathText } from './MathText';

interface CheatBlock {
  title: string;
  color: string;
  badgeColor: string;
  body: string;
}

const CHEAT_BLOCKS: CheatBlock[] = [
  {
    title: '01 · Functions & Logs',
    color: 'border-indigo-200 bg-indigo-50/40',
    badgeColor: 'text-indigo-800',
    body:
      '- **3 Domain Breaks:** bottom $= 0$ (check BOTH $\\pm$ roots like $x^2-9=0$), inside $\\sqrt{\\phantom{x}} < 0$, inside $\\log \\le 0$.\n' +
      '- **Log = Missing Power:** $\\log_b(x) = y \\iff b^y = x$. Remember $\\log(1) = 0$, $\\log_b(b) = 1$.\n' +
      '- **Calculator Change of Base:** $\\log_a(x) = \\frac{\\ln x}{\\ln a}$.\n' +
      '- **Log Rules:** $\\log(xy) = \\log x + \\log y$, $\\log(x/y) = \\log x - \\log y$, $\\log(x^r) = r\\log x$.',
  },
  {
    title: '02 · Binary, Octal & Hex',
    color: 'border-sky-200 bg-sky-50/40',
    badgeColor: 'text-sky-800',
    body:
      '- **Powers of 2:** $2^0\\dots 2^{10} = 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024$.\n' +
      '- **Hex Letters:** `A=10, B=11, C=12, D=13, E=14, F=15`.\n' +
      '- **Bin ↔ Hex:** chop **4 bits from RIGHT** (weights `8,4,2,1`). Octal = **3 bits** (`4,2,1`).\n' +
      '- **Entropy:** $H(X) = -\\sum p_i \\log_2 p_i$ bits.',
  },
  {
    title: '03 · Set Theory & Tables',
    color: 'border-teal-200 bg-teal-50/40',
    badgeColor: 'text-teal-800',
    body:
      '- **Union (no double-count):** $|A \\cup B| = |A| + |B| - |A \\cap B|$.\n' +
      '- **Subsets & Pairs:** $|\\mathcal{P}(A)| = 2^{|A|}$, $|A \\times B| = |A|\\cdot |B|$.\n' +
      '- **De Morgan:** $(A \\cup B)^c = A^c \\cap B^c$, $(A \\cap B)^c = A^c \\cup B^c$.\n' +
      '- **Membership Table:** $X - Y = 1$ ONLY when $X=1$ and $Y=0$. Read column **top→bottom**.',
  },
  {
    title: '04–05 · Counting, Prob & Bayes',
    color: 'border-amber-200 bg-amber-50/40',
    badgeColor: 'text-amber-800',
    body:
      '- **Pick Counting Formula:** Repeats + Order: $n^r$ | No repeats + Order: $\\frac{n!}{(n-r)!}$ | No repeats, No order: $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$.\n' +
      '- **"At Least One":** $1 - P(\\text{ALL fail})$. Never just add!\n' +
      '- **Given ($\\mid$):** $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ ($B$ = denominator!).\n' +
      '- **Bayes:** Pretend **100 or 1,000 people**, fill counts: $\\frac{\\text{want and } +}{\\text{all } +}$.',
  },
  {
    title: '06 · Statistics (Sorted!)',
    color: 'border-emerald-200 bg-emerald-50/40',
    badgeColor: 'text-emerald-800',
    body:
      '- **ALWAYS SORT FIRST** before Median, $Q_1$, or $Q_3$!\n' +
      '- **Sample Variance:** $s^2 = \\frac{\\sum(x_i - \\bar{x})^2}{n - 1}$, $s = \\sqrt{s^2}$. **Python trap:** `np.std/var` uses `n` unless `ddof=1`!\n' +
      '- **Relative Spread:** $CV = \\frac{s}{\\bar{x}}\\times 100\\%$.\n' +
      '- **Outliers:** $IQR = Q_3 - Q_1$. Outside $[Q_1 - 1.5\\cdot IQR,\\; Q_3 + 1.5\\cdot IQR]$ = outlier.',
  },
  {
    title: '07–09 · Matrices & Vectors',
    color: 'border-purple-200 bg-purple-50/40',
    badgeColor: 'text-purple-800',
    body:
      '- **EF vs RREF vs Neither:** Zero rows bottom + pivots step right + zeros below = EF. Pivots `=1` + zeros ABOVE too = RREF.\n' +
      '- **Solutions:** `[0..0 | nonzero]` = **No sol** | Every var has pivot = **Unique** | Missing pivot = **Free var (Infinite)**.\n' +
      '- **Dependent Shortcuts:** contains $\\mathbf{0}$, scalar multiple, OR more vectors than height ($p > n$).\n' +
      '- **2×2 Inverse:** $\\det = ad-bc$. $A^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}$ ($\\det=0 \\implies$ singular!). `M[row,col]` starts at `0`!',
  },
  {
    title: '10 · Derivatives & Limits',
    color: 'border-rose-200 bg-rose-50/40',
    badgeColor: 'text-rose-800',
    body:
      '- **Rewrite first:** $\\frac{1}{x^n}=x^{-n}$, $\\sqrt[n]{x}=x^{1/n}$, constant $\\to 0$.\n' +
      '- **Product:** $(fg)\' = f\'g + fg\'$ | **Quotient:** $\\frac{u\'v - uv\'}{v^2}$ (plug numbers in BEFORE expanding!).\n' +
      '- **Chain:** $(e^u)\'=e^u u\'$, $(\\ln u)\'=\\frac{u\'}{u}$, $(u^n)\'=n u^{n-1} u\'$, $(\\sin(kx))\'=k\\cos(kx)$, $(\\cos(kx))\'=-k\\sin(kx)$.\n' +
      '- **0/0 Limits (L’Hôpital):** differentiate TOP and BOTTOM separately: $\\lim \\frac{f\'(x)}{g\'(x)}$.',
  },
  {
    title: '11 · Partials & Gradients',
    color: 'border-blue-200 bg-blue-50/40',
    badgeColor: 'text-blue-800',
    body:
      '- **Partial $\\frac{\\partial f}{\\partial x}$:** Freeze every $y$ like the number `5`! Pure-$y$ terms $\\to 0$. Term $4xy \\to 4y$.\n' +
      '- **Gradient Vector:** $\\nabla f(x, y) = \\langle f_x, f_y \\rangle$ $\\to$ points in direction of **steepest increase (uphill)**.\n' +
      '- **1D Test:** $f\'=0$ then $f\'\'<0$ Max ($\\cap$), $f\'\'>0$ Min ($\\cup$).\n' +
      '- **2D Test ($f_x=f_y=0$):** $D = f_{xx}f_{yy}-f_{xy}^2$: $D<0$ **Saddle**, $D>0$ & $f_{xx}>0$ **Min**, $f_{xx}<0$ **Max**.\n' +
      '- **Gradient Descent:** $\\mathbf{w}_{\\text{new}} = \\mathbf{w} - \\eta\\nabla L(\\mathbf{w})$.',
  },
];

export const ExamCheatSummary: React.FC = () => {
  return (
    <section
      id="notes-cheat-sheet"
      className="rounded-2xl border-2 border-indigo-300 bg-white p-4 sm:p-6 shadow-xs space-y-4 scroll-mt-20"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 print-avoid-break">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-800 border border-indigo-200 mb-1">
            <Zap className="h-3.5 w-3.5 text-indigo-600" />
            Page-1 Quick Rescue Cheat Sheet
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Everything You Need at a Glance (All 12 Sessions)
          </h2>
        </div>
        <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-900 flex items-center gap-1.5">
          <ShieldAlert className="h-3.5 w-3.5 text-amber-600 shrink-0" />
          WiseFlow: Dot decimals (0.23) • Simplify fractions • Don’t re-type pre-printed − / ± / 0.
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {CHEAT_BLOCKS.map((block) => (
          <div
            key={block.title}
            className={`rounded-xl border p-3.5 text-xs leading-relaxed print-avoid-break ${block.color}`}
          >
            <div className={`text-xs font-extrabold uppercase tracking-wider mb-1 ${block.badgeColor}`}>
              {block.title}
            </div>
            <MathText text={block.body} className="text-xs text-slate-800" />
          </div>
        ))}
      </div>
    </section>
  );
};
