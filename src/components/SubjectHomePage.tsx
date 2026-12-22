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
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14 space-y-10">
        {/* Clean Light Header */}
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800 border border-indigo-200">
            <GraduationCap className="h-3.5 w-3.5" />
            VIA Software Engineering • Semester 1
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Charlie&apos;s Study Hub
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">
            Pick a subject below to study at your own pace with step-by-step guides, interactive
            practice problems, and searchable exam reference sheets. Math and Web save progress
            separately in your browser.
          </p>
        </header>

        {/* Two Subject Choice Cards */}
        <section aria-label="Subjects" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Math Card */}
          <a
            href={buildHref('/math')}
            onClick={(e) => handleLinkClick(e, '/math')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:border-indigo-400 hover:shadow-md transition"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs group-hover:bg-indigo-500 transition">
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
                <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Functions &amp; logs, binary/hex, sets, probability &amp; Bayes, statistics,
                  linear algebra, derivatives, and gradients—with inline answer boxes, Khan Academy
                  videos, printable PDF notes, and a TI-30X Pro guide.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">Course Mastery</span>
                  <span className="text-sm font-bold text-indigo-600">{mathSummary.pct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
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

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between min-h-[44px]">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Calculator className="h-3.5 w-3.5 text-indigo-600" />
                <span>TI-30X Pro + 3 Exam Papers</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 group-hover:text-indigo-500">
                Open Math
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>

          {/* Web Card */}
          <a
            href={buildHref('/web')}
            onClick={(e) => handleLinkClick(e, '/web')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:border-sky-400 hover:shadow-md transition"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs group-hover:bg-sky-500 transition">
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
                <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  HTML5 &amp; forms, CSS specificity &amp; box model, Flexbox/Grid &amp; responsive
                  design, accessibility, JavaScript, DOM &amp; Events, Web Storage, JSON &amp; Fetch
                  API—plus WISEflow MCQ &amp; debugging drills.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">Course Mastery</span>
                  <span className="text-sm font-bold text-sky-600">{webSummary.pct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-600 transition-all"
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

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between min-h-[44px]">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Sparkles className="h-3.5 w-3.5 text-sky-600" />
                <span>Predict Output • Spot Bug • Cheat Sheet</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-600 group-hover:text-sky-500">
                Open Web
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        </section>

        {/* Open Typographic Feature Row (no extra filler cards) */}
        <section
          aria-label="Key features"
          className="border-t border-slate-200 pt-8 grid grid-cols-1 gap-6 sm:grid-cols-3 text-sm text-slate-600"
        >
          <div className="flex items-start gap-3">
            <Layers className="h-4 w-4 text-indigo-600 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-slate-900">Instant Subject Switching</h3>
              <p className="mt-1">
                Move between <code>/math</code> and <code>/web</code> anytime via the top bar
                without losing your place.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <BookOpen className="h-4 w-4 text-sky-600 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-slate-900">WISEflow Exam Fluency</h3>
              <p className="mt-1">
                Inline Math equation boxes plus Web Predict-Output, Spot-Bug, and multi-select MCQ
                drills.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-slate-900">Isolated Progress Saving</h3>
              <p className="mt-1">
                Math (<code>mse1_study_progress_v1</code>) and Web (
                <code>web1_study_progress_v1</code>) progress persist separately in browser storage.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
