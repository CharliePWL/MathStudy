import React from 'react';
import { BarChart3, CheckCircle2, Info, Scale } from 'lucide-react';
import { MathText } from './MathText';

export const StatisticsGuide: React.FC = () => {
  return (
    <section className="space-y-5 rounded-2xl border border-emerald-200 bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
          <BarChart3 className="h-5 w-5 text-emerald-600" />
          Statistics Visual Toolkit: Spread, Outliers &amp; Normal Shape
        </h2>
        <span className="text-xs font-medium text-slate-500">
          Always SORT the list first before touching Median or Quartiles!
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Card 1: Quartiles & Mild vs Extreme Fences */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
            <Scale className="h-3.5 w-3.5" />
            Mild vs. Extreme Outliers
          </div>
          <h3 className="text-sm font-bold text-slate-900">Two Different Fence Thresholds</h3>
          <div className="text-xs leading-relaxed text-slate-700">
            <MathText
              text={
                'First find $IQR = Q_3 - Q_1$ (the middle 50% width). Then compute TWO upper fences (and mirrored lower fences):\n' +
                '- **Normal zone:** $[Q_1 - 1.5\\cdot IQR,\\; Q_3 + 1.5\\cdot IQR]$\n' +
                '- **Mild outlier:** outside $1.5\\cdot IQR$, inside $3.0\\cdot IQR$\n' +
                '- **Extreme outlier:** strictly past **$Q_3 + 3.0\\cdot IQR$** (or below $Q_1 - 3.0\\cdot IQR$)!'
              }
            />
          </div>
        </div>

        {/* Card 2: Empirical Rule */}
        <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-4 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
            <Info className="h-3.5 w-3.5" />
            Empirical Rule Check
          </div>
          <h3 className="text-sm font-bold text-slate-900">When Is Data &ldquo;Normal&rdquo;?</h3>
          <div className="text-xs leading-relaxed text-slate-700">
            <MathText
              text={
                'Having Mean $\\approx$ Median is **NOT enough** on the exam! A true normal (Gaussian) dataset MUST:\n' +
                '1. Be **single-peaked** (values bunch near the center, NOT flat uniform like `105, 106, 107...`!).\n' +
                '2. Follow **68.3% / 95.4% / 99.7%** inside $\\pm 1s, \\pm 2s, \\pm 3s$.'
              }
            />
          </div>
        </div>

        {/* Card 3: ddof=1 & CV */}
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Python vs. Sample Stats
          </div>
          <h3 className="text-sm font-bold text-slate-900">The `ddof=1` &amp; CV Rules</h3>
          <div className="text-xs leading-relaxed text-slate-700">
            <MathText
              text={
                '- **Sample std/var** divides by **$n - 1$** (`ddof=1` in NumPy, default in `pandas` `.std(ddof=1)`).\n' +
                '- **Population std/var** divides by **$n$** (`np.std(x)` default).\n' +
                '- **Coefficient of Variation:** $CV = \\frac{s}{\\bar{x}} \\times 100\\%$ turns spread into a % of the average so small and huge scales can be compared!'
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};
