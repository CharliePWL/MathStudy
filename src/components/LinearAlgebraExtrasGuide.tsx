import React from 'react';
import { CheckCircle2, Code2, ShieldCheck, Sparkles } from 'lucide-react';
import { KatexBlock, MathText } from './MathText';

export const LinearAlgebraExtrasGuide: React.FC = () => {
  return (
    <section className="space-y-5 rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
          <ShieldCheck className="h-5 w-5 text-sky-600" />
          Invertible Matrix Theorem, Determinant Laws &amp; Python Indexing
        </h2>
        <span className="text-xs font-medium text-slate-500">
          High-yield rules tested in Papers 39, 36 &amp; 64
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Card 1: IMT Equivalence Loop */}
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Invertible Matrix Theorem (Square n × n Only!)
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            For any square <span className="font-mono font-semibold">n × n</span> matrix{' '}
            <span className="font-mono font-semibold">A</span>, ALL 6 statements below are{' '}
            <strong>completely equivalent</strong>—either EVERY one is True or EVERY one is False:
          </p>
          <ul className="space-y-1 text-xs text-slate-800 pl-4 list-disc">
            <li>
              <MathText text="$A$ is **invertible** ($A^{-1}$ exists) and $\\det(A) \\neq 0$" className="inline" />
            </li>
            <li>
              <MathText text="$A$ is row-equivalent to the identity matrix $I_n$ ($n$ pivots)" className="inline" />
            </li>
            <li>
              <MathText text="$A\\mathbf{x} = \\mathbf{0}$ has ONLY the trivial solution $\\mathbf{x} = \\mathbf{0}$" className="inline" />
            </li>
            <li>
              <MathText text="The columns of $A$ are **linearly independent**" className="inline" />
            </li>
            <li>
              <MathText text="The columns of $A$ **span $\\mathbb{R}^n$** (every row has a pivot)" className="inline" />
            </li>
            <li>
              <MathText text="$A\\mathbf{x} = \\mathbf{b}$ has **1 unique solution** for every $\\mathbf{b} \\in \\mathbb{R}^n$" className="inline" />
            </li>
          </ul>
        </div>

        {/* Card 2: SymPy vs NumPy + 3x3 Determinants */}
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
            <Code2 className="h-3.5 w-3.5" />
            SymPy vs. NumPy &amp; Determinant Shortcut
          </div>
          <div className="text-xs text-slate-700 space-y-2">
            <MathText
              text={
                '- **NumPy (`M[i, j]`):** counts rows & columns starting at **0** (`M[0, 0]` is top-left; `M[1, 2]` is Row 2, Col 3).\n' +
                '- **Math notation ($c_{ij}$, `"Indexing from 1"`):** counts starting at **1** (`c_{21}` means Row 2, Col 1!).\n' +
                '- **Determinant Product Law (saves huge time!):** $\\det(AB) = \\det(A)\\cdot \\det(B)$. So if $AX = BC$, then $\\det(X) = \\dfrac{\\det(B)\\cdot \\det(C)}{\\det(A)}$ without ever finding $X$!'
              }
            />
          </div>
          <div className="rounded-lg border border-emerald-200 bg-white px-3 py-2 text-slate-900">
            <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
              <Sparkles className="h-3 w-3" /> 3×3 Determinant Cofactor Formula
            </div>
            <KatexBlock
              latex="\det\!\begin{bmatrix}a & b & c\\ d & e & f\\ g & h & i\end{bmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)"
              display
            />
          </div>
        </div>
      </div>
    </section>
  );
};
