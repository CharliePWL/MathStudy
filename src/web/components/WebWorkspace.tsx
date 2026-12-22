import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  ExternalLink,
  Lightbulb,
  Menu,
  RotateCcw,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import {
  WEB_ALL_QUESTIONS,
  WEB_MODULES,
  getWebModuleById,
} from '../data';
import { useWebProgress } from '../hooks/useWebProgress';
import { WebModuleData, WebQuestionKind, WebUnitName } from '../types';
import { CodeHighlighter } from './CodeHighlighter';
import { WebQuestionCard } from './WebQuestionCard';
import { WebCheatSheetView } from './WebCheatSheetView';
import { WebText } from './WebText';

type WebTab =
  | { type: 'overview' }
  | { type: 'module'; moduleId: string }
  | { type: 'review' }
  | { type: 'cheatsheet' };

const WEB_TAB_STORAGE_KEY = 'web1_active_tab_v1';

const WEB_UNIT_ORDER: { unit: WebUnitName; badge: string; accent: string }[] = [
  {
    unit: 'HTML & Web Basics',
    badge: 'bg-sky-100 text-sky-800 border-sky-200',
    accent: 'border-sky-200 bg-sky-50/40',
  },
  {
    unit: 'CSS & Layout',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    accent: 'border-indigo-200 bg-indigo-50/40',
  },
  {
    unit: 'Design & Accessibility',
    badge: 'bg-teal-100 text-teal-800 border-teal-200',
    accent: 'border-teal-200 bg-teal-50/40',
  },
  {
    unit: 'JavaScript & DOM',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    accent: 'border-amber-200 bg-amber-50/40',
  },
  {
    unit: 'APIs, Data & Exam Prep',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    accent: 'border-emerald-200 bg-emerald-50/40',
  },
];

function loadSavedWebTab(): WebTab {
  try {
    const raw = localStorage.getItem(WEB_TAB_STORAGE_KEY);
    if (!raw) return { type: 'overview' };
    const parsed = JSON.parse(raw) as { type?: string; moduleId?: string };
    if (parsed.type === 'module' && parsed.moduleId && getWebModuleById(parsed.moduleId)) {
      return { type: 'module', moduleId: parsed.moduleId };
    }
    if (parsed.type === 'review') return { type: 'review' };
    if (parsed.type === 'cheatsheet') return { type: 'cheatsheet' };
    return { type: 'overview' };
  } catch {
    return { type: 'overview' };
  }
}

type KindFilter = 'all' | 'predict_output' | 'spot_bug' | 'drag_drop' | 'concepts_exam';

export const WebWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WebTab>(() => loadSavedWebTab());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [kindFilter, setKindFilter] = useState<KindFilter>('all');

  const {
    getQuestionStatus,
    setQuestionStatus,
    isModuleReviewed,
    toggleModuleReviewed,
    resetWebProgress,
  } = useWebProgress();

  useEffect(() => {
    try {
      localStorage.setItem(WEB_TAB_STORAGE_KEY, JSON.stringify(activeTab));
    } catch {
      // Ignore storage quota errors
    }
  }, [activeTab]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setKindFilter('all');
  }, [activeTab]);

  const stats = useMemo(() => {
    let mastered = 0;
    let needsReview = 0;
    let unseen = 0;
    for (const q of WEB_ALL_QUESTIONS) {
      const st = getQuestionStatus(q.id);
      if (st === 'mastered') mastered++;
      else if (st === 'needs_review') needsReview++;
      else unseen++;
    }
    const modulesDone = WEB_MODULES.filter((m) => isModuleReviewed(m.id)).length;
    return {
      total: WEB_ALL_QUESTIONS.length,
      mastered,
      needsReview,
      unseen,
      modulesDone,
      pct: Math.round((mastered / Math.max(WEB_ALL_QUESTIONS.length, 1)) * 100),
    };
  }, [getQuestionStatus, isModuleReviewed]);

  const reviewQuestions = useMemo(
    () => WEB_ALL_QUESTIONS.filter((q) => getQuestionStatus(q.id) === 'needs_review'),
    [getQuestionStatus]
  );

  const activeModule: WebModuleData | undefined =
    activeTab.type === 'module' ? getWebModuleById(activeTab.moduleId) : undefined;

  const filteredModuleQuestions = useMemo(() => {
    if (!activeModule) return [];
    const examKinds = new Set<WebQuestionKind>([
      'conceptual',
      'mcq_single',
      'mcq_multi',
      'true_false',
      'fill_blanks',
    ]);
    return activeModule.questions.filter((q) => {
      if (kindFilter === 'predict_output') return q.kind === 'predict_output';
      if (kindFilter === 'spot_bug') return q.kind === 'spot_bug';
      if (kindFilter === 'drag_drop') return q.kind === 'fill_blanks' || q.kind === 'match';
      if (kindFilter === 'concepts_exam') return examKinds.has(q.kind);
      return true;
    });
  }, [activeModule, kindFilter]);

  const activeIdx = activeModule ? WEB_MODULES.findIndex((m) => m.id === activeModule.id) : -1;
  const prevMod = activeIdx > 0 ? WEB_MODULES[activeIdx - 1] : null;
  const nextMod =
    activeIdx >= 0 && activeIdx < WEB_MODULES.length - 1 ? WEB_MODULES[activeIdx + 1] : null;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4 overflow-y-auto bg-white">
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'overview' });
            setSidebarOpen(false);
          }}
          className="flex w-full items-center gap-2.5 px-1 text-left cursor-pointer group"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm group-hover:bg-sky-500 transition">
            <Code2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 leading-tight">
              Web Development (WEB1)
            </div>
            <div className="text-[11px] font-medium text-sky-600">
              HTML, CSS, JS, DOM &amp; Fetch
            </div>
          </div>
        </button>

        {/* Overview Button */}
        <button
          type="button"
          onClick={() => {
            setActiveTab({ type: 'overview' });
            setSidebarOpen(false);
          }}
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-bold border transition cursor-pointer ${
            activeTab.type === 'overview'
              ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
              : 'bg-sky-50/70 text-sky-900 border-sky-200 hover:bg-sky-100/70'
          }`}
        >
          <span className="flex items-center gap-2">
            <Compass className="h-4 w-4" />
            Web Course Roadmap
          </span>
          <span
            className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
              activeTab.type === 'overview' ? 'bg-sky-500 text-white' : 'bg-white text-sky-700'
            }`}
          >
            {WEB_MODULES.length}
          </span>
        </button>

        {/* Progress Bar */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">Web Mastery</span>
            <span className="font-bold text-sky-600">{stats.pct}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-sky-600 transition-all duration-300"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>
              {stats.mastered}/{stats.total} Mastered
            </span>
            {stats.needsReview > 0 ? (
              <span className="text-amber-600 font-semibold">{stats.needsReview} review</span>
            ) : (
              <span>{stats.modulesDone}/12 modules</span>
            )}
          </div>
        </div>

        {/* Modules grouped by Unit */}
        <div className="space-y-3">
          {WEB_UNIT_ORDER.map((group) => {
            const mods = WEB_MODULES.filter((m) => m.unit === group.unit);
            if (mods.length === 0) return null;
            return (
              <div key={group.unit} className="space-y-1">
                <div className="px-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {group.unit}
                </div>
                {mods.map((mod) => {
                  const modMastered = mod.questions.filter(
                    (q) => getQuestionStatus(q.id) === 'mastered'
                  ).length;
                  const modDone = isModuleReviewed(mod.id);
                  const isActive = activeTab.type === 'module' && activeTab.moduleId === mod.id;
                  const pct =
                    mod.questions.length > 0
                      ? Math.round((modMastered / mod.questions.length) * 100)
                      : modDone
                      ? 100
                      : 0;
                  const cleanTitle = mod.title.replace(/^\d+\s*·\s*/, '');

                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setActiveTab({ type: 'module', moduleId: mod.id });
                        setSidebarOpen(false);
                      }}
                      className={`w-full rounded-xl px-2.5 py-2 text-left transition cursor-pointer border ${
                        isActive
                          ? 'bg-sky-50 border-sky-300 shadow-2xs'
                          : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                              isActive
                                ? 'bg-sky-600 text-white'
                                : modDone
                                ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {mod.number}
                          </span>
                          <span
                            className={`text-xs font-semibold truncate ${
                              isActive ? 'text-sky-950' : 'text-slate-800'
                            }`}
                          >
                            {cleanTitle}
                          </span>
                        </div>
                        {modDone && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                      </div>

                      {mod.questions.length > 0 && (
                        <div className="mt-1.5 flex items-center gap-2">
                          <div className="h-1 flex-1 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                modMastered === mod.questions.length
                                  ? 'bg-emerald-500'
                                  : 'bg-sky-500'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-medium text-slate-400">
                            {modMastered}/{mod.questions.length}
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Review Queue & Quick Reference */}
        <div className="space-y-1.5 pt-2 border-t border-slate-200">
          <div className="px-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Practice &amp; Reference
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab({ type: 'review' });
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'review'
                ? 'bg-amber-500 text-white border-amber-500 shadow-2xs'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="h-3.5 w-3.5" />
              Needs Review Queue
            </span>
            {stats.needsReview > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  activeTab.type === 'review'
                    ? 'bg-white text-amber-600'
                    : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}
              >
                {stats.needsReview}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab({ type: 'cheatsheet' });
              setSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'cheatsheet'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                : 'bg-indigo-50/70 text-indigo-900 border-indigo-200 hover:bg-indigo-100/70'
            }`}
          >
            <span className="flex items-center gap-2">
              <BookMarked className="h-3.5 w-3.5" />
              Quick Reference Sheet
            </span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 mt-4 border-t border-slate-200 space-y-2.5">
        <a
          href="https://kasperknop.github.io/WEB1/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:border-sky-300 hover:text-sky-700 transition"
        >
          <span>Official WEB1 Site</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-500 hover:text-rose-600 hover:border-rose-300 transition cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Web Progress
          </button>
        ) : (
          <div className="rounded-lg border border-rose-300 bg-rose-50 p-2 space-y-2">
            <p className="text-[11px] text-rose-800 text-center font-medium">
              Clear Web progress only?
            </p>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  resetWebProgress();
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
      {/* Sub-bar */}
      <div className="sticky top-12 z-20 border-b border-slate-200 bg-white/95 backdrop-blur px-4 py-2.5 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden cursor-pointer"
            aria-label="Open Web menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-semibold text-slate-800 truncate">
            {activeTab.type === 'overview'
              ? 'WEB1 • Full Front-End Study Guide'
              : activeTab.type === 'module' && activeModule
              ? `Module ${activeModule.number} • ${activeModule.title.replace(/^\d+\s*·\s*/, '')}`
              : activeTab.type === 'review'
              ? `Needs Review Queue (${stats.needsReview})`
              : 'Web Quick Reference & Cheat Sheet'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab({ type: 'review' })}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'review'
                ? 'bg-amber-500 text-white border-amber-500'
                : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
            }`}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Review Queue</span> ({stats.needsReview})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab({ type: 'cheatsheet' })}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
              activeTab.type === 'cheatsheet'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Cheat Sheet</span>
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200 bg-white sticky top-[5.75rem] h-[calc(100vh-5.75rem)]">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="relative z-10 w-72 max-w-[85vw] bg-white border-r border-slate-200 h-full shadow-xl">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Close Web menu"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebarContent}
            </aside>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-4xl space-y-8">
            {activeTab.type === 'overview' && (
              <div className="space-y-8">
                {/* Hero */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-6">
                    <div className="max-w-2xl space-y-3">
                      <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 border border-sky-200">
                        <Code2 className="h-3.5 w-3.5" />
                        IT-WEB1 • VIA University College (12 Modules)
                      </div>
                      <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                        Web Development Study Guide
                      </h1>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                        Learn HTML, CSS, responsive layouts, accessibility, JavaScript, DOM &amp;
                        Events, Web Storage, JSON, and Fetch API step by step—plus{' '}
                        <strong className="text-slate-900">
                          {stats.total} active-recall questions
                        </strong>{' '}
                        featuring <strong className="text-purple-800">Predict the Output</strong>,{' '}
                        <strong className="text-rose-800">Spot &amp; Fix Bug</strong>, and{' '}
                        WISEflow exam drills (1 hour, Flowlock, no tools allowed, 40 questions).
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveTab({ type: 'module', moduleId: 'w01' })}
                          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 shadow-xs transition cursor-pointer"
                        >
                          <BookOpen className="h-4 w-4" />
                          Start Module 01: Web &amp; HTML
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab({ type: 'cheatsheet' })}
                          className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-800 hover:bg-indigo-50 shadow-2xs transition cursor-pointer"
                        >
                          <BookMarked className="h-4 w-4" />
                          Open Cheat Sheet
                        </button>
                      </div>
                    </div>

                    <div className="w-full sm:w-60 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Web Progress
                        </span>
                        <span className="text-xl font-bold text-sky-600">{stats.pct}%</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-sky-600 transition-all"
                          style={{ width: `${stats.pct}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5">
                          <div className="text-emerald-700 font-medium">Mastered</div>
                          <div className="font-bold text-emerald-900 text-sm">
                            {stats.mastered}/{stats.total}
                          </div>
                        </div>
                        <div className="rounded-lg bg-sky-50 border border-sky-200 px-2.5 py-1.5">
                          <div className="text-sky-700 font-medium">Modules</div>
                          <div className="font-bold text-sky-900 text-sm">
                            {stats.modulesDone}/12
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Module Progression by Unit (Anti-cardified open section headers) */}
                <div className="space-y-8">
                  {WEB_UNIT_ORDER.map((group) => {
                    const mods = WEB_MODULES.filter((m) => m.unit === group.unit);
                    if (mods.length === 0) return null;
                    return (
                      <section
                        key={group.unit}
                        className="border-t border-slate-200 pt-6 first:border-t-0 first:pt-0 space-y-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-block rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${group.badge}`}
                          >
                            {group.unit}
                          </span>
                          <span className="text-xs text-slate-500">{mods.length} modules</span>
                        </div>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                          {mods.map((mod) => {
                            const done = mod.questions.filter(
                              (q) => getQuestionStatus(q.id) === 'mastered'
                            ).length;
                            const reviewed = isModuleReviewed(mod.id);
                            const pct =
                              mod.questions.length > 0
                                ? Math.round((done / mod.questions.length) * 100)
                                : 0;

                            return (
                              <button
                                key={mod.id}
                                type="button"
                                onClick={() => setActiveTab({ type: 'module', moduleId: mod.id })}
                                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-sky-400 hover:shadow-sm transition cursor-pointer"
                              >
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 border border-sky-200">
                                      Module {mod.number}
                                    </span>
                                    {reviewed ? (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                                        <CheckCircle2 className="h-3 w-3" /> Completed
                                      </span>
                                    ) : (
                                      <span className="text-[11px] text-slate-400">
                                        {mod.questions.length} Qs
                                      </span>
                                    )}
                                  </div>
                                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition">
                                    {mod.title.replace(/^\d+\s*·\s*/, '')}
                                  </h3>
                                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                                    {mod.overview.replace(/\*\*|`/g, '')}
                                  </p>
                                </div>

                                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                                  <div className="flex items-center gap-2">
                                    <div className="h-1.5 flex-1 rounded-full bg-slate-100 overflow-hidden">
                                      <div
                                        className="h-full rounded-full bg-emerald-500 transition-all"
                                        style={{ width: `${pct}%` }}
                                      />
                                    </div>
                                    <span className="text-[11px] font-semibold text-slate-500">
                                      {done}/{mod.questions.length}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between text-xs font-semibold text-sky-600">
                                    <span>Open Module</span>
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
            )}

            {activeTab.type === 'module' && activeModule && (
              <div className="space-y-8">
                {/* Module Hero */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-sky-100 px-3 py-1 font-bold text-sky-800 border border-sky-200">
                          Module {activeModule.number} of 12
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700 border border-slate-200">
                          {activeModule.unit}
                        </span>
                        <a
                          href={activeModule.courseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sky-600 hover:underline font-medium"
                        >
                          Course Page <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        {activeModule.title.replace(/^\d+\s*·\s*/, '')}
                      </h1>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleModuleReviewed(activeModule.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                        isModuleReviewed(activeModule.id)
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500 hover:text-emerald-700'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {isModuleReviewed(activeModule.id)
                        ? 'Module Completed ✓'
                        : 'Mark Module Completed'}
                    </button>
                  </div>

                  {/* Overview + Objectives */}
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <div className="rounded-xl border border-sky-200/80 bg-white/95 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 mb-1.5">
                        <Compass className="h-4 w-4" />
                        Core Concept Summary
                      </div>
                      <div className="text-sm text-slate-700">
                        <WebText text={activeModule.overview} />
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white/95 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1.5">
                        <Target className="h-4 w-4" />
                        Learning Objectives
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                        {activeModule.learningObjectives.map((obj, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="text-indigo-600 font-bold shrink-0">✓</span>
                            <WebText text={obj} className="inline" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Key Rules + Exam Traps */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-2.5">
                    <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-indigo-700">
                      <Sparkles className="h-4 w-4" />
                      Key Syntax &amp; Rules
                    </h2>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                      {activeModule.keyConcepts.map((kc, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-indigo-600 font-bold shrink-0">•</span>
                          <WebText text={kc} className="inline" />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 shadow-2xs space-y-2.5">
                    <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-rose-800">
                      <AlertTriangle className="h-4 w-4 text-rose-600" />
                      Common Exam Traps
                    </h2>
                    <ul className="space-y-2 text-xs sm:text-sm text-rose-950">
                      {activeModule.examTraps.map((trap, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-rose-600 font-bold shrink-0">!</span>
                          <WebText text={trap} className="inline" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Walkthrough */}
                {activeModule.walkthrough.length > 0 && (
                  <section className="space-y-4">
                    <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
                      <BookOpen className="h-5 w-5 text-sky-600" />
                      Step-by-Step Guide &amp; Code Examples
                    </h2>
                    <div className="space-y-4">
                      {activeModule.walkthrough.map((step, i) => (
                        <div
                          key={i}
                          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3"
                        >
                          <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                          <div className="text-sm text-slate-700">
                            <WebText text={step.explanation} />
                          </div>
                          {step.codeBlock && (
                            <CodeHighlighter
                              code={step.codeBlock.code}
                              language={step.codeBlock.language}
                              label={step.codeBlock.label}
                            />
                          )}
                          {step.keyTakeaway && (
                            <div className="flex gap-2 rounded-xl border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-sky-950">
                              <Lightbulb className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                              <div>
                                <span className="font-bold text-sky-900">Key takeaway: </span>
                                <WebText text={step.keyTakeaway} className="inline" />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Module Quick Reference */}
                {activeModule.cheatSheet.length > 0 && (
                  <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
                    <h2 className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
                      <BookMarked className="h-4 w-4 text-indigo-600" />
                      Module {activeModule.number} Quick Reference ({activeModule.cheatSheet.length})
                    </h2>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      {activeModule.cheatSheet.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-indigo-800">{item.item}</span>
                            <span className="text-[10px] font-semibold uppercase text-slate-500">
                              {item.category}
                            </span>
                          </div>
                          <div className="rounded-lg bg-white px-2.5 py-1.5 font-mono text-xs text-indigo-800 border border-slate-200 overflow-x-auto">
                            {item.syntax}
                          </div>
                          <p className="text-xs text-slate-600">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Active Recall Practice */}
                <section className="space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                          Active Recall Practice ({activeModule.questions.length})
                        </h2>
                        <p className="text-xs text-slate-500">
                          Predict outputs, spot bugs, and drill exam-style questions before revealing
                          solutions.
                        </p>
                      </div>
                      <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                        {
                          activeModule.questions.filter(
                            (q) => getQuestionStatus(q.id) === 'mastered'
                          ).length
                        }{' '}
                        / {activeModule.questions.length} Mastered
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
                      {(
                        [
                          ['all', `All (${activeModule.questions.length})`],
                          ['predict_output', 'Predict Output'],
                          ['spot_bug', 'Spot & Fix Bug'],
                          ['drag_drop', 'Drag & Drop'],
                          ['concepts_exam', 'Concepts & Exam MCQ'],
                        ] as [KindFilter, string][]
                      ).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setKindFilter(val)}
                          className={`rounded-lg px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                            kindFilter === val
                              ? 'bg-sky-600 text-white border-sky-600'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {filteredModuleQuestions.map((q, idx) => (
                      <WebQuestionCard
                        key={q.id}
                        question={q}
                        indexLabel={`Q${idx + 1}`}
                        status={getQuestionStatus(q.id)}
                        onStatusChange={setQuestionStatus}
                      />
                    ))}
                  </div>
                </section>

                {/* Module Navigation */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                  {prevMod ? (
                    <button
                      type="button"
                      onClick={() => setActiveTab({ type: 'module', moduleId: prevMod.id })}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:border-sky-400 hover:bg-slate-50 transition cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>
                        Prev: {prevMod.number}. {prevMod.title.replace(/^\d+\s*·\s*/, '')}
                      </span>
                    </button>
                  ) : (
                    <div />
                  )}
                  {nextMod && (
                    <button
                      type="button"
                      onClick={() => setActiveTab({ type: 'module', moduleId: nextMod.id })}
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-sky-500 shadow-xs transition cursor-pointer"
                    >
                      <span>
                        Next: {nextMod.number}. {nextMod.title.replace(/^\d+\s*·\s*/, '')}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeTab.type === 'review' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
                  <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 border border-amber-200 mb-2">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Web Review Queue
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Questions Flagged For Review ({reviewQuestions.length})
                  </h1>
                  <p className="mt-1 text-sm text-slate-600">
                    Every Web question you mark as <strong>Needs Review</strong> collects here until
                    you mark it <strong>Mastered</strong>.
                  </p>
                </div>

                {reviewQuestions.length === 0 ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 mb-2" />
                    <p className="text-base font-semibold text-emerald-950">
                      Your Web Review Queue is empty!
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Mark any tricky HTML, CSS, JS, or Fetch question as &ldquo;Needs Review&rdquo;
                      to drill it here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {reviewQuestions.map((q, idx) => {
                      const mod = getWebModuleById(q.moduleId);
                      return (
                        <div key={q.id} className="space-y-1.5">
                          {mod && (
                            <div className="flex justify-end px-1">
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveTab({ type: 'module', moduleId: mod.id })
                                }
                                className="text-xs font-semibold text-sky-600 hover:text-sky-500 cursor-pointer"
                              >
                                Open Module {mod.number} →
                              </button>
                            </div>
                          )}
                          <WebQuestionCard
                            question={q}
                            indexLabel={`Review #${idx + 1}`}
                            moduleTitle={mod ? `M${mod.number}` : undefined}
                            status={getQuestionStatus(q.id)}
                            onStatusChange={setQuestionStatus}
                          />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab.type === 'cheatsheet' && <WebCheatSheetView />}
          </div>
        </main>
      </div>
    </div>
  );
};
