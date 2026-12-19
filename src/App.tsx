import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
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
import { ALL_LEARNING_PROBLEMS, PRACTICE_PROBLEMS } from './data/practiceProblems';
import { useStudyProgress } from './hooks/useStudyProgress';
import { LessonPage } from './components/LessonPage';
import { SessionCard } from './components/SessionCard';
import { ProblemCard } from './components/ProblemCard';
import { FormulaSheetView } from './components/FormulaSheetView';
import { MockExamView } from './components/MockExamView';
import { FinalReviewView } from './components/FinalReviewView';
import { NotesView } from './components/NotesView';
import { CalculatorModal } from './components/CalculatorModal';
import { MathText } from './components/MathText';
import { ProblemStatus } from './types';

type ActiveTab =
  | { type: 'lesson'; sessionId: string }
  | { type: 'day'; day: number }
  | { type: 'notes' }
  | { type: 'formulas' };

type DaySectionFilter = 'all' | 'notes' | 'problems';

const LAST_TAB_STORAGE_KEY = 'mse1_last_tab_v1';

function loadSavedTab(): ActiveTab {
  try {
    const raw = localStorage.getItem(LAST_TAB_STORAGE_KEY);
    if (!raw) return { type: 'lesson', sessionId: 's01' };
    const parsed = JSON.parse(raw) as Partial<ActiveTab>;
    if (
      parsed.type === 'lesson' &&
      typeof parsed.sessionId === 'string' &&
      SESSIONS.some((s) => s.id === parsed.sessionId)
    ) {
      return { type: 'lesson', sessionId: parsed.sessionId };
    }
    if (parsed.type === 'day' && typeof parsed.day === 'number') {
      return { type: 'day', day: parsed.day };
    }
    if (parsed.type === 'formulas') {
      return { type: 'formulas' };
    }
    if (parsed.type === 'notes') {
      return { type: 'notes' };
    }
  } catch {
    // Ignore storage read errors
  }
  return { type: 'lesson', sessionId: 's01' };
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => loadSavedTab());
  const [calcOpen, setCalcOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScheduleDays, setShowScheduleDays] = useState(false);
  const [sectionFilter, setSectionFilter] = useState<DaySectionFilter>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ProblemStatus>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(LAST_TAB_STORAGE_KEY, JSON.stringify(activeTab));
    } catch {
      // Ignore storage write errors
    }
  }, [activeTab]);

  const {
    getProblemStatus,
    setProblemStatus,
    isSessionReviewed,
    toggleSessionReviewed,
    resetAllProgress,
  } = useStudyProgress();

  // Overall progress across lessons + all learning problems
  const stats = useMemo(() => {
    const mastered = ALL_LEARNING_PROBLEMS.filter(
      (p) => getProblemStatus(p.id) === 'mastered'
    ).length;
    const needsReview = ALL_LEARNING_PROBLEMS.filter(
      (p) => getProblemStatus(p.id) === 'needs_review'
    ).length;
    const completedLessons = SESSIONS.filter((s) => isSessionReviewed(s.id)).length;
    const totalTasks = ALL_LEARNING_PROBLEMS.length + SESSIONS.length;
    const doneTasks = mastered + completedLessons;
    const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
    return { mastered, needsReview, completedLessons, pct };
  }, [getProblemStatus, isSessionReviewed]);

  const getSubjectCompletion = (sessionId: string) => {
    const probs = ALL_LEARNING_PROBLEMS.filter((p) => p.sessionId === sessionId);
    const lessonDone = isSessionReviewed(sessionId) ? 1 : 0;
    const probsDone = probs.filter((p) => getProblemStatus(p.id) === 'mastered').length;
    const flagged = probs.filter((p) => getProblemStatus(p.id) === 'needs_review').length;
    const pct =
      probs.length > 0
        ? Math.round((probsDone / probs.length) * 100)
        : lessonDone
        ? 100
        : 0;
    return { pct, probsDone, totalProbs: probs.length, lessonDone: lessonDone === 1, flagged };
  };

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
      label: `${stats.mastered}/${ALL_LEARNING_PROBLEMS.length}`,
      flagged: stats.needsReview,
    };
  };

  const currentSession =
    activeTab.type === 'lesson' ? getSessionById(activeTab.sessionId) : undefined;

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

  const headerTitle = useMemo(() => {
    if (activeTab.type === 'lesson' && currentSession) {
      return `Subject ${currentSession.number}: ${currentSession.title}`;
    }
    if (activeTab.type === 'formulas') return 'Master Formula Sheet';
    if (activeTab.type === 'notes') return 'Complete Notes & PDF Guide';
    if (activeTab.type === 'day' && currentPlan) {
      return `Day ${currentPlan.day}: ${currentPlan.title}`;
    }
    return "Charlie's Math Site";
  }, [activeTab, currentSession, currentPlan]);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      <div className="border-b border-slate-200 px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 leading-tight">Charlie's Math Site</div>
            <div className="text-[11px] text-slate-500">
              {SESSIONS.length} Subjects • {ALL_LEARNING_PROBLEMS.length} Practice Problems
            </div>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">Course Progress</span>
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
              <strong className="text-emerald-700">{stats.completedLessons}</strong>/{SESSIONS.length} lessons
            </span>
            <span>
              <strong className="text-indigo-700">{stats.mastered}</strong>/{ALL_LEARNING_PROBLEMS.length} solved
            </span>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5">
        <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Subjects (Start From Scratch)
        </div>

        {SESSIONS.map((s) => {
          const isActive = activeTab.type === 'lesson' && activeTab.sessionId === s.id;
          const comp = getSubjectCompletion(s.id);

          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActiveTab({ type: 'lesson', sessionId: s.id });
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full rounded-xl px-3 py-2 text-left transition cursor-pointer border ${
                isActive
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-950 shadow-2xs'
                  : 'border-transparent bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : comp.pct === 100
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    {s.number}
                  </span>
                  <span className="truncate text-xs sm:text-[13px] font-semibold">{s.title}</span>
                </div>
                {comp.flagged > 0 && (
                  <span
                    className="rounded bg-amber-100 px-1 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-200"
                    title="Problems needing practice"
                  >
                    {comp.flagged}!
                  </span>
                )}
              </div>

              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      comp.pct === 100 ? 'bg-emerald-500' : 'bg-indigo-500'
                    }`}
                    style={{ width: `${comp.pct}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  {comp.totalProbs > 0
                    ? `${comp.probsDone}/${comp.totalProbs}`
                    : comp.lessonDone
                    ? 'Done'
                    : 'Notes'}
                </span>
              </div>
            </button>
          );
        })}

        {/* Practice & Reference Tools */}
        <div className="pt-3 px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Tools &amp; Practice Modes
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'notes' });
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-left transition cursor-pointer border ${
            activeTab.type === 'notes'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <span className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold">
            <FileText className="h-4 w-4 text-emerald-600" />
            Study Notes &amp; PDF
          </span>
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
            PDF
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'formulas' });
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-left transition cursor-pointer border ${
            activeTab.type === 'formulas'
              ? 'border-purple-300 bg-purple-50 text-purple-950'
              : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <span className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold">
            <Sigma className="h-4 w-4 text-purple-600" />
            Master Formula Sheet
          </span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 border border-slate-200">
            All
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'day', day: 8 });
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-left transition cursor-pointer border ${
            activeTab.type === 'day' && activeTab.day === 8
              ? 'border-amber-300 bg-amber-50 text-amber-950'
              : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <span className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            Practice Queue &amp; Cheat Sheet
          </span>
          {stats.needsReview > 0 && (
            <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-200">
              {stats.needsReview}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'day', day: 7 });
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-left transition cursor-pointer border ${
            activeTab.type === 'day' && activeTab.day === 7
              ? 'border-rose-300 bg-rose-50 text-rose-950'
              : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <span className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold">
            <Flame className="h-4 w-4 text-rose-600" />
            Mixed Practice Exam (4h)
          </span>
        </button>

        {/* Optional 8-Day Study Schedule */}
        <button
          type="button"
          onClick={() => setShowScheduleDays((v) => !v)}
          className="w-full flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            8-Day Cram Schedule
          </span>
          <span>{showScheduleDays ? '−' : '+'}</span>
        </button>

        {showScheduleDays && (
          <div className="space-y-1 pl-2">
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
                  className={`w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition cursor-pointer border ${
                    isActive
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">
                    Day {d.day}: {d.title}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 ml-2">{comp.label}</span>
                </button>
              );
            })}
          </div>
        )}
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
    <div className="min-h-screen bg-slate-50 text-slate-900 flex print:block print:bg-white">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200 bg-white sticky top-0 h-screen print:hidden">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex print:hidden"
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
      <div className="flex-1 min-w-0 flex flex-col print:block">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md px-4 py-3 sm:px-6 flex items-center justify-between gap-3 print:hidden">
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
              <div className="truncate text-sm sm:text-base font-bold text-slate-900">
                {headerTitle}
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
                Need Practice ({stats.needsReview})
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                setActiveTab((prev) =>
                  prev.type === 'notes' ? { type: 'lesson', sessionId: 's01' } : { type: 'notes' }
                )
              }
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                activeTab.type === 'notes'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
              title="Complete Study Notes & PDF Download"
            >
              <FileText className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Notes &amp; PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setCalcOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 border border-indigo-200 hover:bg-indigo-100 cursor-pointer"
              title="Open Scientific Calculator & Binary/Hex Converter"
            >
              <Calculator className="h-3.5 w-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Calculator</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveTab((prev) =>
                  prev.type === 'formulas'
                    ? { type: 'lesson', sessionId: 's01' }
                    : { type: 'formulas' }
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-100 cursor-pointer"
            >
              <Sigma className="h-3.5 w-3.5 text-purple-600" />
              <span className="hidden sm:inline">
                {activeTab.type === 'formulas' ? 'Back to Lessons' : 'Formula Sheet'}
              </span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8 print:max-w-none print:p-0">
          {activeTab.type === 'lesson' && currentSession && (
            <LessonPage
              session={currentSession}
              isLessonCompleted={isSessionReviewed(currentSession.id)}
              onToggleLessonCompleted={toggleSessionReviewed}
              getProblemStatus={getProblemStatus}
              setProblemStatus={setProblemStatus}
              onSelectSession={(sessionId) => setActiveTab({ type: 'lesson', sessionId })}
            />
          )}

          {activeTab.type === 'notes' && <NotesView />}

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
                        {daySessions.length} Sessions • {totalDayProblems} Problems
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {currentPlan.title}
                    </h1>
                    <p className="text-sm text-slate-600">{currentPlan.subtitle}</p>
                  </div>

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
                      Day {currentPlan.day} Practice Problems ({totalDayProblems})
                    </h2>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          ['all', 'All'],
                          ['mastered', 'Got It!'],
                          ['almost_there', 'Almost There'],
                          ['needs_review', 'Need Practice'],
                          ['unseen', 'Not Tried'],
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

      <CalculatorModal isOpen={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
}

export default App;
