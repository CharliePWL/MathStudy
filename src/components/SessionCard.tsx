import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Lightbulb,
  Sigma,
  Target,
} from 'lucide-react';
import { SessionData } from '../types';
import { KatexBlock, MathText } from './MathText';

interface SessionCardProps {
  session: SessionData;
  isReviewed: boolean;
  onToggleReviewed: (sessionId: string) => void;
  defaultExpanded?: boolean;
}

export const SessionCard: React.FC<SessionCardProps> = ({
  session,
  isReviewed,
  onToggleReviewed,
  defaultExpanded = true,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <section
      className={`rounded-xl border bg-white shadow-xs transition-colors ${
        isReviewed ? 'border-emerald-300' : 'border-slate-200'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 font-mono text-sm font-bold text-indigo-700 border border-indigo-200">
            S{session.number}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{session.week}</span>
              <span>•</span>
              <a
                href={session.courseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-500 hover:underline font-medium"
              >
                Course Page <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">{session.title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleReviewed(session.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
              isReviewed
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isReviewed ? 'Notes Reviewed' : 'Mark Notes Reviewed'}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="rounded-lg bg-slate-100 p-2 text-slate-600 border border-slate-200 hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
            aria-label={expanded ? 'Collapse session' : 'Expand session'}
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="p-4 sm:p-6 space-y-6">
          {/* Plain-English Overview */}
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm sm:text-[15px] leading-relaxed text-slate-800">
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 mb-1">
              Plain-English Big Picture
            </div>
            <MathText text={session.overview} />
          </div>

          {/* Key Concepts & Learning Objectives */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 mb-2.5">
                <Lightbulb className="h-4 w-4" />
                Key Ideas (Simple Breakdown)
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {session.keyConcepts.map((c, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-sky-600 font-bold">•</span>
                    <MathText text={c} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2.5">
                <Target className="h-4 w-4" />
                What You Should Be Able To Do
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {session.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-indigo-600 font-bold">✓</span>
                    <MathText text={obj} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Definitions & Theorems */}
          {(session.definitions.length > 0 || session.theorems.length > 0) && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                <BookOpen className="h-4 w-4 text-emerald-600" />
                Core Concepts & Rules Explained Simply
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {session.definitions.map((d, idx) => (
                  <div
                    key={`def-${idx}`}
                    className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4"
                  >
                    <div className="text-xs font-bold uppercase tracking-wide text-emerald-800 mb-1">
                      {d.title}
                    </div>
                    <div className="text-sm text-slate-700">
                      <MathText text={d.content} />
                    </div>
                  </div>
                ))}
                {session.theorems.map((t, idx) => (
                  <div
                    key={`thm-${idx}`}
                    className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4"
                  >
                    <div className="text-xs font-bold uppercase tracking-wide text-indigo-800 mb-1">
                      Rule: {t.title}
                    </div>
                    <div className="text-sm text-slate-700">
                      <MathText text={t.content} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formulas */}
          {session.formulas.length > 0 && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                <Sigma className="h-4 w-4 text-purple-600" />
                Key Formulas
              </h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {session.formulas.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-purple-800">{f.title}</span>
                      {f.highYield && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-800 border border-amber-300">
                          High Yield
                        </span>
                      )}
                    </div>
                    <div className="overflow-x-auto rounded-lg bg-white px-3 py-2 border border-slate-200/80 text-slate-900">
                      <KatexBlock latex={f.latex} display />
                    </div>
                    {f.note && <p className="mt-1.5 text-xs text-slate-600">{f.note}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Common Pitfalls / Exam Traps */}
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800 mb-2">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              Common Pitfalls & Exam Traps
            </h3>
            <ul className="space-y-2 text-sm text-rose-950">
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
  );
};
