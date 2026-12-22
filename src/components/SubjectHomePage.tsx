import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Code2,
  GraduationCap,
  Layers,
  Sigma,
  Sparkles,
} from 'lucide-react';
import { SESSIONS } from '../data/sessions';
import { ALL_LEARNING_PROBLEMS } from '../data/practiceProblems';
import { useStudyProgress } from '../hooks/useStudyProgress';
import { WEB_ALL_QUESTIONS, WEB_MODULES } from '../web/data';
import { useWebProgress } from '../web/hooks/useWebProgress';
import { AppRoute, buildHref } from '../utils/appRouter';

interface SubjectHomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export const SubjectHomePage: React.FC<SubjectHomePageProps> = ({ onNavigate }) => {
  const { getProblemStatus, isSessionReviewed } = useStudyProgress();
  const { getQuestionStatus, isModuleReviewed } = useWebProgress();

  const mathSummary = useMemo(() => {
    let mastered = 0;
    let flagged = 0;
    for (const p of ALL_LEARNING_PROBLEMS) {
      const st = getProblemStatus(p.id);
      if (st === 'mastered') mastered++;
      else if (st === 'needs_review' || st === 'almost_there') flagged++;
    }
    const lessonsDone = SESSIONS.filter((s) => isSessionReviewed(s.id)).length;
    const total = ALL_LEARNING_PROBLEMS.length;
    return {
      total,
      mastered,
      flagged,
      lessonsDone,
      pct: Math.round((mastered / Math.max(total, 1)) * 100),
    };
  }, [getProblemStatus, isSessionReviewed]);

  const webSummary = useMemo(() => {
    let mastered = 0;
    let review = 0;
    for (const q of WEB_ALL_QUESTIONS) {
      const st = getQuestionStatus(q.id);
      if (st === 'mastered') mastered++;
      else if (st === 'needs_review') review++;
    }
    const modulesDone = WEB_MODULES.filter((m) => isModuleReviewed(m.id)).length;
    const total = WEB_ALL_QUESTIONS.length;
    return {
      total,
      mastered,
      review,
      modulesDone,
      pct: Math.round((mastered / Math.max(total, 1)) * 100),
    };
  }, [getQuestionStatus, isModuleReviewed]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14 space-y-10">
        {/* Hero */}
        <header className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/40 to-sky-50/60 p-6 sm:p-9 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 font-bold text-indigo-800 border border-indigo-200">
              <GraduationCap className="h-3.5 w-3.5" />
              VIA Software Engineering • Semester 1
            </span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 font-semibold text-emerald-800 border border-emerald-200">
              Progress Saved Automatically
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Charlie&apos;s Study Hub
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600">
            Choose a course below to study step by step with beginner-friendly walkthroughs,
            interactive active recall, and searchable exam cheat sheets. Your Math and Web progress
            are stored independently in your browser.
          </p>
        </header>

        {/* Two Prominent Subject Cards */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Math (MSE1) Card */}
          <a
            href={buildHref('/math')}
            onClick={(e) => handleLinkClick(e, '/math')}
            className="group flex flex-col justify-between rounded-2xl border border-indigo-200 bg-white p-6 sm:p-7 shadow-xs hover:border-indigo-400 hover:shadow-md transition"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm group-hover:bg-indigo-500 transition">
                  <Sigma className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 border border-indigo-200">
                  MSE1 • 12 Subjects
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-indigo-700 transition">
                  Mathematics (MSE1)
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Functions &amp; logs, binary/hex, sets, probability &amp; Bayes, statistics,
                  linear algebra, derivatives, and gradients—with inline answer boxes, Khan Academy
                  videos, printable PDF notes, and TI-30X Pro guide.
                </p>
              </div>

              {/* Live Math Progress */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">Course Mastery</span>
                  <span className="text-sm font-bold text-indigo-600">{mathSummary.pct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all"
                    style={{ width: `${mathSummary.pct}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    <strong className="text-slate-900">{mathSummary.mastered}</strong>/
                    {mathSummary.total} problems mastered
                  </span>
                  <span>
                    <strong className="text-slate-900">{mathSummary.lessonsDone}</strong>/12
                    completed
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Calculator className="h-3.5 w-3.5 text-indigo-500" />
                <span>TI-30X Pro + 3 Exam Papers</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 group-hover:text-indigo-500">
                Study Math
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>

          {/* Web Development (WEB1) Card */}
          <a
            href={buildHref('/web')}
            onClick={(e) => handleLinkClick(e, '/web')}
            className="group flex flex-col justify-between rounded-2xl border border-sky-200 bg-white p-6 sm:p-7 shadow-xs hover:border-sky-400 hover:shadow-md transition"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-sm group-hover:bg-sky-500 transition">
                  <Code2 className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 border border-sky-200">
                  WEB1 • 12 Modules
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-sky-700 transition">
                  Web Development (WEB1)
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  HTML5 &amp; forms, CSS specificity &amp; box model, Flexbox/Grid &amp; responsive
                  design, accessibility, JavaScript, DOM &amp; Events, Web Storage, JSON &amp; Fetch
                  API—plus WISEflow MCQ &amp; debugging drills.
                </p>
              </div>

              {/* Live Web Progress */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">Course Mastery</span>
                  <span className="text-sm font-bold text-sky-600">{webSummary.pct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all"
                    style={{ width: `${webSummary.pct}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    <strong className="text-slate-900">{webSummary.mastered}</strong>/
                    {webSummary.total} questions mastered
                  </span>
                  <span>
                    <strong className="text-slate-900">{webSummary.modulesDone}</strong>/12
                    completed
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-sky-500" />
                <span>Predict Output • Spot Bug • Cheat Sheet</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-600 group-hover:text-sky-500">
                Study Web
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        </section>

        {/* Bottom Feature Strip */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-xs text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3">
            <Layers className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 mb-0.5">Clean Separation</div>
              Switch between `/math` and `/web` anytime using the top bar switcher without losing
              your place in either subject.
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3">
            <BookOpen className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 mb-0.5">Exam-Matched Formats</div>
              Interactive Math equation boxes and Web Predict-Output / Spot-the-Bug / WISEflow
              formats build real test fluency.
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 mb-0.5">Independent Storage</div>
              Math (`mse1_study_progress_v1`) and Web (`web1_study_progress_v1`) progress save
              separately in `localStorage`.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
