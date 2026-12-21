import React from 'react';
import { Compass, Flame, Layers, Lightbulb, PenTool } from 'lucide-react';
import { MathText } from './MathText';

interface CalculusRescueGuideProps {
  section?: 'all' | 's10' | 's11';
}

const RewritePowersVisual: React.FC = () => (
  <svg viewBox="0 0 540 138" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="18" fontSize="11" fontWeight="800" fill="#475569">
      STEP 0 BEFORE DIFFERENTIATING: REWRITE FRACTIONS &amp; ROOTS AS x^(power)!
    </text>
    {[
      { orig: '1 / x²', pow: 'x⁻²', deriv: '−2x⁻³', bg: '#eff6ff', st: '#3b82f6', col: '#1d4ed8', x: 14 },
      { orig: '√x', pow: 'x^(1/2)', deriv: '(1/2)x^(-1/2)', bg: '#ecfdf5', st: '#10b981', col: '#047857', x: 146 },
      { orig: '³√x', pow: 'x^(1/3)', deriv: '(1/3)x^(-2/3)', bg: '#fffbeb', st: '#f59e0b', col: '#b45309', x: 278 },
      { orig: '1 / (x·⁴√x)', pow: 'x^(-5/4)', deriv: '−(5/4)x^(-9/4)', bg: '#f5f3ff', st: '#8b5cf6', col: '#6d28d9', x: 410 },
    ].map((c) => (
      <g key={c.orig}>
        <rect x={c.x} y="28" width="118" height="96" rx="9" fill={c.bg} stroke={c.st} strokeWidth="1.6" />
        <text x={c.x + 59} y="49" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">{c.orig}</text>
        <text x={c.x + 59} y="69" textAnchor="middle" fontSize="12" fontWeight="700" fill={c.col}>= {c.pow}</text>
        <line x1={c.x + 16} y1="80" x2={c.x + 102} y2="80" stroke={c.st} strokeOpacity="0.4" />
        <text x={c.x + 59} y="97" textAnchor="middle" fontSize="9.5" fill="#64748b">derivative:</text>
        <text x={c.x + 59} y="114" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#047857">{c.deriv}</text>
      </g>
    ))}
  </svg>
);

const FreezePartialVisual: React.FC = () => (
  <svg viewBox="0 0 540 160" className="w-full max-w-xl mx-auto block select-none">
    <text x="14" y="18" fontSize="11" fontWeight="800" fill="#475569">
      THE "COVER WITH YOUR THUMB" RULE FOR f(x, y) = x²y³ − 2x³y² + 3xy − 4:
    </text>

    {/* Left: d/dx */}
    <rect x="14" y="28" width="248" height="122" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="138" y="47" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
      ∂f/∂x → FREEZE EVERY y LIKE A NUMBER!
    </text>
    <text x="26" y="70" fontSize="11.5" fill="#0f172a">• x²·(y³) → 2x · y³</text>
    <text x="26" y="90" fontSize="11.5" fill="#0f172a">• −2x³·(y²) → −6x² · y²</text>
    <text x="26" y="110" fontSize="11.5" fill="#0f172a">• (3y)·x → +3y   (just coeff of x!)</text>
    <text x="26" y="130" fontSize="11.5" fill="#dc2626">• −4 → 0   (no x at all!)</text>

    {/* Right: d/dy */}
    <rect x="278" y="28" width="248" height="122" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
    <text x="402" y="47" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#047857">
      ∂f/∂y → NOW FREEZE EVERY x!
    </text>
    <text x="290" y="70" fontSize="11.5" fill="#0f172a">• (x²)·y³ → 3x² · y²</text>
    <text x="290" y="90" fontSize="11.5" fill="#0f172a">• (−2x³)·y² → −4x³ · y</text>
    <text x="290" y="110" fontSize="11.5" fill="#0f172a">• (3x)·y → +3x   (just coeff of y!)</text>
    <text x="290" y="130" fontSize="11.5" fill="#dc2626">• −4 → 0   (no y at all!)</text>
  </svg>
);

export const CalculusRescueGuide: React.FC<CalculusRescueGuideProps> = ({ section = 'all' }) => {
  const showS10 = section === 'all' || section === 's10';
  const showS11 = section === 'all' || section === 's11';

  return (
    <section
      id="notes-calculus-rescue"
      className="space-y-6 rounded-2xl border-2 border-sky-300 bg-gradient-to-b from-sky-50/40 via-white to-emerald-50/30 p-5 sm:p-7 shadow-xs scroll-mt-20 print:bg-white print:border-slate-400"
    >
      <div className="space-y-2 border-b border-slate-200 pb-4 print-avoid-break">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 border border-sky-200">
          <Compass className="h-3.5 w-3.5 text-sky-600" />
          Super Simple Course Crash Guide (Sessions 10 &amp; 11)
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          Differentiation &amp; Partial Derivatives / Gradients — Made Stupidly Simple
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          If calculus notation feels overwhelming, ignore all the textbook fluff and follow these
          exact recipes step-by-step during your exam. Includes the extra patterns directly from the
          course sessions 10 &amp; 11 exercises!
        </p>
      </div>

      {/* PART A: DIFFERENTIATION */}
      {showS10 && (
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Flame className="h-5 w-5 text-indigo-600" />
            Part A: Differentiation of Simple Functions (5-Minute Mastery)
          </h3>

          {/* Card A1: 3 Baby Rules + Rewrite */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 print-avoid-break">
            <h4 className="text-sm sm:text-base font-bold text-indigo-900">
              1. Think of Derivatives Like a Slope Machine (The 3 Baby Rules)
            </h4>
            <div className="text-sm text-slate-700 leading-relaxed">
              <MathText
                text={
                  'A **derivative $f\'(x)$** just asks: *"How steep is the curve right here?"*\n' +
                  '- **Any plain number sitting alone** (like `+ 7` or `- 12`) is a flat horizontal line $\\to$ its derivative is ALWAYS **`0`**.\n' +
                  '- **Any number $\\times x$** (like `5x` or `-3x`) goes up/down by that constant every step $\\to$ just keep the number in front (**`5`** or **`-3`**)!\n' +
                  '- **Any power $x^n$:** bring the exponent $n$ down in front and multiply, then subtract `1` from the exponent: $x^n \\to n\\,x^{n-1}$. *(Careful with negatives: $-2 - 1 = -3$, NOT $-1$!)*\n\n' +
                  '**Word problem tip (Course Ex 9):** Position $s(t)$ $\\xrightarrow{\\text{derivative}}$ **Velocity $v(t) = s\'(t)$** $\\xrightarrow{\\text{derivative}}$ **Acceleration $a(t) = v\'(t)$**.'
                }
              />
            </div>

            <div className="rounded-xl border border-indigo-200 bg-slate-50 p-3">
              <RewritePowersVisual />
            </div>
          </div>

          {/* Card A2: Product vs Quotient vs Chain */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 print-avoid-break">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                2. Multiplying? → Product Rule
              </div>
              <MathText
                text={
                  'If you see **$(A) \\cdot (B)$** multiplied together (Course Ex 6), don’t guess—use:\n' +
                  '$$(A \\cdot B)\' = A\'\\cdot B + A \\cdot B\'$$\n' +
                  '*Say in your head: "(left\' × right) + (left × right\')".*\n\n' +
                  '**Example:** $f(x) = (4x^3 + 2)(1 - 3x)$\n' +
                  '- Left $A = 4x^3 + 2 \\implies A\' = 12x^2$\n' +
                  '- Right $B = 1 - 3x \\implies B\' = -3$\n' +
                  '- Answer: $(12x^2)(1 - 3x) + (4x^3 + 2)(-3)$'
                }
                className="text-xs sm:text-sm"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 print-avoid-break">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                3. Dividing? → Quotient Rule (+ Plug-In Trick!)
              </div>
              <MathText
                text={
                  'If you see **$\\frac{\\text{TOP}}{\\text{BOT}}$**, NEVER differentiate top and bottom straight across! Use:\n' +
                  '$$\\left(\\frac{\\text{TOP}}{\\text{BOT}}\\right)\' = \\frac{(\\text{TOP}\')(\\text{BOT}) - (\\text{TOP})(\\text{BOT}\')}{(\\text{BOT})^2}$$\n' +
                  '**EXAM TIME-SAVER (like Q21b!):** If they ask for a number like $f\'(2)$, **DO NOT simplify algebra first!** Find the 4 numbers $\\text{TOP}, \\text{TOP}\', \\text{BOT}, \\text{BOT}\'$ at $x = 2$ and just do normal arithmetic!'
                }
                className="text-xs sm:text-sm"
              />
            </div>
          </div>

          {/* Card A3: Chain Rule + e^x + ln + Trig */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 print-avoid-break">
            <h4 className="text-sm sm:text-base font-bold text-emerald-900 flex items-center gap-2">
              <PenTool className="h-4 w-4 text-emerald-600" />
              4. Something Ugly Inside? → Chain Rule ("Outside&apos; × Inside&apos;")
            </h4>
            <div className="text-sm text-slate-700">
              <MathText
                text={
                  'Whenever something bigger than plain $x$ sits **inside** a power, root, $e^{(\\dots)}$, or $\\ln(\\dots)$, do TWO steps:\n' +
                  '1. Differentiate the **OUTSIDE** shell (keep the inside stuff **100% untouched**).\n' +
                  '2. Multiply on the end by the derivative of the **INSIDE**.\n\n' +
                  '| Look-Alike Pattern | Dumbed-Down Derivative Rule | Course Website Example |\n' +
                  '|---|---|---|\n' +
                  '| $(\\text{stuff})^n$ | $n(\\text{same stuff})^{n-1} \\cdot (\\text{stuff})\'$ | $((2x+3)^5)\' = 5(2x+3)^4 \\cdot 2$ |\n' +
                  '| $\\sqrt{\\text{stuff}}$ | $\\dfrac{(\\text{stuff})\'}{2\\sqrt{\\text{stuff}}}$ | $(\\sqrt{t^2 - 5t + 7})\' = \\dfrac{2t - 5}{2\\sqrt{t^2 - 5t + 7}}$ |\n' +
                  '| $e^{\\text{stuff}}$ | $e^{\\text{stuff}} \\cdot (\\text{stuff})\'$ *(e never loses itself!)* | $(e^{x^2 + x^3})\' = e^{x^2 + x^3}\\cdot (2x + 3x^2)$ |\n' +
                  '| $\\ln(\\text{stuff})$ | $\\dfrac{(\\text{stuff})\'}{\\text{stuff}}$ *(deriv on top, original below!)* | $(\\ln(e^x + x^3))\' = \\dfrac{e^x + 3x^2}{e^x + x^3}$, $(\\ln(2x^3))\' = \\dfrac{6x^2}{2x^3} = \\dfrac{3}{x}$ |\n' +
                  '| $\\sin(kx)$ or $\\cos(kx)$ | $(\\sin(kx))\' = k\\cos(kx)$, $(\\cos(kx))\' = -k\\sin(kx)$ | $(\\sin(3x))\' = 3\\cos(3x)$ |'
                }
              />
            </div>
          </div>

          {/* Card A4: Limits & L'Hopital */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-2 print-avoid-break">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-900">
              5. Quick Limits &amp; L&apos;Hôpital&apos;s Rule (Course S10 Ex 2 &amp; Challenge 3)
            </div>
            <MathText
              text={
                '- **First try plugging in $x = a$:** If you get a normal number, stop—that’s the answer!\n' +
                '- **If you get $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$:** Use **L’Hôpital’s Rule**: take `(derivative of TOP) / (derivative of BOTTOM)` **separately** (NOT Quotient Rule!), then plug $x = a$ in again!\n' +
                '  - *Course Example:* $\\lim_{x \\to 0}\\frac{e^{2x} - 1}{x}$ gives $\\frac{0}{0}$. Deriv of top $= 2e^{2x}$, deriv of bottom $= 1$. At $x = 0$: $\\frac{2e^0}{1} = 2$!\n' +
                '  - *Course Example:* $\\lim_{x \\to 0}\\frac{\\sin(3x)}{x}$ gives $\\frac{0}{0}$. Deriv top $= 3\\cos(3x)$, bot $= 1 \\implies 3\\cos(0) = 3$.\n' +
                '- **If $x \\to \\infty$ in a polynomial fraction** like $\\frac{x^2 + 1}{x^2 - 1}$: ignore small terms and compare only the **highest power** on top vs bottom $\\implies \\frac{x^2}{x^2} = 1$.\n' +
                '- **Differential equation check** *(like $y\' = 2xy$)*: compute the left side ($y\'$), compute the right side ($2xy$), and check if they equal each other!'
              }
              className="text-xs sm:text-sm"
            />
          </div>
        </div>
      )}

      {/* PART B: GRADIENTS & PARTIAL DERIVATIVES */}
      {showS11 && (
        <div className="space-y-4 pt-2 border-t border-slate-200">
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Layers className="h-5 w-5 text-emerald-600" />
            Part B: Gradients &amp; Partial Derivatives (Stupidly Simple Guide)
          </h3>

          {/* Card B1: Thumb-Cover Trick + Visual */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 print-avoid-break">
            <h4 className="text-sm sm:text-base font-bold text-emerald-900">
              1. Partial Derivatives: Literally Just Cover the Other Letter With Your Thumb!
            </h4>
            <div className="text-sm text-slate-700 leading-relaxed">
              <MathText
                text={
                  'Think of $f(x, y)$ as a mountain where $x$ walks **East** and $y$ walks **North**.\n' +
                  '- **$f_x$ or $\\frac{\\partial f}{\\partial x}$** simply means: *"Pretend every $y$ is frozen into a boring constant number (like `5`), and take the derivative normally for $x$!"*\n' +
                  '  - Any chunk with **NO $x$ in it** (like `+ 2y² - 12`) acts like a plain number $\\to$ vanishes to **`0`**!\n' +
                  '  - Any chunk with **BOTH letters** (like `x²y³`): keep the frozen $y^3$ sitting right there untouched, and ONLY differentiate $x^2 \\to 2x$. Put together: **`2x · y³`**!\n' +
                  '- **$f_y$ or $\\frac{\\partial f}{\\partial y}$**: do the exact opposite—freeze every $x$, differentiate ONLY the $y$ part!'
                }
              />
            </div>

            <div className="rounded-xl border border-emerald-200 bg-slate-50 p-3">
              <FreezePartialVisual />
            </div>
          </div>

          {/* Card B2: Gradient Vector & What It Means */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 print-avoid-break">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                2. Gradient ∇f = Just Put Both Answers in a List!
              </div>
              <MathText
                text={
                  'Nothing new to compute! Just pack your two partial derivatives side-by-side:\n' +
                  '$$\\nabla f(x, y) = \\left(\\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y}\\right)$$\n' +
                  '**Course Ex 6:** $f(x, y) = x^2 + 4y^2 - 3xy$\n' +
                  '1. Freeze $y$: $f_x = 2x - 3y$\n' +
                  '2. Freeze $x$: $f_y = 8y - 3x$\n' +
                  '3. Plug in $(1, 2)$: $\\nabla f(1, 2) = (2(1)-3(2),\\; 8(2)-3(1)) = (-4, 13)$.\n\n' +
                  '**What it means on the exam:** From $(1, 2)$, moving in direction $(-4, 13)$ climbs **uphill as fast as possible** (steepest increase)!'
                }
                className="text-xs sm:text-sm"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 print-avoid-break">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                3. Gradient Descent = Walk OPPOSITE the Gradient (Downhill!)
              </div>
              <MathText
                text={
                  'When training ML models, we want **LOWEST error/loss**, so we walk **downhill** instead of uphill—that’s why there is a **MINUS** sign:\n' +
                  '$$\\mathbf{w}_{\\text{new}} = \\mathbf{w}_{\\text{old}} - \\eta \\cdot \\nabla L(\\mathbf{w}_{\\text{old}})$$\n' +
                  '**3 Baby Steps:**\n' +
                  '1. Find $\\nabla L$ at your starting point.\n' +
                  '2. Multiply each number inside $\\nabla L$ by step size $\\eta$ (like `0.1`).\n' +
                  '3. **Subtract** from your starting point `(w₁ − step₁, w₂ − step₂)`!'
                }
                className="text-xs sm:text-sm"
              />
            </div>
          </div>

          {/* Card B3: Stationary Points / Max / Min / Saddle + Multivariable Domain */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2.5 print-avoid-break">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
              <Lightbulb className="h-4 w-4 text-amber-600" />
              4. Max vs Min vs Saddle Point &amp; 2-Variable Domains (Course S11 Key Topics)
            </div>
            <MathText
              text={
                '- **1-Variable Max vs Min ($f(x)$):**\n' +
                '  1. Solve $f\'(x) = 0$ to find flat stationary spots *(like $6 - 2x = 0 \\implies x = 3$, or $3x^2 - 12 = 0 \\implies x = \\pm 2$)*.\n' +
                '  2. Differentiate a 2nd time ($f\'\'$) and plug your point in:\n' +
                '     - **$f\'\' < 0$** (negative $\\to$ sad frown $\\cap$) = **Local Maximum**!\n' +
                '     - **$f\'\' > 0$** (positive $\\to$ happy smile $\\cup$) = **Local Minimum**!\n' +
                '- **2-Variable Max / Min / Saddle ($f(x, y)$):**\n' +
                '  1. Set BOTH $f_x = 0$ and $f_y = 0$ to find candidate points.\n' +
                '  2. Compute second partials $f_{xx}, f_{yy}, f_{xy}$ and plug into $D = f_{xx}\\cdot f_{yy} - (f_{xy})^2$:\n' +
                '     - **$D < 0$** $\\implies$ **Saddle Point** (goes uphill one way, downhill the other).\n' +
                '     - **$D > 0$ and $f_{xx} > 0$** $\\implies$ **Local Minimum** (bowl $\\cup$).\n' +
                '     - **$D > 0$ and $f_{xx} < 0$** $\\implies$ **Local Maximum** (peak $\\cap$).\n' +
                '- **Domain/Range of $f(x, y) = \\sqrt{36 - 9x^2 - 9y^2}$ (Course Ex 4):** Inside root $\\ge 0 \\implies 9x^2 + 9y^2 \\le 36 \\implies x^2 + y^2 \\le 4$ (disk of radius $2$). Output runs from $0$ (on the edge) up to $\\sqrt{36} = 6$ (at center $(0, 0)$) $\\implies$ Range $[0, 6]$.\n' +
                '- **Fraction 2D Range ($f(x,y) = \\frac{18}{\\sqrt{81 - x^2 - 9y^2}}$):** Bottom $\\sqrt{81 - \\dots}$ hits its **biggest** value at $(0, 0)$ ($\\sqrt{81} = 9$), giving the **smallest** output $18 / 9 = 2$. Near the boundary circle, the bottom shrinks toward $0^+$, shooting outputs up to $\\infty$ $\\implies$ Range $[2, \\infty)$!'
              }
              className="text-xs sm:text-sm"
            />
          </div>
        </div>
      )}
    </section>
  );
};
