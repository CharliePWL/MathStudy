import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  Lightbulb,
  PlayCircle,
  Sigma,
  Sparkles,
} from 'lucide-react';
import { ALL_LEARNING_PROBLEMS } from '../data/practiceProblems';
import { SESSIONS } from '../data/sessions';
import { ProblemStatus, SessionData } from '../types';
import { KatexBlock, MathText } from './MathText';
import { LinearAlgebraMatrixGuide } from './LinearAlgebraMatrixGuide';
import { CalculusRescueGuide } from './CalculusRescueGuide';
import { ProblemCard } from './ProblemCard';
import { VisualDiagram } from './VisualDiagram';

interface LessonPageProps {
  session: SessionData;
  isLessonCompleted: boolean;
  onToggleLessonCompleted: (sessionId: string) => void;
  getProblemStatus: (id: string) => ProblemStatus;
  setProblemStatus: (id: string, status: ProblemStatus) => void;
  onSelectSession: (sessionId: string) => void;
}

const DIFF_ORDER: Record<string, number> = { Core: 0, Medium: 1, Hard: 2 };

export const LessonPage: React.FC<LessonPageProps> = ({
  session,
  isLessonCompleted,
  onToggleLessonCompleted,
  getProblemStatus,
  setProblemStatus,
  onSelectSession,
}) => {
  const [showExamples, setShowExamples] = useState<Record<number, boolean>>({ 0: true });
  const [showRefSheet, setShowRefSheet] = useState<boolean>(false);

  const subjectProblems = useMemo(() => {
    return ALL_LEARNING_PROBLEMS.filter((p) => p.sessionId === session.id).sort(
      (a, b) => (DIFF_ORDER[a.difficulty] ?? 9) - (DIFF_ORDER[b.difficulty] ?? 9)
    );
  }, [session.id]);

  const solvedCount = subjectProblems.filter((p) => getProblemStatus(p.id) === 'mastered').length;

  const currentIdx = SESSIONS.findIndex((s) => s.id === session.id);
  const prevSession = currentIdx > 0 ? SESSIONS[currentIdx - 1] : null;
  const nextSession = currentIdx >= 0 && currentIdx < SESSIONS.length - 1 ? SESSIONS[currentIdx + 1] : null;

  const toggleExample = (idx: number) => {
    setShowExamples((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-8">
      {/* Subject Hero Header */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/50 to-sky-50/40 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800 border border-indigo-200">
                <BookOpen className="h-3.5 w-3.5" />
                Subject {session.number} of {SESSIONS.length}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 border border-slate-200">
                {session.week}
              </span>
              <a
                href={session.courseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-indigo-600 border border-slate-200 hover:border-indigo-300"
              >
                Course Page <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{session.title}</h1>
          </div>

          <button
            type="button"
            onClick={() => onToggleLessonCompleted(session.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
              isLessonCompleted
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isLessonCompleted ? 'Lesson Completed' : 'Mark Lesson Complete'}
          </button>
        </div>

        {/* Start Here Box */}
        <div className="mt-5 rounded-xl border border-indigo-100 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1.5">
            <Compass className="h-4 w-4" />
            Start Here: What Is This Subject About?
          </div>
          <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
            <MathText text={session.overview} />
          </div>
        </div>

        {/* Khan Academy Video Lessons */}
        {session.khanLinks && session.khanLinks.length > 0 && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2.5">
              <PlayCircle className="h-4 w-4 text-emerald-600" />
              Khan Academy Video Lessons for This Subject
            </div>
            <div className="flex flex-wrap gap-2">
              {session.khanLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-emerald-900 shadow-xs hover:bg-emerald-100/70 hover:border-emerald-300 transition"
                >
                  <PlayCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>{link.title}</span>
                  <ExternalLink className="h-3 w-3 text-emerald-500 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Linear Algebra Visual Quick Guide */}
      {session.id === 's07' && <LinearAlgebraMatrixGuide />}

      {/* Simple Rescue Guides right inside Sections 10 & 11 too */}
      {session.id === 's10' && <CalculusRescueGuide section="s10" />}
      {session.id === 's11' && <CalculusRescueGuide section="s11" />}

      {/* Part 1: Step-by-Step Guided Walkthrough */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
            <Sparkles className="h-5 w-5 text-indigo-600" />
            Step-by-Step Walkthrough
          </h2>
          <span className="text-xs font-medium text-slate-500">
            {(session.walkthrough ?? []).length} bite-sized steps
          </span>
        </div>

        <div className="space-y-4">
          {(session.walkthrough ?? []).map((step, idx) => {
            const exampleOpen = showExamples[idx] ?? true;
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-2xs space-y-4"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900">{step.title}</h3>
                <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
                  <MathText text={step.explanation} />
                </div>

                {step.visual && <VisualDiagram id={step.visual} />}

                {step.workedExample && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleExample(idx)}
                      className="w-full flex items-center justify-between px-4 py-2.5 text-left bg-emerald-100/60 hover:bg-emerald-100 transition cursor-pointer"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                        Worked Example (Step-by-Step)
                      </span>
                      {exampleOpen ? (
                        <ChevronUp className="h-4 w-4 text-emerald-800" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-emerald-800" />
                      )}
                    </button>
                    {exampleOpen && (
                      <div className="p-4 space-y-2.5 text-sm">
                        <div className="font-medium text-slate-900">
                          <MathText text={step.workedExample.problem} />
                        </div>
                        <div className="rounded-lg border border-emerald-200/80 bg-white p-3 text-slate-800">
                          <MathText text={step.workedExample.solution} />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {step.whyItWorks && (
                  <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-4 py-3 text-xs sm:text-sm text-sky-950 flex gap-2.5">
                    <Lightbulb className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                    <div>
                      <span className="font-semibold text-sky-900">Good to know: </span>
                      <MathText text={step.whyItWorks} className="inline" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Part 2: Subject Formulas & Watch-Out Traps (Collapsible Reference) */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowRefSheet((v) => !v)}
          className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Sigma className="h-5 w-5 text-purple-600" />
            <div>
              <div className="text-sm sm:text-base font-bold text-slate-900">
                Subject Cheat Box: Key Formulas &amp; Common Mistakes
              </div>
              <div className="text-xs text-slate-500">
                {session.formulas.length} formulas • {session.pitfalls.length} common traps to avoid
              </div>
            </div>
          </div>
          {showRefSheet ? (
            <ChevronUp className="h-4 w-4 text-slate-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500" />
          )}
        </button>

        {showRefSheet && (
          <div className="border-t border-slate-100 p-5 space-y-5 bg-slate-50/50">
            {session.formulas.length > 0 && (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {session.formulas.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-xl border border-slate-200 bg-white p-3.5"
                  >
                    <div className="text-xs font-semibold text-purple-800 mb-1.5">{f.title}</div>
                    <div className="overflow-x-auto rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80 text-slate-900">
                      <KatexBlock latex={f.latex} display />
                    </div>
                    {f.note && <p className="mt-1.5 text-xs text-slate-600">{f.note}</p>}
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800 mb-2">
                <AlertTriangle className="h-4 w-4 text-rose-600" />
                Mistakes to Watch Out For
              </div>
              <ul className="space-y-1.5 text-sm text-rose-950">
                {session.pitfalls.map((pit, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-rose-600 font-bold">!</span>
                    <MathText text={pit} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Part 3: Try It Yourself Problems (with Hint & Help buttons) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Now You Try! ({subjectProblems.length} Practice Problems)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Ordered from Beginner → Challenge. Use <strong>Hint</strong> for a nudge or{' '}
              <strong>Help: How Do I Start?</strong> anytime you feel stuck!
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
            <span className="text-emerald-700">{solvedCount}</span> / {subjectProblems.length} solved
          </div>
        </div>

        {subjectProblems.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            This wrap-up lesson connects all previous topics—check the Master Formula Sheet or Practice Exam Mode in the sidebar to test yourself across all subjects!
          </div>
        ) : (
          <div className="space-y-5">
            {subjectProblems.map((problem, idx) => (
              <ProblemCard
                key={problem.id}
                problem={problem}
                status={getProblemStatus(problem.id)}
                onStatusChange={setProblemStatus}
                showScratchpad
                indexLabel={`Try It #${idx + 1}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Previous / Next Subject Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
        {prevSession ? (
          <button
            type="button"
            onClick={() => {
              onSelectSession(prevSession.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous: {prevSession.number} {prevSession.title}
          </button>
        ) : (
          <div />
        )}

        {nextSession && (
          <button
            type="button"
            onClick={() => {
              onSelectSession(nextSession.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-500 transition cursor-pointer shadow-xs"
          >
            Next Subject: {nextSession.number} {nextSession.title}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
