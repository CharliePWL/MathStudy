import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  Layers,
  Menu,
  RotateCcw,
  Sigma,
  Sparkles,
  X,
} from 'lucide-react';
import { STUDY_PLAN } from './data/studyPlan';
import { SESSIONS, getSessionById } from './data/sessions';
import { ALL_IMAGE_COUNT, PRACTICE_PROBLEMS } from './data/practiceProblems';
import { useStudyProgress } from './hooks/useStudyProgress';
import { SessionCard } from './components/SessionCard';
import { ProblemCard } from './components/ProblemCard';
import { FormulaSheetView } from './components/FormulaSheetView';
import { MockExamView } from './components/MockExamView';
import { FinalReviewView } from './components/FinalReviewView';
import { MathText } from './components/MathText';
import { ProblemStatus } from './types';

type ActiveTab = { type: 'day'; day: number } | { type: 'formulas' };
type DaySectionFilter = 'all' | 'notes' | 'problems';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>({ type: 'day', day: 1 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sectionFilter, setSectionFilter] = useState<DaySectionFilter>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ProblemStatus>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const {
    getProblemStatus,
    setProblemStatus,
    isSessionReviewed,
    toggleSessionReviewed,
    resetAllProgress,
  } = useStudyProgress();

  // Overall progress metrics
  const stats = useMemo(() => {
    const mastered = PRACTICE_PROBLEMS.filter((p) => getProblemStatus(p.id) === 'mastered').length;
    const needsReview = PRACTICE_PROBLEMS.filter(
      (p) => getProblemStatus(p.id) === 'needs_review'
    ).length;
    const reviewedSessions = SESSIONS.filter((s) => isSessionReviewed(s.id)).length;
    const totalTasks = PRACTICE_PROBLEMS.length + SESSIONS.length;
    const doneTasks = mastered + reviewedSessions;
    const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
    return { mastered, needsReview, reviewedSessions, pct };
  }, [getProblemStatus, isSessionReviewed]);

  // Helper to compute per-day completion percentage
  const getDayCompletion = (dayNum: number) => {
    const plan = STUDY_PLAN.find((d) => d.day === dayNum);
    if (!plan) return { pct: 0, label: '0%', flagged: 0 };

    if (plan.type === 'core') {
      const daySessions = plan.sessionIds;
      const dayProblems = PRACTICE_PROBLEMS.filter((p) => p.day === dayNum);
      const total = daySessions.length + dayProblems.length;
      const done =
        daySessions.filter((sid) => isSessionReviewed(sid)).length +
        dayProblems.filter((p) => getProblemStatus(p.id) === 'mastered').length;
      const flagged = dayProblems.filter((p) => getProblemStatus(p.id) === 'needs_review').length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return { pct, label: `${done}/${total}`, flagged };
    }

    if (plan.type === 'mock') {
      const hardProblems = PRACTICE_PROBLEMS.filter(
        (p) => p.difficulty === 'Hard' || getProblemStatus(p.id) === 'needs_review'
      );
      const done = hardProblems.filter((p) => getProblemStatus(p.id) === 'mastered').length;
      const pct = hardProblems.length > 0 ? Math.round((done / hardProblems.length) * 100) : 100;
      return { pct, label: `${done}/${hardProblems.length}`, flagged: stats.needsReview };
    }

    return {
      pct: stats.pct,
      label: `${stats.mastered}/${PRACTICE_PROBLEMS.length}`,
      flagged: stats.needsReview,
    };
  };

  const currentPlan =
    activeTab.type === 'day' ? STUDY_PLAN.find((d) => d.day === activeTab.day) : undefined;

  const daySessions = useMemo(() => {
    if (!currentPlan || currentPlan.type !== 'core') return [];
    return currentPlan.sessionIds
      .map((id) => getSessionById(id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
  }, [currentPlan]);

  const dayProblems = useMemo(() => {
    if (!currentPlan || currentPlan.type !== 'core') return [];
    return PRACTICE_PROBLEMS.filter((p) => p.day === currentPlan.day).filter((p) =>
      statusFilter === 'all' ? true : getProblemStatus(p.id) === statusFilter
    );
  }, [currentPlan, statusFilter, getProblemStatus]);

  const totalDayProblems = useMemo(() => {
    if (!currentPlan || currentPlan.type !== 'core') return 0;
    return PRACTICE_PROBLEMS.filter((p) => p.day === currentPlan.day).length;
  }, [currentPlan]);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      <div className="border-b border-slate-200 px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 leading-tight">MSE1 Final Prep</div>
            <div className="text-[11px] text-slate-500">12 Sessions • {ALL_IMAGE_COUNT} Exam Photos</div>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">Overall Readiness</span>
            <span className="font-bold text-indigo-600">{stats.pct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
            <span>
              <strong className="text-emerald-700">{stats.mastered}</strong>/{PRACTICE_PROBLEMS.length} solved
            </span>
            <span>
              <strong className="text-amber-700">{stats.needsReview}</strong> flagged
            </span>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5">
        <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          8-Day Study Plan
        </div>

        {STUDY_PLAN.map((d) => {
          const isActive = activeTab.type === 'day' && activeTab.day === d.day;
          const comp = getDayCompletion(d.day);

          return (
            <button
              key={d.day}
              type="button"
              onClick={() => {
                setActiveTab({ type: 'day', day: d.day });
                setSectionFilter('all');
                setStatusFilter('all');
                setMobileMenuOpen(false);
              }}
              className={`w-full rounded-xl px-3 py-2.5 text-left transition cursor-pointer border ${
                isActive
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-950 shadow-2xs'
                  : 'border-transparent bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : d.type === 'mock'
                        ? 'bg-rose-100 text-rose-700'
                        : d.type === 'final'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    {d.day}
                  </span>
                  <span className="truncate text-xs sm:text-sm font-semibold">{d.title}</span>
                </div>
                <span className="shrink-0 text-[11px] font-mono text-slate-500">
                  ~{d.estimatedHours}h
                </span>
              </div>

              <div className="mt-2 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      comp.pct === 100 ? 'bg-emerald-500' : 'bg-indigo-500'
                    }`}
                    style={{ width: `${comp.pct}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-500">{comp.label}</span>
                {comp.flagged > 0 && (
                  <span
                    className="rounded bg-amber-100 px-1 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-200"
                    title="Needs Review items"
                  >
                    {comp.flagged}!
                  </span>
                )}
              </div>
            </button>
          );
        })}

        <div className="pt-3 px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Reference Tools
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'formulas' });
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition cursor-pointer border ${
            activeTab.type === 'formulas'
              ? 'border-purple-300 bg-purple-50 text-purple-950'
              : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <span className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
            <Sigma className="h-4 w-4 text-purple-600" />
            Master Formula Sheet
          </span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 border border-slate-200">
            All
          </span>
        </button>
      </nav>

      {/* Footer Reset */}
      <div className="border-t border-slate-200 p-3">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:text-rose-700 hover:border-rose-300 hover:bg-rose-50 transition cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Saved Progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
              className="flex-1 rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-700 border border-slate-200 hover:bg-slate-200 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200 bg-white sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" />
          <aside
            className="relative z-50 w-72 max-w-[85vw] bg-white border-r border-slate-200 h-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-3 top-3 rounded-lg bg-slate-100 p-1.5 text-slate-600 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md px-4 py-3 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden rounded-lg border border-slate-300 bg-white p-2 text-slate-700 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="truncate">
              <div className="text-xs font-semibold text-indigo-600">
                VIA MSE1 • Beginner-Friendly Final Prep
              </div>
              <div className="truncate text-sm sm:text-base font-bold text-slate-900">
                {activeTab.type === 'formulas'
                  ? 'Master Formula Sheet'
                  : `Day ${currentPlan?.day}: ${currentPlan?.title}`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {stats.needsReview > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab({ type: 'day', day: 8 })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 px-2.5 py-1.5 text-xs font-semibold text-amber-800 border border-amber-300 hover:bg-amber-200/70 cursor-pointer"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Review Queue ({stats.needsReview})
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                setActiveTab((prev) =>
                  prev.type === 'formulas' ? { type: 'day', day: 1 } : { type: 'formulas' }
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-100 cursor-pointer"
            >
              <Sigma className="h-3.5 w-3.5 text-purple-600" />
              <span className="hidden sm:inline">
                {activeTab.type === 'formulas' ? 'Back to Study Plan' : 'Formula Sheet'}
              </span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {activeTab.type === 'formulas' && <FormulaSheetView />}

          {activeTab.type === 'day' && currentPlan?.type === 'mock' && (
            <MockExamView
              getProblemStatus={getProblemStatus}
              setProblemStatus={setProblemStatus}
            />
          )}

          {activeTab.type === 'day' && currentPlan?.type === 'final' && (
            <FinalReviewView
              getProblemStatus={getProblemStatus}
              setProblemStatus={setProblemStatus}
            />
          )}

          {activeTab.type === 'day' && currentPlan?.type === 'core' && (
            <div className="space-y-8">
              {/* Day Hero Banner */}
              <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/40 to-sky-50/50 p-5 sm:p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800 border border-indigo-200">
                        <Calendar className="h-3.5 w-3.5" />
                        Day {currentPlan.day} of 8
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200">
                        <Clock className="h-3.5 w-3.5 text-sky-600" />
                        Est. {currentPlan.estimatedHours} hrs
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200">
                        <Layers className="h-3.5 w-3.5 text-emerald-600" />
                        {daySessions.length} Sessions • {totalDayProblems} Exam Problems
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {currentPlan.title}
                    </h1>
                    <p className="text-sm text-slate-600">{currentPlan.subtitle}</p>
                  </div>

                  {/* Quick completion badge */}
                  {(() => {
                    const comp = getDayCompletion(currentPlan.day);
                    return (
                      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 min-w-[160px] shadow-2xs">
                        <div className="text-xs text-slate-500">Day {currentPlan.day} Progress</div>
                        <div className="mt-0.5 text-2xl font-bold text-slate-900">{comp.pct}%</div>
                        <div className="text-[11px] text-slate-500">{comp.label} tasks done</div>
                      </div>
                    );
                  })()}
                </div>

                {/* Daily Goals */}
                <div className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" /> Today&apos;s Goals
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                    {currentPlan.goals.map((g, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-indigo-600 font-bold">→</span>
                        <MathText text={g} />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Section Switcher */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        ['all', 'All Content'],
                        ['notes', `Session Notes (${daySessions.length})`],
                        ['problems', `Practice Problems (${totalDayProblems})`],
                      ] as [DaySectionFilter, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSectionFilter(key)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                          sectionFilter === key
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-indigo-400'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Session Summaries */}
              {(sectionFilter === 'all' || sectionFilter === 'notes') && (
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <BookOpen className="h-5 w-5 text-indigo-600" />
                    Course Session Notes &amp; Exam Traps
                  </div>
                  {daySessions.map((session) => (
                    <SessionCard
                      key={session.id}
                      session={session}
                      isReviewed={isSessionReviewed(session.id)}
                      onToggleReviewed={toggleSessionReviewed}
                    />
                  ))}
                </div>
              )}

              {/* Practice Problems */}
              {(sectionFilter === 'all' || sectionFilter === 'problems') && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                      <Flame className="h-5 w-5 text-amber-500" />
                      Day {currentPlan.day} Practice Exam Problems ({totalDayProblems})
                    </h2>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          ['all', 'All'],
                          ['unseen', 'Unseen'],
                          ['needs_review', 'Needs Review'],
                          ['mastered', 'Mastered'],
                        ] as ['all' | ProblemStatus, string][]
                      ).map(([st, label]) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                            statusFilter === st
                              ? 'bg-slate-800 text-white border-slate-800'
                              : 'bg-white text-slate-600 border-slate-300 hover:text-slate-900'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {dayProblems.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
                      <CheckCircle2 className="mx-auto h-6 w-6 text-slate-400 mb-1.5" />
                      No problems match this status filter for Day {currentPlan.day}.
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {dayProblems.map((problem, idx) => (
                        <ProblemCard
                          key={problem.id}
                          problem={problem}
                          status={getProblemStatus(problem.id)}
                          onStatusChange={setProblemStatus}
                          indexLabel={`Day ${currentPlan.day} • #${idx + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
