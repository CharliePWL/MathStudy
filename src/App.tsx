import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  ExternalLink,
  FileText,
  GraduationCap,
  Menu,
  RotateCcw,
  Sigma,
  X,
} from 'lucide-react';
import { SESSIONS, getSessionById } from './data/sessions';
import { ALL_LEARNING_PROBLEMS, PRACTICE_PROBLEMS } from './data/practiceProblems';
import { useStudyProgress } from './hooks/useStudyProgress';
import { LessonPage } from './components/LessonPage';
import { CurriculumHomeView } from './components/CurriculumHomeView';
import { MockExamView } from './components/MockExamView';
import { FinalReviewView } from './components/FinalReviewView';
import { FormulaSheetView } from './components/FormulaSheetView';
import { NotesView } from './components/NotesView';
import { CalculatorModal } from './components/CalculatorModal';
import { CalculatorGuideView } from './components/CalculatorGuideView';

type ActiveTab =
  | { type: 'home' }
  | { type: 'lesson'; sessionId: string }
  | { type: 'practice-exam' }
  | { type: 'review-queue' }
  | { type: 'notes' }
  | { type: 'formulas' }
  | { type: 'calculator-guide' };

const ACTIVE_TAB_STORAGE_KEY = 'mse1_active_tab_v2';

const UNIT_GROUPS = [
  { label: 'Unit 1 • Foundations & Numbers', ids: ['s01', 's02', 's03'] },
  { label: 'Unit 2 • Counting, Odds & Stats', ids: ['s04', 's05', 's06'] },
  { label: 'Unit 3 • Linear Algebra & Matrices', ids: ['s07', 's08', 's09'] },
  { label: 'Unit 4 • Calculus & Exam Rules', ids: ['s10', 's11', 's12'] },
];

function loadSavedTab(): ActiveTab {
  try {
    const raw =
      localStorage.getItem(ACTIVE_TAB_STORAGE_KEY) ??
      localStorage.getItem('mse1_active_tab_v1');
    if (!raw) return { type: 'home' };
    const parsed = JSON.parse(raw) as {
      type?: string;
      sessionId?: string;
      day?: number;
    };
    if (parsed.type === 'home') return { type: 'home' };
    if (parsed.type === 'lesson' && parsed.sessionId && getSessionById(parsed.sessionId)) {
      return { type: 'lesson', sessionId: parsed.sessionId };
    }
    if (parsed.type === 'practice-exam') return { type: 'practice-exam' };
    if (parsed.type === 'review-queue') return { type: 'review-queue' };
    if (parsed.type === 'notes') return { type: 'notes' };
    if (parsed.type === 'formulas') return { type: 'formulas' };
    if (parsed.type === 'calculator-guide') return { type: 'calculator-guide' };
    if (parsed.type === 'day') {
      if (parsed.day === 7) return { type: 'practice-exam' };
      if (parsed.day === 8) return { type: 'review-queue' };
      return { type: 'home' };
    }
    return { type: 'home' };
  } catch {
    return { type: 'home' };
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => loadSavedTab());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const {
    getProblemStatus,
    setProblemStatus,
    isSessionReviewed,
    toggleSessionReviewed,
    resetAllProgress,
  } = useStudyProgress();

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, JSON.stringify(activeTab));
    } catch {
      // Ignore storage quota errors
    }
  }, [activeTab]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const overallStats = useMemo(() => {
    let mastered = 0;
    let almostThere = 0;
    let needsReview = 0;
    for (const p of ALL_LEARNING_PROBLEMS) {
      const st = getProblemStatus(p.id);
      if (st === 'mastered') mastered++;
      else if (st === 'almost_there') almostThere++;
      else if (st === 'needs_review') needsReview++;
    }
    const lessonsDone = SESSIONS.filter((s) => isSessionReviewed(s.id)).length;
    return {
      total: ALL_LEARNING_PROBLEMS.length,
      mastered,
      almostThere,
      needsReview,
      flaggedTotal: almostThere + needsReview,
      lessonsDone,
      pct: Math.round((mastered / Math.max(ALL_LEARNING_PROBLEMS.length, 1)) * 100),
    };
  }, [getProblemStatus, isSessionReviewed]);

  const openLesson = (sessionId: string) => {
    setActiveTab({ type: 'lesson', sessionId });
    setSidebarOpen(false);
  };

  const activeSession =
    activeTab.type === 'lesson' ? getSessionById(activeTab.sessionId) : undefined;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4 overflow-y-auto bg-white">
      <div className="space-y-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'home' });
            setSidebarOpen(false);
          }}
          className="flex w-full items-center gap-2.5 px-1 text-left cursor-pointer group"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm group-hover:bg-indigo-500 transition">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 leading-tight">
              Charlie&apos;s Math Site
            </div>
            <div className="text-[11px] font-medium text-indigo-600">
              Complete MSE1 Learning Guide
            </div>
          </div>
        </button>

        {/* Course Roadmap Overview Button */}
        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'home' });
            setSidebarOpen(false);
          }}
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-bold border transition cursor-pointer ${
            activeTab.type === 'home'
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
              : 'bg-indigo-50/60 text-indigo-900 border-indigo-200 hover:bg-indigo-100/70'
          }`}
        >
          <span className="flex items-center gap-2">
            <Compass className="h-4 w-4" />
            Course Roadmap (Start Here)
          </span>
          <span
            className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
              activeTab.type === 'home' ? 'bg-indigo-500 text-white' : 'bg-white text-indigo-700'
            }`}
          >
            12
          </span>
        </button>

        {/* Overall Progress Bar */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">Overall Mastery</span>
            <span className="font-bold text-indigo-600">{overallStats.pct}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${overallStats.pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>
              {overallStats.mastered}/{overallStats.total} Got It!
            </span>
            {overallStats.flaggedTotal > 0 ? (
              <span className="text-amber-600 font-semibold">
                {overallStats.flaggedTotal} to review
              </span>
            ) : (
              <span>{overallStats.lessonsDone}/12 lessons</span>
            )}
          </div>
        </div>

        {/* Subjects Grouped by Unit (Learn From Scratch) */}
        <div className="space-y-3">
          {UNIT_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              <div className="px-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {group.label}
              </div>
              {group.ids.map((id) => {
                const session = getSessionById(id);
                if (!session) return null;
                const sessionProblems = ALL_LEARNING_PROBLEMS.filter(
                  (p) => p.sessionId === session.id
                );
                const masteredCount = sessionProblems.filter(
                  (p) => getProblemStatus(p.id) === 'mastered'
                ).length;
                const isLessonDone = isSessionReviewed(session.id);
                const isActive = activeTab.type === 'lesson' && activeTab.sessionId === session.id;
                const barPct =
                  sessionProblems.length > 0
                    ? Math.round((masteredCount / sessionProblems.length) * 100)
                    : isLessonDone
                    ? 100
                    : 0;

                return (
                  <button
                    key={session.id}
                    type="button"
                    onClick={() => openLesson(session.id)}
                    className={`w-full rounded-xl px-2.5 py-2 text-left transition cursor-pointer border ${
                      isActive
                        ? 'bg-indigo-50 border-indigo-300 shadow-2xs'
                        : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                            isActive
                              ? 'bg-indigo-600 text-white'
                              : isLessonDone
                              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {session.number}
                        </span>
                        <span
                          className={`text-xs font-semibold truncate ${
                            isActive ? 'text-indigo-950' : 'text-slate-800'
                          }`}
                        >
                          {session.title}
                        </span>
                      </div>

                      {isLessonDone && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      )}
                    </div>

                    {sessionProblems.length > 0 && (
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-1 flex-1 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              masteredCount === sessionProblems.length
                                ? 'bg-emerald-500'
                                : 'bg-indigo-500'
                            }`}
                            style={{ width: `${barPct}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-slate-400">
                          {masteredCount}/{sessionProblems.length}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Practice & Study Tools */}
        <div className="space-y-1.5 pt-2 border-t border-slate-200">
          <div className="px-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Practice &amp; Study Tools
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab({ type: 'practice-exam' });
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'practice-exam'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="flex items-center gap-2">
              <ClipboardCheck className="h-3.5 w-3.5" />
              Practice Exams (3 Papers)
            </span>
            <span
              className={`text-[10px] ${
                activeTab.type === 'practice-exam' ? 'text-indigo-100' : 'text-slate-500'
              }`}
            >
              {PRACTICE_PROBLEMS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab({ type: 'review-queue' });
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'review-queue'
                ? 'bg-amber-500 text-white border-amber-500 shadow-2xs'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="h-3.5 w-3.5" />
              Need Practice Queue
            </span>
            {overallStats.flaggedTotal > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  activeTab.type === 'review-queue'
                    ? 'bg-white text-amber-600'
                    : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}
              >
                {overallStats.flaggedTotal}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab({ type: 'notes' });
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'notes'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-emerald-50/70 text-emerald-900 border-emerald-200 hover:bg-emerald-100/70'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileText className="h-3.5 w-3.5" />
              Notes &amp; PDF Download
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab({ type: 'formulas' });
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'formulas'
                ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sigma className="h-3.5 w-3.5" />
              Master Formula Sheet
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab({ type: 'calculator-guide' });
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'calculator-guide'
                ? 'bg-sky-600 text-white border-sky-600 shadow-2xs'
                : 'bg-sky-50/70 text-sky-900 border-sky-200 hover:bg-sky-100/70'
            }`}
          >
            <span className="flex items-center gap-2">
              <Calculator className="h-3.5 w-3.5" />
              TI-30X Pro Guide
            </span>
          </button>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="pt-4 mt-4 border-t border-slate-200 space-y-2.5">
        <a
          href="https://rbrooksdk.github.io/MSE1_26/Sessions/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:border-indigo-300 hover:text-indigo-700 transition"
        >
          <span>Official Course Site</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-500 hover:text-rose-600 hover:border-rose-300 transition cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Saved Progress
          </button>
        ) : (
          <div className="rounded-lg border border-rose-300 bg-rose-50 p-2 space-y-2">
            <p className="text-[11px] text-rose-800 text-center font-medium">
              Clear all checkmarks &amp; progress?
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                }}
                className="flex-1 rounded bg-rose-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-rose-500 cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="flex-1 rounded bg-white px-2 py-1 text-[11px] font-medium text-slate-700 border border-slate-300 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden">
        <div className="flex h-14 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <BookOpen className="h-4 w-4 text-indigo-600 shrink-0 hidden sm:block" />
              <span className="font-semibold text-slate-900 truncate">
                {activeTab.type === 'home'
                  ? "Charlie's Math Site • Complete MSE1 Learning Guide"
                  : activeTab.type === 'lesson' && activeSession
                  ? `Subject ${activeSession.number} • ${activeSession.title}`
                  : activeTab.type === 'practice-exam'
                  ? 'Practice Exam Studio (Paper 39, Paper 36 & Paper 64)'
                  : activeTab.type === 'review-queue'
                  ? 'Need Practice Queue & Cheat Sheet'
                  : activeTab.type === 'notes'
                  ? 'Easy Notes, Exam Solutions & Printable PDF'
                  : activeTab.type === 'calculator-guide'
                  ? 'TI-30X Pro MathPrint Guide for MSE1'
                  : 'Master Formula Sheet'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {overallStats.flaggedTotal > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab({ type: 'review-queue' })}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 transition cursor-pointer"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Review Queue ({overallStats.flaggedTotal})
              </button>
            )}

            <button
              type="button"
              onClick={() => setActiveTab({ type: 'notes' })}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                activeTab.type === 'notes'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Notes &amp; PDF</span>
            </button>

            <button
              type="button"
              onClick={() => setCalcOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:bg-slate-50 transition cursor-pointer"
              title="Open TI-30X Pro MathPrint simulator"
            >
              <Calculator className="h-3.5 w-3.5 text-indigo-600" />
              <span className="hidden sm:inline">TI-30X Pro</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab({ type: 'formulas' })}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                activeTab.type === 'formulas'
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Sigma className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Formulas</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200 bg-white sticky top-14 h-[calc(100vh-3.5rem)] print:hidden">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden print:hidden">
            <div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="relative z-10 w-72 max-w-[85vw] bg-white border-r border-slate-200 h-full shadow-xl">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebarContent}
            </aside>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8 print:p-0">
          <div className="mx-auto max-w-4xl print:max-w-none">
            {activeTab.type === 'home' && (
              <CurriculumHomeView
                isLessonCompleted={isSessionReviewed}
                getProblemStatus={getProblemStatus}
                onSelectSession={openLesson}
                onOpenPracticeExam={() => setActiveTab({ type: 'practice-exam' })}
                onOpenReviewQueue={() => setActiveTab({ type: 'review-queue' })}
                onOpenNotes={() => setActiveTab({ type: 'notes' })}
                onOpenFormulas={() => setActiveTab({ type: 'formulas' })}
                onOpenCalculatorGuide={() => setActiveTab({ type: 'calculator-guide' })}
              />
            )}

            {activeTab.type === 'lesson' && activeSession && (
              <LessonPage
                session={activeSession}
                isLessonCompleted={isSessionReviewed(activeSession.id)}
                onToggleLessonCompleted={toggleSessionReviewed}
                getProblemStatus={getProblemStatus}
                setProblemStatus={setProblemStatus}
                onSelectSession={openLesson}
              />
            )}

            {activeTab.type === 'practice-exam' && (
              <MockExamView
                problems={PRACTICE_PROBLEMS}
                getProblemStatus={getProblemStatus}
                setProblemStatus={setProblemStatus}
              />
            )}

            {activeTab.type === 'review-queue' && (
              <FinalReviewView
                getProblemStatus={getProblemStatus}
                setProblemStatus={setProblemStatus}
                onSelectSession={openLesson}
              />
            )}

            {activeTab.type === 'notes' && <NotesView />}

            {activeTab.type === 'formulas' && <FormulaSheetView />}

            {activeTab.type === 'calculator-guide' && (
              <CalculatorGuideView onOpenCalculator={() => setCalcOpen(true)} />
            )}
          </div>
        </main>
      </div>

      {/* Built-In TI-30X Pro MathPrint Simulator Modal */}
      <CalculatorModal
        isOpen={calcOpen}
        onClose={() => setCalcOpen(false)}
        onOpenGuide={() => {
          setCalcOpen(false);
          setActiveTab({ type: 'calculator-guide' });
        }}
      />
    </div>
  );
}

export default App;
