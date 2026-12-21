import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Filter,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { PracticeProblem, ProblemSourcePaper, ProblemStatus } from '../types';
import { SESSIONS } from '../data/sessions';
import { ProblemCard } from './ProblemCard';

interface MockExamViewProps {
  problems: PracticeProblem[];
  getProblemStatus: (id: string) => ProblemStatus;
  setProblemStatus: (id: string, status: ProblemStatus) => void;
}

type PaperFilter = 'all' | ProblemSourcePaper;
type StatusFilter = 'all' | 'weak_spots' | 'unseen' | 'hard_only';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  problems,
  getProblemStatus,
  setProblemStatus,
}) => {
  const [paperFilter, setPaperFilter] = useState<PaperFilter>('all');
  const [sessionFilter, setSessionFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [sampleLimit, setSampleLimit] = useState<number | null>(null);

  const stats = useMemo(() => {
    let mastered = 0;
    let almostThere = 0;
    let needsReview = 0;
    let unseen = 0;
    for (const p of problems) {
      const st = getProblemStatus(p.id);
      if (st === 'mastered') mastered++;
      else if (st === 'almost_there') almostThere++;
      else if (st === 'needs_review') needsReview++;
      else unseen++;
    }
    return { total: problems.length, mastered, almostThere, needsReview, unseen };
  }, [problems, getProblemStatus]);

  const baseFiltered = useMemo(() => {
    return problems.filter((p) => {
      if (paperFilter !== 'all' && p.sourcePaper !== paperFilter) return false;
      if (sessionFilter !== 'all' && p.sessionId !== sessionFilter) return false;
      const st = getProblemStatus(p.id);
      if (statusFilter === 'weak_spots') return st === 'needs_review' || st === 'almost_there';
      if (statusFilter === 'unseen') return st === 'unseen';
      if (statusFilter === 'hard_only') return p.difficulty === 'Hard';
      return true;
    });
  }, [problems, paperFilter, sessionFilter, statusFilter, getProblemStatus]);

  const displayedProblems = useMemo(() => {
    const byId = new Map(baseFiltered.map((p) => [p.id, p]));
    let list = shuffledIds
      ? shuffledIds.map((id) => byId.get(id)).filter((p): p is PracticeProblem => Boolean(p))
      : baseFiltered;
    if (shuffledIds && list.length === 0 && baseFiltered.length > 0) {
      list = baseFiltered;
    }
    if (sampleLimit !== null && list.length > sampleLimit) {
      return list.slice(0, sampleLimit);
    }
    return list;
  }, [baseFiltered, shuffledIds, sampleLimit]);

  const buildMixedQuiz = (limit: number | null) => {
    setShuffledIds(shuffleArray(baseFiltered.map((p) => p.id)));
    setSampleLimit(limit);
  };

  const resetToOrdered = () => {
    setShuffledIds(null);
    setSampleLimit(null);
  };

  const masteryPct = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/40 to-sky-50/60 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800 border border-indigo-200 mb-2">
              <ClipboardCheck className="h-3.5 w-3.5" />
              Practice Exam Studio • {stats.total} Questions Across 3 Exam Papers + Warm-Ups
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Comprehensive Practice Exams
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              Test yourself across the full course without rushing. Filter by exam paper, pick a
              specific subject, target your weak spots, or generate a shuffled mixed mock exam.
              Try solving with only your notes + calculator before checking the answer!
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-right shadow-2xs">
            <div className="text-xs text-slate-500 font-medium">Exam Bank Mastery</div>
            <div className="text-2xl font-bold text-emerald-600">{masteryPct}%</div>
            <div className="text-[11px] text-slate-500">
              {stats.mastered} got it • {stats.almostThere} almost • {stats.needsReview} need
              practice
            </div>
          </div>
        </div>

        {/* Paper & Topic Filters */}
        <div className="mt-5 space-y-3 border-t border-slate-200/80 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
              <Filter className="h-3.5 w-3.5" />
              Exam Paper:
            </span>
            {(
              [
                ['all', 'All Papers'],
                ['paper39', 'Paper 39 (Original)'],
                ['paper36', 'Paper 36 (New)'],
                ['paper64', 'Paper 64 (New)'],
                ['warmup', 'Starter Warm-Ups'],
              ] as [PaperFilter, string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setPaperFilter(val);
                  resetToOrdered();
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                  paperFilter === val
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
              Focus:
            </span>
            {(
              [
                ['all', `All Matching (${baseFiltered.length})`],
                ['weak_spots', `Weak Spots (${stats.needsReview + stats.almostThere})`],
                ['hard_only', 'Hard Problems'],
                ['unseen', `Not Tried (${stats.unseen})`],
              ] as [StatusFilter, string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setStatusFilter(val);
                  resetToOrdered();
                }}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                  statusFilter === val
                    ? val === 'weak_spots'
                      ? 'bg-amber-500 text-white border-amber-500 shadow-2xs'
                      : val === 'hard_only'
                      ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                      : 'bg-slate-800 text-white border-slate-800 shadow-2xs'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {val === 'weak_spots' && <AlertTriangle className="h-3.5 w-3.5" />}
                {label}
              </button>
            ))}

            <select
              value={sessionFilter}
              onChange={(e) => {
                setSessionFilter(e.target.value);
                resetToOrdered();
              }}
              aria-label="Filter by subject"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-indigo-500 focus:outline-none cursor-pointer"
            >
              <option value="all">All Subjects (01–11)</option>
              {SESSIONS.filter((s) => s.id !== 's12').map((s) => (
                <option key={s.id} value={s.id}>
                  S{s.number}: {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* Quiz Generator Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => buildMixedQuiz(15)}
              disabled={baseFiltered.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-800 hover:bg-purple-100 disabled:opacity-50 transition cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Shuffle 15-Question Quick Quiz
            </button>
            <button
              type="button"
              onClick={() => buildMixedQuiz(29)}
              disabled={baseFiltered.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 disabled:opacity-50 transition cursor-pointer"
            >
              <Award className="h-3.5 w-3.5" />
              Shuffled 29-Q Mock Exam
            </button>
            {(shuffledIds !== null || sampleLimit !== null) && (
              <button
                type="button"
                onClick={resetToOrdered}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Back to Full Ordered List ({baseFiltered.length})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Problem List */}
      {displayedProblems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500 mb-3" />
          <p className="text-base font-semibold text-slate-900">
            No problems match this exact filter combination.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try switching back to &ldquo;All Papers&rdquo; or &ldquo;All Matching&rdquo;.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {displayedProblems.map((p, i) => (
            <ProblemCard
              key={p.id}
              problem={p}
              indexLabel={`Exam #${i + 1}`}
              status={getProblemStatus(p.id)}
              onStatusChange={setProblemStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
};
