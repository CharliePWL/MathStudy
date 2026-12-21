import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  FileText,
  Filter,
  HelpCircle,
  Lightbulb,
  Printer,
  Search,
  Sigma,
  Sparkles,
} from 'lucide-react';
import { ALL_LEARNING_PROBLEMS, PRACTICE_PROBLEMS } from '../data/practiceProblems';
import { SESSIONS } from '../data/sessions';
import { ProblemSourcePaper } from '../types';
import { LinearAlgebraMatrixGuide } from './LinearAlgebraMatrixGuide';
import { CalculusRescueGuide } from './CalculusRescueGuide';
import { StatisticsGuide } from './StatisticsGuide';
import { LinearAlgebraExtrasGuide } from './LinearAlgebraExtrasGuide';
import { ExamCheatSummary } from './ExamCheatSummary';
import { KatexBlock, MathText } from './MathText';
import { VisualDiagram } from './VisualDiagram';
import { WhiteboardCard } from './WhiteboardCard';

const DIFFICULTY_LABELS: Record<'Core' | 'Medium' | 'Hard', string> = {
  Core: 'Beginner',
  Medium: 'Intermediate',
  Hard: 'Challenge',
};

const SOURCE_BADGES: Record<ProblemSourcePaper, { label: string; style: string }> = {
  warmup: { label: 'Warm-Up', style: 'bg-teal-50 text-teal-700 border-teal-200' },
  paper39: { label: 'Paper 39', style: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  paper36: { label: 'Paper 36', style: 'bg-purple-50 text-purple-700 border-purple-200' },
  paper64: { label: 'Paper 64', style: 'bg-sky-50 text-sky-800 border-sky-200' },
};

type PaperFilter = 'all' | ProblemSourcePaper;

export const NotesView: React.FC = () => {
  const [selectedSessionId, setSelectedSessionId] = useState<string>('all');
  const [paperFilter, setPaperFilter] = useState<PaperFilter>('all');
  const [query, setQuery] = useState<string>('');
  const [showCheatSummary, setShowCheatSummary] = useState<boolean>(true);
  const [showSectionGuides, setShowSectionGuides] = useState<boolean>(true);
  const [showCheatFormulas, setShowCheatFormulas] = useState<boolean>(true);
  const [showQuestions, setShowQuestions] = useState<boolean>(true);
  const [showVisualSketches, setShowVisualSketches] = useState<boolean>(true);
  const [showCalculusRescue, setShowCalculusRescue] = useState<boolean>(true);

  const paperCounts = useMemo(() => {
    const counts: Record<ProblemSourcePaper, number> = {
      warmup: 0,
      paper39: 0,
      paper36: 0,
      paper64: 0,
    };
    for (const p of ALL_LEARNING_PROBLEMS) {
      if (p.sourcePaper) counts[p.sourcePaper]++;
    }
    return counts;
  }, []);

  const problemsSource = useMemo(() => {
    if (paperFilter === 'all') return ALL_LEARNING_PROBLEMS;
    return ALL_LEARNING_PROBLEMS.filter((p) => p.sourcePaper === paperFilter);
  }, [paperFilter]);

  const visibleData = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SESSIONS.filter((s) => selectedSessionId === 'all' || s.id === selectedSessionId)
      .map((session) => {
        const sessionProblems = problemsSource.filter((p) => p.sessionId === session.id);
        if (!q) {
          return {
            session,
            problems: sessionProblems,
            sectionMatched: paperFilter === 'all' || sessionProblems.length > 0,
          };
        }
        const sectionMatched =
          (paperFilter === 'all' || sessionProblems.length > 0) &&
          (session.title.toLowerCase().includes(q) ||
            session.overview.toLowerCase().includes(q) ||
            session.keyConcepts.some((c) => c.toLowerCase().includes(q)) ||
            session.formulas.some(
              (f) => f.title.toLowerCase().includes(q) || (f.note?.toLowerCase().includes(q) ?? false)
            ));
        const matchingProblems = sessionProblems.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.prompt.toLowerCase().includes(q) ||
            p.examQuestionNumber.toLowerCase().includes(q) ||
            (p.helpText?.toLowerCase().includes(q) ?? false) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        );
        return {
          session,
          problems: sectionMatched ? sessionProblems : matchingProblems,
          sectionMatched: sectionMatched || matchingProblems.length > 0,
        };
      })
      .filter((entry) => entry.sectionMatched);
  }, [selectedSessionId, paperFilter, query, problemsSource]);

  const isFiltered =
    selectedSessionId !== 'all' || paperFilter !== 'all' || query.trim() !== '';

  const triggerPdfDownload = (mode: 'current' | 'full') => {
    const runPrint = () => {
      const originalTitle = document.title;
      document.title =
        mode === 'full' || (selectedSessionId === 'all' && paperFilter === 'all')
          ? 'Charlies_Math_Site_Complete_Notes_and_Practice_Guide'
          : `Charlies_Math_Site_Section_${selectedSessionId.replace('s', '')}_Notes`;
      const restore = () => {
        document.title = originalTitle;
        window.removeEventListener('afterprint', restore);
      };
      window.addEventListener('afterprint', restore);
      window.print();
      window.setTimeout(restore, 5000);
    };

    if (mode === 'full' && isFiltered) {
      setSelectedSessionId('all');
      setPaperFilter('all');
      setQuery('');
      setShowCheatSummary(true);
      setShowSectionGuides(true);
      setShowCheatFormulas(true);
      setShowQuestions(true);
      setShowVisualSketches(true);
      setShowCalculusRescue(true);
      window.setTimeout(runPrint, 120);
      return;
    }

    runPrint();
  };

  return (
    <div className="space-y-8">
      {/* Screen Header & PDF Controls */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/50 to-emerald-50/40 p-5 sm:p-7 shadow-xs print:border-slate-300 print:bg-white print:shadow-none print:p-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800 border border-indigo-200 print:bg-slate-100 print:text-slate-800 print:border-slate-300">
              <FileText className="h-3.5 w-3.5" />
              Complete Study Notes &amp; Exam Walkthroughs
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Charlie&apos;s Math Site — Full Course Notes &amp; How-To Guide
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Simple, plain-English notes for all {SESSIONS.length} sections plus complete
              &ldquo;How-To&rdquo; guides and step-by-step solutions for all{' '}
              {ALL_LEARNING_PROBLEMS.length} questions ({PRACTICE_PROBLEMS.length} exam problems
              across Paper 39, Paper 36 &amp; Paper 64 plus {paperCounts.warmup} starter warm-ups).
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 print:hidden">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => triggerPdfDownload('full')}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-emerald-500 transition cursor-pointer"
              >
                <Download className="h-4 w-4" />
                {isFiltered ? `Download Complete PDF (All ${SESSIONS.length})` : 'Download Notes as PDF'}
              </button>
              {isFiltered && (
                <button
                  type="button"
                  onClick={() => triggerPdfDownload('current')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-indigo-700 hover:bg-indigo-50 transition cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  Print Filtered View
                </button>
              )}
            </div>
            <p className="text-[11px] text-slate-500">
              In the dialog, pick <strong>Save as PDF</strong> (keep &ldquo;Background graphics&rdquo; on for color boxes).
            </p>
          </div>
        </div>

        {/* Filter & Content Toggles (hidden in PDF) */}
        <div className="mt-5 pt-4 border-t border-slate-200/80 space-y-3 print:hidden">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes, formulas, or exam question (e.g. Bayes, RREF, Q20, log)..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <select
              value={selectedSessionId}
              onChange={(e) => setSelectedSessionId(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 focus:border-indigo-500 focus:outline-none cursor-pointer"
            >
              <option value="all">All {SESSIONS.length} Sections (Full PDF)</option>
              {SESSIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  Section {s.number}: {s.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
              <Filter className="h-3.5 w-3.5" />
              Exam Paper:
            </span>
            {(
              [
                ['all', `All Sources (${ALL_LEARNING_PROBLEMS.length})`],
                ['warmup', `Warm-Ups (${paperCounts.warmup})`],
                ['paper39', `Paper 39 (${paperCounts.paper39})`],
                ['paper36', `Paper 36 (${paperCounts.paper36})`],
                ['paper64', `Paper 64 (${paperCounts.paper64})`],
              ] as [PaperFilter, string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setPaperFilter(val)}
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

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700">
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showCheatSummary}
                onChange={(e) => setShowCheatSummary(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Page-1 Cheat Sheet
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showSectionGuides}
                onChange={(e) => setShowSectionGuides(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Section Notes &amp; Walkthroughs
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showCheatFormulas}
                onChange={(e) => setShowCheatFormulas(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Formulas &amp; Common Traps
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showQuestions}
                onChange={(e) => setShowQuestions(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Practice Test Questions (&ldquo;How-To&rdquo; + Solutions)
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showVisualSketches}
                onChange={(e) => setShowVisualSketches(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Color-Coded Visual Sketches
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showCalculusRescue}
                onChange={(e) => setShowCalculusRescue(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              End-of-Sheet Calculus &amp; Gradients Rescue Guide
            </label>
          </div>
        </div>
      </div>

      {/* Quick Section Contents Map */}
      {visibleData.length > 1 && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs print-avoid-break">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Contents — Jump to Any Section
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {showCheatSummary && (
              <a
                href="#notes-cheat-sheet"
                className="flex items-center justify-between rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs hover:bg-indigo-100/70 transition"
              >
                <span className="font-bold text-indigo-900 truncate">
                  ★ Page-1 Master Cheat Sheet
                </span>
                <span className="ml-2 shrink-0 rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-indigo-700 border border-indigo-200">
                  01–12
                </span>
              </a>
            )}
            {visibleData.map(({ session, problems }) => (
              <a
                key={session.id}
                href={`#notes-${session.id}`}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs hover:border-indigo-300 hover:bg-indigo-50/50 transition"
              >
                <span className="font-semibold text-slate-800 truncate">
                  {session.number}. {session.title}
                </span>
                <span className="ml-2 shrink-0 rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600 border border-slate-200">
                  {problems.length} Qs
                </span>
              </a>
            ))}
            {showCalculusRescue && (
              <a
                href="#notes-calculus-rescue"
                className="flex items-center justify-between rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-2 text-xs hover:bg-sky-100/70 transition"
              >
                <span className="font-bold text-sky-900 truncate">
                  ★ Calculus &amp; Gradients Rescue Guide
                </span>
                <span className="ml-2 shrink-0 rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-sky-700 border border-sky-200">
                  S10–11
                </span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Page-1 Emergency Exam Cheat Sheet */}
      {showCheatSummary &&
        !query.trim() &&
        selectedSessionId === 'all' &&
        paperFilter === 'all' && <ExamCheatSummary />}

      {/* Sections */}
      {visibleData.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500 space-y-3">
          <p>
            No notes or questions matched
            {query.trim() ? <> &ldquo;{query}&rdquo;</> : ' the selected filters'}. Clear filters to
            show all {SESSIONS.length} sections.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSessionId('all');
              setPaperFilter('all');
              setQuery('');
            }}
            className="inline-flex items-center rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {visibleData.map(({ session, problems }, secIdx) => (
            <article
              key={session.id}
              id={`notes-${session.id}`}
              className={`space-y-5 scroll-mt-20 ${
                visibleData.length > 1 && secIdx > 0 ? 'print-section-start' : ''
              }`}
            >
              {/* Section Banner */}
              <div className="rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6 shadow-xs print-avoid-break">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800 border border-indigo-200">
                    <BookOpen className="h-3.5 w-3.5" />
                    Section {session.number}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {session.week} • {problems.length}{' '}
                    {problems.length === 1 ? 'Question' : 'Questions'} Covered
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{session.title}</h2>
                <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/40 p-3.5 text-sm text-slate-800">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1">
                    <Compass className="h-3.5 w-3.5" />
                    The Big Idea (Plain English)
                  </div>
                  <MathText text={session.overview} />
                </div>

                {showSectionGuides && session.keyConcepts.length > 0 && (
                  <div className="mt-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Key Takeaways at a Glance
                    </div>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      {session.keyConcepts.map((kc, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-indigo-600 font-bold shrink-0">•</span>
                          <MathText text={kc} className="inline" />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Linear Algebra & Statistics Visual Guides */}
              {showSectionGuides && session.id === 's06' && <StatisticsGuide />}
              {showSectionGuides && session.id === 's07' && <LinearAlgebraMatrixGuide />}
              {showSectionGuides && (session.id === 's08' || session.id === 's09') && (
                <LinearAlgebraExtrasGuide />
              )}

              {/* WiseFlow Exam Traps Visual Card for Section 12 */}
              {showSectionGuides && showVisualSketches && session.id === 's12' && (
                <WhiteboardCard id="s12" label="Exam Box Traps Visual" />
              )}

              {/* Intuitive Section Walkthrough & Notes */}
              {showSectionGuides && (session.walkthrough?.length ?? 0) > 0 && (
                <div className="space-y-4">
                  <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
                    <Sparkles className="h-4 w-4 text-indigo-600" />
                    Step-by-Step Intuitive Notes — {session.title}
                  </h3>
                  {(session.walkthrough ?? []).map((step, stepIdx) => (
                    <div
                      key={stepIdx}
                      className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3 shadow-2xs print-avoid-break"
                    >
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">
                        {step.title}
                      </h4>
                      <div className="text-sm leading-relaxed text-slate-700">
                        <MathText text={step.explanation} />
                      </div>
                      {step.visual && <VisualDiagram id={step.visual} />}
                      {step.workedExample && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-2 text-sm">
                          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                            Quick Worked Example
                          </div>
                          <div className="font-medium text-slate-900">
                            <MathText text={step.workedExample.problem} />
                          </div>
                          <div className="rounded-lg border border-emerald-200/80 bg-white p-3 text-slate-800">
                            <MathText text={step.workedExample.solution} />
                          </div>
                        </div>
                      )}
                      {step.whyItWorks && (
                        <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-sky-950 flex gap-2">
                          <Lightbulb className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                          <div>
                            <span className="font-semibold text-sky-900">Good to know: </span>
                            <MathText text={step.whyItWorks} className="inline" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Quick Concept Cards (Definitions & Rules) */}
              {showSectionGuides && (session.definitions.length > 0 || session.theorems.length > 0) && (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {[...session.definitions, ...session.theorems].map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs print-avoid-break"
                    >
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1.5">
                        {item.title}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <MathText text={item.content} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Key Formulas & Common Traps */}
              {showCheatFormulas && (
                <div className="space-y-4">
                  {session.formulas.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-900">
                        <Sigma className="h-4 w-4 text-purple-600" />
                        Key Formulas — Section {session.number}
                      </h3>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {session.formulas.map((f) => (
                          <div
                            key={f.id}
                            className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs print-avoid-break"
                          >
                            <div className="text-xs font-semibold text-purple-800 mb-1.5">
                              {f.title}
                            </div>
                            <div className="overflow-x-auto rounded-lg bg-slate-50 px-3 py-2 border border-slate-200/80 text-slate-900">
                              <KatexBlock latex={f.latex} display />
                            </div>
                            {f.note && <p className="mt-1.5 text-xs text-slate-600">{f.note}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {session.pitfalls.length > 0 && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 print-avoid-break">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800 mb-2">
                        <AlertTriangle className="h-4 w-4 text-rose-600" />
                        Common Mistakes &amp; Exam Traps
                      </div>
                      <ul className="space-y-1.5 text-sm text-rose-950">
                        {session.pitfalls.map((pit, pIdx) => (
                          <li key={pIdx} className="flex gap-2">
                            <span className="text-rose-600 font-bold shrink-0">!</span>
                            <MathText text={pit} className="inline" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Full Practice Test Questions & "How-To" Walkthroughs */}
              {showQuestions && problems.length > 0 && (
                <div className="space-y-4 pt-1">
                  <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Practice Test Questions &amp; How-To Guide ({problems.length})
                  </h3>

                  <div className="space-y-5">
                    {problems.map((problem) => (
                      <div
                        key={problem.id}
                        className="rounded-xl border border-slate-300 bg-white overflow-hidden shadow-2xs"
                      >
                        {/* Problem Question Header & Prompt */}
                        <div className="border-b border-slate-200 bg-slate-50/80 px-4 py-3 sm:px-5 print-avoid-break">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-xs font-bold text-indigo-800 border border-indigo-200">
                                {problem.examQuestionNumber}
                              </span>
                              {problem.sourcePaper && (
                                <span
                                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold border ${SOURCE_BADGES[problem.sourcePaper].style}`}
                                >
                                  {SOURCE_BADGES[problem.sourcePaper].label}
                                </span>
                              )}
                              <span className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-600 border border-slate-200">
                                {DIFFICULTY_LABELS[problem.difficulty]}
                              </span>
                            </div>
                            <span className="text-[11px] font-medium text-slate-500">
                              Format: {problem.wiseFlowFormatHint}
                            </span>
                          </div>
                          <h4 className="mt-1.5 text-base font-bold text-slate-900">
                            {problem.title}
                          </h4>
                        </div>

                        <div className="p-4 sm:p-5 space-y-4">
                          {/* Question Statement + Embedded Graph/Diagram/Table */}
                          <div className="text-sm text-slate-800">
                            <MathText text={problem.prompt} />
                            {problem.visual && <VisualDiagram id={problem.visual} />}
                          </div>

                          {/* How to Approach This Problem & Quick Hints */}
                          {(problem.helpText || (problem.hints?.length ?? 0) > 0) && (
                            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-sm text-slate-800 space-y-2 print-avoid-break">
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-800">
                                <HelpCircle className="h-3.5 w-3.5 text-sky-600" />
                                How to Approach This Problem
                              </div>
                              {problem.helpText && <MathText text={problem.helpText} />}
                              {problem.hints && problem.hints.length > 0 && (
                                <div className="pt-2 border-t border-sky-200/80 space-y-1 text-xs sm:text-sm">
                                  <div className="font-bold text-amber-800 flex items-center gap-1">
                                    <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                                    Quick Hints:
                                  </div>
                                  <ul className="space-y-1 pl-4 list-disc text-slate-700">
                                    {problem.hints.map((hint, hIdx) => (
                                      <li key={hIdx}>
                                        <MathText text={hint} className="inline" />
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Color-Coded Visual Sketch */}
                          {showVisualSketches && <WhiteboardCard id={problem.id} />}

                          {/* Full Step-by-Step Explanation */}
                          <div className="space-y-2">
                            <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                              Full Step-by-Step Solution
                            </div>
                            {problem.steps.map((st, stIdx) => (
                              <div
                                key={stIdx}
                                className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm print-avoid-break"
                              >
                                <div className="font-semibold text-indigo-800 mb-1">
                                  Step {stIdx + 1}: {st.title}
                                </div>
                                <MathText text={st.content} />
                              </div>
                            ))}
                          </div>

                          {/* Final Answer */}
                          <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 print-avoid-break">
                            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 mr-2">
                              Final Answer:
                            </span>
                            <MathText text={problem.finalAnswer} className="inline font-medium" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}

          {/* Dumbed-Down Calculus & Gradients Rescue Guide at End of Sheet */}
          {showCalculusRescue &&
            (selectedSessionId === 'all' ||
              selectedSessionId === 's10' ||
              selectedSessionId === 's11') && (
              <div className={visibleData.length > 1 ? 'print-section-start' : ''}>
                <CalculusRescueGuide
                  section={
                    selectedSessionId === 's10'
                      ? 's10'
                      : selectedSessionId === 's11'
                      ? 's11'
                      : 'all'
                  }
                />
              </div>
            )}
        </div>
      )}
    </div>
  );
};
