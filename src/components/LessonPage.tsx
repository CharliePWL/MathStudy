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
  Target,
} from 'lucide-react';
import { ALL_LEARNING_PROBLEMS } from '../data/practiceProblems';
import { SESSIONS } from '../data/sessions';
import { ProblemSourcePaper, ProblemStatus, SessionData } from '../types';
import { KatexBlock, MathText } from './MathText';
import { ProblemCard } from './ProblemCard';
import { VisualDiagram } from './VisualDiagram';
import { LinearAlgebraMatrixGuide } from './LinearAlgebraMatrixGuide';
import { LinearAlgebraExtrasGuide } from './LinearAlgebraExtrasGuide';
import { StatisticsGuide } from './StatisticsGuide';
import { CalculusRescueGuide } from './CalculusRescueGuide';

interface LessonPageProps {
  session: SessionData;
  isLessonCompleted: boolean;
  onToggleLessonCompleted: (sessionId: string) => void;
  getProblemStatus: (id: string) => ProblemStatus;
  setProblemStatus: (id: string, status: ProblemStatus) => void;
  onSelectSession: (sessionId: string) => void;
}

type PaperTab = 'all' | ProblemSourcePaper;

const SESSION_UNITS: Record<string, string> = {
  s01: 'Unit 1 • Foundations & Numbers',
  s02: 'Unit 1 • Foundations & Numbers',
  s03: 'Unit 1 • Foundations & Numbers',
  s04: 'Unit 2 • Counting, Odds & Stats',
  s05: 'Unit 2 • Counting, Odds & Stats',
  s06: 'Unit 2 • Counting, Odds & Stats',
  s07: 'Unit 3 • Linear Algebra & Matrices',
  s08: 'Unit 3 • Linear Algebra & Matrices',
  s09: 'Unit 3 • Linear Algebra & Matrices',
  s10: 'Unit 4 • Calculus & Exam Rules',
  s11: 'Unit 4 • Calculus & Exam Rules',
  s12: 'Unit 4 • Calculus & Exam Rules',
};

export const LessonPage: React.FC<LessonPageProps> = ({
  session,
  isLessonCompleted,
  onToggleLessonCompleted,
  getProblemStatus,
  setProblemStatus,
  onSelectSession,
}) => {
  const [expandedSteps, setExpandedSteps] = useState<Record<number, boolean>>(() => ({
    0: true,
    1: true,
    2: true,
    3: true,
    4: true,
  }));
  const [showAllFormulas, setShowAllFormulas] = useState(true);
  const [paperTab, setPaperTab] = useState<PaperTab>('all');

  const sessionProblems = useMemo(
    () => ALL_LEARNING_PROBLEMS.filter((p) => p.sessionId === session.id),
    [session.id]
  );

  const paperCounts = useMemo(() => {
    const counts: Record<ProblemSourcePaper, number> = {
      warmup: 0,
      paper39: 0,
      paper36: 0,
      paper64: 0,
    };
    for (const p of sessionProblems) {
      if (p.sourcePaper) counts[p.sourcePaper]++;
    }
    return counts;
  }, [sessionProblems]);

  const filteredProblems = useMemo(() => {
    if (paperTab === 'all') return sessionProblems;
    return sessionProblems.filter((p) => p.sourcePaper === paperTab);
  }, [sessionProblems, paperTab]);

  const masteredCount = sessionProblems.filter((p) => getProblemStatus(p.id) === 'mastered').length;
  const almostCount = sessionProblems.filter((p) => getProblemStatus(p.id) === 'almost_there').length;
  const practiceCount = sessionProblems.filter(
    (p) => getProblemStatus(p.id) === 'needs_review'
  ).length;
  const familiarCount = almostCount + practiceCount;
  const unseenCount = Math.max(0, sessionProblems.length - masteredCount - familiarCount);
  const masteredPct =
    sessionProblems.length > 0
      ? Math.round((masteredCount / sessionProblems.length) * 100)
      : isLessonCompleted
      ? 100
      : 0;
  const familiarPct =
    sessionProblems.length > 0
      ? Math.round((familiarCount / sessionProblems.length) * 100)
      : 0;

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const currentIdx = SESSIONS.findIndex((s) => s.id === session.id);
  const prevSession = currentIdx > 0 ? SESSIONS[currentIdx - 1] : null;
  const nextSession = currentIdx >= 0 && currentIdx < SESSIONS.length - 1 ? SESSIONS[currentIdx + 1] : null;

  const walkthroughSteps = session.walkthrough ?? [];

  const toggleStep = (idx: number) => {
    setExpandedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const expandAll = () => {
    const next: Record<number, boolean> = {};
    walkthroughSteps.forEach((_, i) => {
      next[i] = true;
    });
    setExpandedSteps(next);
  };

  const collapseAll = () => {
    setExpandedSteps({});
  };

  return (
    <div className="space-y-8">
      {/* Khan-Style Subject Hero & Mastery Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {SESSION_UNITS[session.id] && (
                <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-slate-600 border border-slate-200">
                  {SESSION_UNITS[session.id]}
                </span>
              )}
              <span className="rounded-full bg-indigo-100 px-3 py-1 font-bold text-indigo-800 border border-indigo-200">
                Subject {session.number} of 12
              </span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800 border border-emerald-200">
                Learn From Scratch
              </span>
              <span className="text-slate-500">{session.week}</span>
              <a
                href={session.courseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-500 hover:underline font-medium"
              >
                Course Page <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{session.title}</h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
              Start with Step 1 below—watch a quick video or read the intuitive walkthrough with zero
              prior background, check the Key Reference, then test yourself on all 3 MSE1 practice papers.
            </p>
          </div>

          {/* Khan-Style Subject Mastery Breakdown Card */}
          <div className="w-full lg:w-72 shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Subject Mastery
              </span>
              <span className="text-lg font-extrabold text-indigo-600">{masteredPct}%</span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden flex">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${masteredPct}%` }}
                title={`Mastered: ${masteredCount}`}
              />
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${familiarPct}%` }}
                title={`Familiar: ${familiarCount}`}
              />
            </div>

            {sessionProblems.length > 0 ? (
              <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1">
                  <div className="font-bold text-slate-700">{unseenCount}</div>
                  <div className="text-[10px] text-slate-500">Not Started</div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-1.5 py-1">
                  <div className="font-bold text-amber-800">{familiarCount}</div>
                  <div className="text-[10px] text-amber-700">Familiar</div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-1.5 py-1">
                  <div className="font-bold text-emerald-800">{masteredCount}</div>
                  <div className="text-[10px] text-emerald-700">Mastered</div>
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-slate-500">
                Capstone exam checklist across all 11 math subjects.
              </p>
            )}

            <button
              type="button"
              onClick={() => onToggleLessonCompleted(session.id)}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold border transition cursor-pointer ${
                isLessonCompleted
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-300 hover:border-emerald-500 hover:bg-emerald-50/50 hover:text-emerald-700'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isLessonCompleted ? 'Subject Completed ✓' : 'Mark Subject Completed'}
            </button>
          </div>
        </div>

        {/* Big Picture + Learning Goals */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-indigo-200/80 bg-white/90 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1.5">
              <Compass className="h-4 w-4" />
              The Big Idea (Plain English)
            </div>
            <div className="text-sm text-slate-700 leading-relaxed">
              <MathText text={session.overview} />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white/90 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 mb-1.5">
              <Target className="h-4 w-4" />
              What You Will Master Here
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              {session.learningObjectives.map((obj, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-sky-600 font-bold shrink-0">✓</span>
                  <MathText text={obj} className="inline" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Khan Academy Links */}
        {session.khanLinks && session.khanLinks.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 mr-1">
              <PlayCircle className="h-4 w-4 text-emerald-600" />
              Watch on Khan Academy:
            </span>
            {session.khanLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-100/70 hover:border-emerald-300 transition shadow-2xs"
              >
                <span>{link.title}</span>
                <ExternalLink className="h-3 w-3 text-emerald-600 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Khan-Style Learn / Key Reference / Practice Flow Bar */}
      <div className="sticky top-14 z-20 rounded-xl border border-slate-200 bg-white/95 backdrop-blur px-3 py-2.5 shadow-2xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToSection('learn-section')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 border border-indigo-200 hover:bg-indigo-100 transition cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
            1. Learn
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('reference-section')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 border border-slate-200 hover:bg-slate-100 transition cursor-pointer"
          >
            <Sigma className="h-3.5 w-3.5 text-purple-600" />
            2. Key Reference
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('practice-section')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition cursor-pointer"
          >
            <Target className="h-3.5 w-3.5 text-emerald-600" />
            3. Practice ({sessionProblems.length})
          </button>
        </div>
        <span className="hidden sm:inline text-[11px] font-medium text-slate-500 pr-1">
          Not Started ({unseenCount}) → Familiar ({familiarCount}) → Mastered ({masteredCount})
        </span>
      </div>

      {/* Special Top Visual Guides per Subject */}
      <div id="learn-section" className="space-y-6 scroll-mt-32">
        {session.id === 's06' && <StatisticsGuide />}
        {session.id === 's07' && <LinearAlgebraMatrixGuide />}
        {(session.id === 's08' || session.id === 's09') && <LinearAlgebraExtrasGuide />}
        {(session.id === 's10' || session.id === 's11') && (
          <CalculusRescueGuide section={session.id as 's10' | 's11'} />
        )}

        {/* Step-by-Step Beginner Walkthrough */}
        {walkthroughSteps.length > 0 && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-0.5">
                  Part 1 • Learn
                </div>
                <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
                  <BookOpen className="h-5 w-5 text-indigo-600" />
                  Step-by-Step Beginner Lesson
                </h2>
                <p className="text-xs text-slate-500">
                  Every core idea taught slowly with visual diagrams and worked mini-examples
                </p>
              </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Collapse All
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {walkthroughSteps.map((step, idx) => {
              const isOpen = Boolean(expandedSteps[idx]);
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleStep(idx)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-slate-50/80 transition cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900">
                      {step.title}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 space-y-4">
                      <div className="text-sm leading-relaxed text-slate-700">
                        <MathText text={step.explanation} />
                      </div>

                      {step.visual && <VisualDiagram id={step.visual} />}

                      {step.workedExample && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                            Worked Example
                          </div>
                          <div className="text-sm font-medium text-slate-900">
                            <MathText text={step.workedExample.problem} />
                          </div>
                          <div className="rounded-lg border border-emerald-200 bg-white p-3.5 text-sm text-slate-800">
                            <MathText text={step.workedExample.solution} />
                          </div>
                        </div>
                      )}

                      {step.whyItWorks && (
                        <div className="flex gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-xs sm:text-sm text-sky-950">
                          <Lightbulb className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                          <div>
                            <span className="font-bold text-sky-900">Why this works: </span>
                            <MathText text={step.whyItWorks} className="inline" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
      </div>

      {/* Core Concept Summary Cards & Reference */}
      <div id="reference-section" className="space-y-6 scroll-mt-32">
      {(session.definitions.length > 0 || session.theorems.length > 0) && (
        <section className="space-y-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-purple-600 mb-0.5">
              Part 2 • Key Reference
            </div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              Quick Concept &amp; Rule Summary
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[...session.definitions, ...session.theorems].map((block, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-1.5"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  {block.title}
                </div>
                <div className="text-xs sm:text-sm leading-relaxed text-slate-700">
                  <MathText text={block.content} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Formulas & Common Mistakes */}
      {(session.formulas.length > 0 || session.pitfalls.length > 0) && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
              <Sigma className="h-4 w-4 text-purple-600" />
              Formulas &amp; Common Mistakes ({session.formulas.length})
            </h2>
            <button
              type="button"
              onClick={() => setShowAllFormulas((v) => !v)}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 cursor-pointer"
            >
              {showAllFormulas ? 'Hide Cheat Box' : 'Show Cheat Box'}
            </button>
          </div>

          {showAllFormulas && (
            <div className="space-y-4">
              {session.formulas.length > 0 && (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {session.formulas.map((f) => (
                    <div
                      key={f.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-bold text-purple-800">{f.title}</span>
                        {f.highYield && (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-800 border border-amber-200">
                            Key
                          </span>
                        )}
                      </div>
                      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900">
                        <KatexBlock latex={f.latex} display />
                      </div>
                      {f.note && <p className="mt-1.5 text-xs text-slate-600">{f.note}</p>}
                    </div>
                  ))}
                </div>
              )}

              {session.pitfalls.length > 0 && (
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-800 mb-2">
                    <AlertTriangle className="h-4 w-4 text-rose-600" />
                    Watch Out For These Traps
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-rose-950">
                    {session.pitfalls.map((pit, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="font-bold text-rose-600 shrink-0">!</span>
                        <MathText text={pit} className="inline" />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      )}
      </div>

      {/* Interactive Practice Problems */}
      <section id="practice-section" className="space-y-4 scroll-mt-32">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-0.5">
                Part 3 • Practice &amp; Check
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Try It Yourself: Interactive Practice ({sessionProblems.length})
              </h2>
              <p className="text-xs text-slate-500">
                Start with Warm-Ups if included, then work through all 3 MSE1 exam papers.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 border border-emerald-200">
                {masteredCount} Got It!
              </span>
              {almostCount > 0 && (
                <span className="rounded-md bg-sky-50 px-2.5 py-1 font-semibold text-sky-700 border border-sky-200">
                  {almostCount} Almost There
                </span>
              )}
              {practiceCount > 0 && (
                <span className="rounded-md bg-amber-50 px-2.5 py-1 font-semibold text-amber-700 border border-amber-200">
                  {practiceCount} Need Practice
                </span>
              )}
            </div>
          </div>

          {sessionProblems.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setPaperTab('all')}
                className={`rounded-lg px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                  paperTab === 'all'
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                All ({sessionProblems.length})
              </button>
              {paperCounts.warmup > 0 && (
                <button
                  type="button"
                  onClick={() => setPaperTab('warmup')}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                    paperTab === 'warmup'
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Warm-Ups ({paperCounts.warmup})
                </button>
              )}
              {paperCounts.paper39 > 0 && (
                <button
                  type="button"
                  onClick={() => setPaperTab('paper39')}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                    paperTab === 'paper39'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Paper 39 ({paperCounts.paper39})
                </button>
              )}
              {paperCounts.paper36 > 0 && (
                <button
                  type="button"
                  onClick={() => setPaperTab('paper36')}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                    paperTab === 'paper36'
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Paper 36 ({paperCounts.paper36})
                </button>
              )}
              {paperCounts.paper64 > 0 && (
                <button
                  type="button"
                  onClick={() => setPaperTab('paper64')}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                    paperTab === 'paper64'
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Paper 64 ({paperCounts.paper64})
                </button>
              )}
            </div>
          )}
        </div>

        {sessionProblems.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
            This capstone subject covers WiseFlow exam formatting rules and overall review across
            all topics. Mark this subject completed when you feel confident with the checklist!
          </div>
        ) : (
          <div className="space-y-5">
            {filteredProblems.map((p, idx) => (
              <ProblemCard
                key={p.id}
                problem={p}
                indexLabel={`Practice #${idx + 1}`}
                status={getProblemStatus(p.id)}
                onStatusChange={setProblemStatus}
              />
            ))}
          </div>
        )}
      </section>

      {/* Next / Previous Subject Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
        {prevSession ? (
          <button
            type="button"
            onClick={() => onSelectSession(prevSession.id)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:border-indigo-400 hover:bg-slate-50 transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              Previous: {prevSession.number}. {prevSession.title}
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextSession && (
          <button
            type="button"
            onClick={() => onSelectSession(nextSession.id)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-500 shadow-xs transition cursor-pointer"
          >
            <span>
              Next Subject: {nextSession.number}. {nextSession.title}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
