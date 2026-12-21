import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileDown,
  Flame,
  GraduationCap,
  Layers,
  Sigma,
  Sparkles,
} from 'lucide-react';
import { SESSIONS } from '../data/sessions';
import { ALL_LEARNING_PROBLEMS, PRACTICE_PROBLEMS } from '../data/practiceProblems';
import { ProblemStatus } from '../types';

interface CurriculumHomeViewProps {
  isLessonCompleted: (sessionId: string) => boolean;
  getProblemStatus: (id: string) => ProblemStatus;
  onSelectSession: (sessionId: string) => void;
  onOpenPracticeExam: () => void;
  onOpenReviewQueue: () => void;
  onOpenNotes: () => void;
  onOpenFormulas: () => void;
  onOpenCalculatorGuide?: () => void;
}

interface CurriculumUnit {
  number: string;
  title: string;
  subtitle: string;
  accent: string;
  badgeClass: string;
  sessionIds: string[];
}

const CURRICULUM_UNITS: CurriculumUnit[] = [
  {
    number: 'Unit 1',
    title: 'Core Foundations & Computer Numbers',
    subtitle:
      'Start from zero: how math functions work like machines, what logarithms really mean, and how computers count in binary and hex.',
    accent: 'border-indigo-200 bg-indigo-50/40',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    sessionIds: ['s01', 's02', 's03'],
  },
  {
    number: 'Unit 2',
    title: 'Counting, Probability & Statistics',
    subtitle:
      'Count combinations cleanly, calculate odds, flip probabilities with Bayes Theorem, and read mean, median, variance, IQR, and bell curves.',
    accent: 'border-emerald-200 bg-emerald-50/40',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    sessionIds: ['s04', 's05', 's06'],
  },
  {
    number: 'Unit 3',
    title: 'Linear Algebra, Vectors & Matrices',
    subtitle:
      'Turn equation systems into matrix grids, spot Echelon vs. RREF staircases, test linear independence, invert matrices, and trace SymPy/NumPy code.',
    accent: 'border-sky-200 bg-sky-50/40',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    sessionIds: ['s07', 's08', 's09'],
  },
  {
    number: 'Unit 4',
    title: 'Calculus, Gradients & Exam Mastery',
    subtitle:
      'Find slopes with Power, Quotient & Chain rules, take partial derivatives by freezing variables, walk downhill with Gradient Descent, and ace WiseFlow formatting.',
    accent: 'border-purple-200 bg-purple-50/40',
    badgeClass: 'bg-purple-100 text-purple-800 border-purple-200',
    sessionIds: ['s10', 's11', 's12'],
  },
];

export const CurriculumHomeView: React.FC<CurriculumHomeViewProps> = ({
  isLessonCompleted,
  getProblemStatus,
  onSelectSession,
  onOpenPracticeExam,
  onOpenReviewQueue,
  onOpenNotes,
  onOpenFormulas,
  onOpenCalculatorGuide,
}) => {
  const summary = useMemo(() => {
    let mastered = 0;
    let almostThere = 0;
    let needsReview = 0;
    let paper39Count = 0;
    let paper36Count = 0;
    let paper64Count = 0;
    for (const p of ALL_LEARNING_PROBLEMS) {
      const st = getProblemStatus(p.id);
      if (st === 'mastered') mastered++;
      else if (st === 'almost_there') almostThere++;
      else if (st === 'needs_review') needsReview++;
      if (p.sourcePaper === 'paper39') paper39Count++;
      else if (p.sourcePaper === 'paper36') paper36Count++;
      else if (p.sourcePaper === 'paper64') paper64Count++;
    }
    const lessonsDone = SESSIONS.filter((s) => isLessonCompleted(s.id)).length;
    const familiar = almostThere + needsReview;
    const unseen = Math.max(0, ALL_LEARNING_PROBLEMS.length - mastered - familiar);
    return {
      totalProblems: ALL_LEARNING_PROBLEMS.length,
      examProblems: PRACTICE_PROBLEMS.length,
      mastered,
      almostThere,
      needsReview,
      familiar,
      unseen,
      lessonsDone,
      paper39Count,
      paper36Count,
      paper64Count,
    };
  }, [getProblemStatus, isLessonCompleted]);

  const pct =
    summary.totalProblems > 0
      ? Math.round((summary.mastered / summary.totalProblems) * 100)
      : 0;
  const familiarPct =
    summary.totalProblems > 0
      ? Math.round((summary.familiar / summary.totalProblems) * 100)
      : 0;

  return (
    <div className="space-y-8">
      {/* Beginner-Friendly Hero Banner */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/50 to-sky-50/60 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800 border border-indigo-200">
              <GraduationCap className="h-3.5 w-3.5" />
              Learn At Your Own Pace • No Prior Background Needed
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Welcome to Charlie&apos;s Math Site
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Every single MSE1 topic taught from the very beginning in plain English—with step-by-step
              intuitive lessons, visual whiteboard sketches, Khan Academy videos, instant hints, and{' '}
              <strong className="text-slate-900">{summary.totalProblems} interactive practice problems</strong>{' '}
              drawn from all three MSE1 practice papers ({summary.paper39Count} from Paper 39,{' '}
              {summary.paper36Count} from Paper 36, {summary.paper64Count} from Paper 64, plus 7
              starter warm-ups).
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onSelectSession('s01')}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 shadow-xs transition cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                Start Subject 01 From Scratch
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenPracticeExam}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-800 hover:bg-indigo-50 shadow-2xs transition cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4" />
                Open Practice Exam Studio ({summary.examProblems} Qs)
              </button>
            </div>
          </div>

          {/* Progress Summary Card (Khan-Style Mastery Breakdown) */}
          <div className="w-full sm:w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Course Mastery
              </span>
              <span className="text-xl font-bold text-indigo-600">{pct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden flex">
              <div
                className="h-full bg-emerald-500 transition-all"
                style={{ width: `${pct}%` }}
                title={`Mastered: ${summary.mastered}`}
              />
              <div
                className="h-full bg-amber-400 transition-all"
                style={{ width: `${familiarPct}%` }}
                title={`Familiar: ${summary.familiar}`}
              />
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
              <div className="rounded-lg bg-slate-50 border border-slate-200 px-1.5 py-1.5">
                <div className="font-bold text-slate-800">{summary.unseen}</div>
                <div className="text-[10px] text-slate-500">Not Started</div>
              </div>
              <div className="rounded-lg bg-amber-50 border border-amber-200 px-1.5 py-1.5">
                <div className="font-bold text-amber-800">{summary.familiar}</div>
                <div className="text-[10px] text-amber-700">Familiar</div>
              </div>
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-1.5 py-1.5">
                <div className="font-bold text-emerald-900">{summary.mastered}</div>
                <div className="text-[10px] text-emerald-700">Mastered</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5 border-t border-slate-100">
              <span>{summary.totalProblems} total problems</span>
              <span className="font-semibold text-sky-700">{summary.lessonsDone}/12 subjects done</span>
            </div>
          </div>
        </div>

        {/* Study Tools Quick Strip */}
        <div
          className={`mt-6 grid grid-cols-1 gap-3 border-t border-indigo-200/60 pt-5 ${
            onOpenCalculatorGuide ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
          }`}
        >
          <button
            type="button"
            onClick={onOpenNotes}
            className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-left hover:border-emerald-400 hover:bg-emerald-50/40 transition cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <FileDown className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Complete Notes &amp; PDF</div>
              <div className="text-[11px] text-slate-500">
                Downloadable visual guide + every solution
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenReviewQueue}
            className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white px-4 py-3 text-left hover:border-amber-400 hover:bg-amber-50/40 transition cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">
                Weak Spots Queue ({summary.needsReview + summary.almostThere})
              </div>
              <div className="text-[11px] text-slate-500">
                Auto-collects Need Practice &amp; Almost There
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenFormulas}
            className="flex items-center gap-3 rounded-xl border border-purple-200 bg-white px-4 py-3 text-left hover:border-purple-400 hover:bg-purple-50/40 transition cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
              <Sigma className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Master Formula Sheet</div>
              <div className="text-[11px] text-slate-500">
                Searchable cheat sheet for all 12 subjects
              </div>
            </div>
          </button>

          {onOpenCalculatorGuide && (
            <button
              type="button"
              onClick={onOpenCalculatorGuide}
              className="flex items-center gap-3 rounded-xl border border-sky-200 bg-white px-4 py-3 text-left hover:border-sky-400 hover:bg-sky-50/40 transition cursor-pointer"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                <Calculator className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">TI-30X Pro Guide</div>
                <div className="text-[11px] text-slate-500">
                  Button-by-button exam calculator tutorial
                </div>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* 4 Units Curriculum Path */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-indigo-600" />
          <h2 className="text-xl font-bold text-slate-900">
            Complete Subject Path (Learn Step-by-Step)
          </h2>
        </div>

        <div className="space-y-6">
          {CURRICULUM_UNITS.map((unit) => {
            const unitSessions = unit.sessionIds
              .map((id) => SESSIONS.find((s) => s.id === id))
              .filter((s): s is NonNullable<typeof s> => Boolean(s));

            return (
              <section
                key={unit.number}
                className={`rounded-2xl border p-4 sm:p-6 shadow-2xs space-y-4 ${unit.accent}`}
              >
                <div className="space-y-1">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${unit.badgeClass}`}
                  >
                    {unit.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">{unit.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600">{unit.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {unitSessions.map((session) => {
                    const probs = ALL_LEARNING_PROBLEMS.filter((p) => p.sessionId === session.id);
                    const done = probs.filter((p) => getProblemStatus(p.id) === 'mastered').length;
                    const familiar = probs.filter((p) => {
                      const st = getProblemStatus(p.id);
                      return st === 'almost_there' || st === 'needs_review';
                    }).length;
                    const lessonDone = isLessonCompleted(session.id);
                    const sPct =
                      probs.length > 0 ? Math.round((done / probs.length) * 100) : lessonDone ? 100 : 0;
                    const fPct =
                      probs.length > 0 ? Math.round((familiar / probs.length) * 100) : 0;

                    return (
                      <button
                        key={session.id}
                        type="button"
                        onClick={() => onSelectSession(session.id)}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-indigo-400 hover:shadow-sm transition cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 border border-indigo-200">
                              Subject {session.number}
                            </span>
                            {lessonDone ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                                <CheckCircle2 className="h-3 w-3" />
                                Completed
                              </span>
                            ) : (
                              <span className="text-[11px] font-medium text-slate-400">
                                {probs.length} problems
                              </span>
                            )}
                          </div>

                          <h4 className="text-base font-bold text-slate-900 group-hover:text-indigo-700 transition">
                            {session.title}
                          </h4>
                          <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                            {session.overview.replace(/\*\*|\$|`/g, '')}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                          {probs.length > 0 && (
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 flex-1 rounded-full bg-slate-100 overflow-hidden flex">
                                <div
                                  className="h-full bg-emerald-500 transition-all"
                                  style={{ width: `${sPct}%` }}
                                />
                                <div
                                  className="h-full bg-amber-400 transition-all"
                                  style={{ width: `${fPct}%` }}
                                />
                              </div>
                              <span className="text-[11px] font-semibold text-slate-500">
                                {done}/{probs.length} Mastered
                              </span>
                            </div>
                          )}
                          <div className="flex items-center justify-between text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
                            <span className="inline-flex items-center gap-1">
                              <Sparkles className="h-3.5 w-3.5" />
                              {lessonDone ? 'Review Lesson & Practice' : 'Learn From Scratch'}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
