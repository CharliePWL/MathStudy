import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Flame,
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
  onSelectSession: (sessionId: string) => void;
}

export const FinalReviewView: React.FC<FinalReviewViewProps> = ({
  getProblemStatus,
  setProblemStatus,
  onSelectSession,
}) => {
  const [queueFilter, setQueueFilter] = useState<'all_weak' | 'needs_review' | 'almost_there'>(
    'all_weak'
  );
  const [showAllFormulas, setShowAllFormulas] = useState(false);

  const flaggedProblems = useMemo(() => {
    return ALL_LEARNING_PROBLEMS.filter((p) => {
      const st = getProblemStatus(p.id);
      if (queueFilter === 'needs_review') return st === 'needs_review';
      if (queueFilter === 'almost_there') return st === 'almost_there';
      return st === 'needs_review' || st === 'almost_there';
    });
  }, [getProblemStatus, queueFilter]);

  const counts = useMemo(() => {
    let mastered = 0;
    let almostThere = 0;
    let needsReview = 0;
    let unseen = 0;
    for (const p of ALL_LEARNING_PROBLEMS) {
      const st = getProblemStatus(p.id);
      if (st === 'mastered') mastered++;
      else if (st === 'almost_there') almostThere++;
      else if (st === 'needs_review') needsReview++;
      else unseen++;
    }
    return {
      mastered,
      almostThere,
      needsReview,
      unseen,
      total: ALL_LEARNING_PROBLEMS.length,
    };
  }, [getProblemStatus]);

  const displayedFormulas = useMemo(
    () => (showAllFormulas ? ALL_FORMULAS : ALL_FORMULAS.filter((f) => f.highYield)),
    [showAllFormulas]
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-white via-amber-50/40 to-emerald-50/40 p-5 sm:p-6 shadow-xs">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 border border-amber-200 mb-2">
          <Flame className="h-3.5 w-3.5" />
          Personal Review Queue &amp; Cheat Sheet
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Your Review Queue &amp; Key Formulas
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
          Any problem you mark as <strong className="text-amber-700">Need Practice</strong> or{' '}
          <strong className="text-sky-700">Almost There</strong> automatically lands here so you
          can sharpen weak areas until you click <strong className="text-emerald-700">Got It!</strong>.
        </p>

        {/* Summary Strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-xs text-slate-500">Total Questions</div>
            <div className="text-xl font-bold text-slate-900">{counts.total}</div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
            <div className="text-xs text-emerald-700 font-medium">Got It!</div>
            <div className="text-xl font-bold text-emerald-700">{counts.mastered}</div>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3">
            <div className="text-xs text-sky-700 font-medium">Almost There</div>
            <div className="text-xl font-bold text-sky-700">{counts.almostThere}</div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3">
            <div className="text-xs text-amber-700 font-medium">Need Practice</div>
            <div className="text-xl font-bold text-amber-700">{counts.needsReview}</div>
          </div>
        </div>
      </div>

      {/* Review Queue Section */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            Practice Queue ({flaggedProblems.length})
          </h2>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all_weak', `All Flagged (${counts.needsReview + counts.almostThere})`],
                ['needs_review', `Need Practice (${counts.needsReview})`],
                ['almost_there', `Almost There (${counts.almostThere})`],
              ] as ['all_weak' | 'needs_review' | 'almost_there', string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setQueueFilter(val)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold border transition cursor-pointer ${
                  queueFilter === val
                    ? val === 'almost_there'
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-amber-500 text-white border-amber-500'
                    : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {val === 'almost_there' && <TrendingUp className="h-3 w-3" />}
                {label}
              </button>
            ))}
          </div>
        </div>

        {flaggedProblems.length === 0 ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600 mb-2" />
            <p className="text-sm font-semibold text-emerald-900">
              {counts.needsReview + counts.almostThere === 0
                ? 'Your review queue is empty!'
                : 'No questions in this filter right now.'}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {counts.unseen > 0
                ? `You still have ${counts.unseen} untouched questions across the 12 subjects and Practice Exams.`
                : 'Every flagged problem has been moved to Got It!'}
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {flaggedProblems.map((p, idx) => (
              <div key={p.id} className="space-y-1.5">
                <div className="flex items-center justify-end px-1">
                  <button
                    type="button"
                    onClick={() => onSelectSession(p.sessionId)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-500 cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Re-read Subject {p.sessionId.replace('s', '')} Lesson →
                  </button>
                </div>
                <ProblemCard
                  problem={p}
                  indexLabel={`Queue #${idx + 1}`}
                  status={getProblemStatus(p.id)}
                  onStatusChange={setProblemStatus}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* High-Yield Formula Reference */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            Condensed Formula Cheat Sheet
          </h2>
          <button
            type="button"
            onClick={() => setShowAllFormulas((v) => !v)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs transition cursor-pointer"
          >
            {showAllFormulas
              ? `Show High-Yield Only (${ALL_FORMULAS.filter((f) => f.highYield).length})`
              : `Show All Formulas (${ALL_FORMULAS.length})`}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {displayedFormulas.map((f) => {
            const sess = getSessionById(f.sessionId);
            return (
              <div
                key={f.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-indigo-300 transition"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-indigo-600">{f.title}</span>
                  {sess && (
                    <button
                      type="button"
                      onClick={() => onSelectSession(sess.id)}
                      className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 border border-slate-200 hover:text-indigo-700 hover:border-indigo-300 cursor-pointer"
                    >
                      Subject {sess.number} →
                    </button>
                  )}
                </div>
                <div className="overflow-x-auto rounded-lg bg-slate-50 px-2.5 py-2 border border-slate-200/80 text-slate-900">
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
