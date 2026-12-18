import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Award,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { ALL_LEARNING_PROBLEMS } from '../data/practiceProblems';
import { ALL_FORMULAS, getSessionById } from '../data/sessions';
import { ProblemStatus } from '../types';
import { KatexBlock } from './MathText';
import { ProblemCard } from './ProblemCard';

interface FinalReviewViewProps {
  getProblemStatus: (id: string) => ProblemStatus;
  setProblemStatus: (id: string, status: ProblemStatus) => void;
}

export const FinalReviewView: React.FC<FinalReviewViewProps> = ({
  getProblemStatus,
  setProblemStatus,
}) => {
  const reviewQueue = ALL_LEARNING_PROBLEMS.filter(
    (p) => getProblemStatus(p.id) === 'needs_review'
  );
  const almostThereQueue = ALL_LEARNING_PROBLEMS.filter(
    (p) => getProblemStatus(p.id) === 'almost_there'
  );
  const highYieldFormulas = ALL_FORMULAS.filter((f) => f.highYield);
  const masteredCount = ALL_LEARNING_PROBLEMS.filter(
    (p) => getProblemStatus(p.id) === 'mastered'
  ).length;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/40 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
              <Award className="h-3.5 w-3.5" />
              Day 8 • Final Review & High-Yield Cheat Sheet
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Exam-Ready Cheat Sheet & Review Queue
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Condensed high-yield formulas, official WiseFlow submission rules, and your final pass over all flagged/missed problems.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-right shadow-2xs">
            <div className="text-xs text-slate-500">Overall Readiness</div>
            <div className="text-2xl font-bold text-slate-900">
              {masteredCount}{' '}
              <span className="text-sm font-normal text-slate-500">
                / {ALL_LEARNING_PROBLEMS.length} mastered
              </span>
            </div>
            <div className="text-xs text-amber-700 font-medium mt-0.5">
              {reviewQueue.length} Need Practice • {almostThereQueue.length} Almost There
            </div>
          </div>
        </div>
      </div>

      {/* WiseFlow Exam Rules & Trap Checklist */}
      <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
        <h2 className="flex items-center gap-2 text-base font-bold text-amber-900 mb-3">
          <ShieldCheck className="h-5 w-5 text-amber-600" />
          WiseFlow Flowlock Exam-Day Checklist
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-sm text-slate-700">
          <div className="rounded-lg border border-amber-200/80 bg-white p-3.5 space-y-1.5">
            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
              <FileCheck2 className="h-4 w-4 text-sky-600" /> Environment & Aids
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc ml-4">
              <li>4-hour Flowlock exam; <strong>no Python</strong> or AI tools permitted.</li>
              <li>Allowed: personal calculator, <code className="bg-slate-100 px-1 rounded text-indigo-700">calculator-1.com/scientific/</code>, printed notes, books, and local PDFs.</li>
              <li>Documentation window opens 30 min after exam: compile all manual calculations into <strong>ONE PDF</strong> in exact numerical assignment order.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-amber-200/80 bg-white p-3.5 space-y-1.5">
            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 text-rose-600" /> Answer Formatting Traps
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc ml-4">
              <li><strong>Pre-printed signs:</strong> if <code className="bg-slate-100 px-1 rounded">−</code> or <code className="bg-slate-100 px-1 rounded">±</code> is printed outside the box, type only the positive number!</li>
              <li><strong>Decimal separator:</strong> always use a dot (<code className="bg-slate-100 px-1 rounded">0.23</code>), never a comma (<code className="bg-slate-100 px-1 rounded">0,23</code>).</li>
              <li><strong>Fractions:</strong> always reduce to irreducible form; check if denominator is pre-printed.</li>
              <li><strong>Rounding:</strong> keep full precision in intermediate steps; round only at the end.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Flagged / Needs Review Queue */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            Day 7–8 Needs Review Queue ({reviewQueue.length})
          </h2>
        </div>

        {reviewQueue.length === 0 ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 flex items-center gap-4">
            <CheckCircle2 className="h-8 w-8 shrink-0 text-emerald-600" />
            <div>
              <div className="font-semibold text-slate-900">Review Queue Cleared!</div>
              <p className="text-sm text-slate-600">
                You have zero problems marked &ldquo;Needs Review&rdquo;. Flag any shaky problems from Days 1–7 to revisit them here before the final.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {reviewQueue.map((p, idx) => (
              <ProblemCard
                key={p.id}
                problem={p}
                status={getProblemStatus(p.id)}
                onStatusChange={setProblemStatus}
                showScratchpad
                indexLabel={`Review #${idx + 1}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Almost There Polish Queue */}
      {almostThereQueue.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <TrendingUp className="h-5 w-5 text-sky-600" />
              Almost There — One Step Away ({almostThereQueue.length})
            </h2>
          </div>
          <div className="space-y-4">
            {almostThereQueue.map((p, idx) => (
              <ProblemCard
                key={p.id}
                problem={p}
                status={getProblemStatus(p.id)}
                onStatusChange={setProblemStatus}
                showScratchpad
                indexLabel={`Almost #${idx + 1}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* High-Yield Formula Cheat Sheet */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Sparkles className="h-5 w-5 text-purple-600" />
          Condensed High-Yield Formula Sheet ({highYieldFormulas.length} Must-Know Formulas)
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {highYieldFormulas.map((f) => {
            const sess = getSessionById(f.sessionId);
            return (
              <div
                key={f.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs"
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-purple-800">{f.title}</span>
                  <span className="text-slate-500 font-mono">S{sess?.number}</span>
                </div>
                <div className="overflow-x-auto rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80 text-slate-900">
                  <KatexBlock latex={f.latex} display />
                </div>
                {f.note && <p className="mt-1.5 text-xs text-slate-600">{f.note}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
