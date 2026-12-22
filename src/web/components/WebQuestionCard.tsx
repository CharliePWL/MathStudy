import React, { useId, useState } from 'react';
import {
  AlertCircle,
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Play,
  Terminal,
} from 'lucide-react';
import { WebPracticeQuestion, WebProblemStatus, WebQuestionKind } from '../types';
import { CodeHighlighter } from './CodeHighlighter';
import { WebText } from './WebText';

interface WebQuestionCardProps {
  question: WebPracticeQuestion;
  indexLabel?: string;
  moduleTitle?: string;
  status: WebProblemStatus;
  onStatusChange: (id: string, status: WebProblemStatus) => void;
}

const KIND_META: Record<WebQuestionKind, { label: string; style: string; icon: React.ReactNode }> = {
  predict_output: {
    label: 'Predict Output',
    style: 'bg-purple-50 text-purple-800 border-purple-200',
    icon: <Terminal className="h-3 w-3" />,
  },
  spot_bug: {
    label: 'Spot & Fix Bug',
    style: 'bg-rose-50 text-rose-800 border-rose-200',
    icon: <Bug className="h-3 w-3" />,
  },
  conceptual: {
    label: 'Conceptual',
    style: 'bg-sky-50 text-sky-800 border-sky-200',
    icon: <HelpCircle className="h-3 w-3" />,
  },
  mcq_single: {
    label: 'Single Choice',
    style: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    icon: <CheckCircle2 className="h-3 w-3" />,
  },
  mcq_multi: {
    label: 'Multi-Select',
    style: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: <CheckCircle2 className="h-3 w-3" />,
  },
  true_false: {
    label: 'True / False',
    style: 'bg-teal-50 text-teal-800 border-teal-200',
    icon: <Play className="h-3 w-3" />,
  },
  fill_blanks: {
    label: 'Fill in Blanks',
    style: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    icon: <Play className="h-3 w-3" />,
  },
};

const DIFFICULTY_STYLES: Record<WebPracticeQuestion['difficulty'], string> = {
  Core: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Hard: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const WebQuestionCard: React.FC<WebQuestionCardProps> = ({
  question,
  indexLabel,
  moduleTitle,
  status,
  onStatusChange,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [checkedOptionState, setCheckedOptionState] = useState<'idle' | 'correct' | 'incorrect'>(
    'idle'
  );
  const [scratchDraft, setScratchDraft] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState(0);
  const scratchInputId = useId();

  const kindMeta = KIND_META[question.kind];
  const hasOptions = Boolean(question.options && question.options.length > 0);
  const isMultiSelect =
    question.kind === 'mcq_multi' ||
    question.kind === 'true_false' ||
    (question.correctOptionIds?.length ?? 0) > 1;

  const toggleOption = (optId: string) => {
    setCheckedOptionState('idle');
    if (isMultiSelect) {
      setSelectedIds((prev) =>
        prev.includes(optId) ? prev.filter((id) => id !== optId) : [...prev, optId]
      );
    } else {
      setSelectedIds([optId]);
    }
  };

  const handleCheckOptions = () => {
    if (!question.correctOptionIds || question.correctOptionIds.length === 0) {
      setShowSolution(true);
      setRevealedSteps(question.steps.length);
      return;
    }
    const expectedSet = new Set(question.correctOptionIds);
    const matches =
      selectedIds.length === expectedSet.size && selectedIds.every((id) => expectedSet.has(id));
    setCheckedOptionState(matches ? 'correct' : 'incorrect');
  };

  const handleToggleSolution = () => {
    if (showSolution) {
      setShowSolution(false);
    } else {
      setShowSolution(true);
      setRevealedSteps(question.steps.length);
    }
  };

  const handleRevealNextStep = () => {
    if (!showSolution) {
      setShowSolution(true);
      setRevealedSteps(1);
    } else if (revealedSteps < question.steps.length) {
      setRevealedSteps((n) => n + 1);
    }
  };

  return (
    <article
      className={`rounded-2xl border bg-white shadow-xs transition-colors ${
        status === 'mastered'
          ? 'border-emerald-300 ring-1 ring-emerald-100'
          : status === 'needs_review'
          ? 'border-amber-300 ring-1 ring-amber-100'
          : 'border-slate-200'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-4 py-3.5 sm:px-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {indexLabel && (
              <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-700 border border-indigo-200">
                {indexLabel}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold border ${kindMeta.style}`}
            >
              {kindMeta.icon}
              {kindMeta.label}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-xs font-semibold border ${DIFFICULTY_STYLES[question.difficulty]}`}
            >
              {question.difficulty}
            </span>
            {moduleTitle && (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 border border-slate-200">
                {moduleTitle}
              </span>
            )}
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">{question.title}</h3>
        </div>

        {/* Status Buttons: Mastered / Needs Review / Unseen */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStatusChange(question.id, 'mastered')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer border ${
              status === 'mastered'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-white text-slate-600 border-slate-300 hover:border-emerald-500 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Mastered
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(question.id, 'needs_review')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer border ${
              status === 'needs_review'
                ? 'bg-amber-500 text-white border-amber-500 shadow-2xs'
                : 'bg-white text-slate-600 border-slate-300 hover:border-amber-500 hover:text-amber-700'
            }`}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            Needs Review
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(question.id, 'unseen')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer border ${
              status === 'unseen'
                ? 'bg-slate-700 text-white border-slate-700'
                : 'bg-slate-50 text-slate-500 border-slate-200 hover:text-slate-800'
            }`}
          >
            <Circle className="h-3.5 w-3.5" />
            Unseen
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="text-sm sm:text-[15px] text-slate-800">
          <WebText text={question.prompt} />
        </div>

        {question.codeSnippet && (
          <CodeHighlighter
            code={question.codeSnippet.code}
            language={question.codeSnippet.language}
            label={question.codeSnippet.label}
          />
        )}

        {/* Interactive Options or Active-Recall Scratchpad */}
        {hasOptions && question.options ? (
          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="text-xs font-semibold text-slate-600">
              {isMultiSelect ? 'Select all matching answers:' : 'Choose one answer:'}
            </div>
            <div className="space-y-2">
              {question.options.map((opt) => {
                const isSelected = selectedIds.includes(opt.id);
                const isExpected = question.correctOptionIds?.includes(opt.id);
                let optClass = 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300';
                if (checkedOptionState !== 'idle') {
                  if (isSelected && isExpected) {
                    optClass = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-medium';
                  } else if (isSelected && !isExpected) {
                    optClass = 'border-rose-400 bg-rose-50 text-rose-950';
                  } else if (!isSelected && isExpected && showSolution) {
                    optClass = 'border-emerald-300 bg-emerald-50/50 text-emerald-900';
                  }
                } else if (isSelected) {
                  optClass = 'border-indigo-500 bg-indigo-50/70 text-indigo-950 font-medium';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleOption(opt.id)}
                    className={`flex w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition cursor-pointer ${optClass}`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold uppercase ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 text-slate-600 border-slate-300'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="flex-1">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleCheckOptions}
                disabled={selectedIds.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 transition cursor-pointer shadow-2xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Check Selection
              </button>

              {checkedOptionState === 'correct' && (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <span>Nice! That matches the answer key.</span>
                  {status !== 'mastered' && (
                    <button
                      type="button"
                      onClick={() => onStatusChange(question.id, 'mastered')}
                      className="rounded bg-emerald-600 px-2 py-0.5 text-[11px] text-white hover:bg-emerald-500 cursor-pointer"
                    >
                      Mark Mastered
                    </button>
                  )}
                </div>
              )}
              {checkedOptionState === 'incorrect' && (
                <span className="text-xs font-semibold text-amber-700">
                  Not quite — try the hint or reveal the step-by-step explanation below.
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
            <label
              htmlFor={scratchInputId}
              className="block text-xs font-semibold text-slate-600"
            >
              Active Recall Scratchpad (predict the output or write the fix before revealing):
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id={scratchInputId}
                type="text"
                value={scratchDraft}
                onChange={(e) => setScratchDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    setShowSolution(true);
                    setRevealedSteps(question.steps.length);
                  }
                }}
                placeholder="Type your prediction or bug fix and press Enter to reveal..."
                className="flex-1 min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setShowSolution(true);
                  setRevealedSteps(question.steps.length);
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition cursor-pointer shrink-0"
              >
                Reveal &amp; Compare
              </button>
            </div>
          </div>
        )}

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {question.hint && (
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                  showHint
                    ? 'bg-amber-500 text-white border-amber-500'
                    : 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {question.steps.length > 1 && (!showSolution || revealedSteps < question.steps.length) && (
              <button
                type="button"
                onClick={handleRevealNextStep}
                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 transition cursor-pointer"
              >
                <ChevronDown className="h-3.5 w-3.5" />
                {showSolution
                  ? `Next Step (${revealedSteps + 1}/${question.steps.length})`
                  : 'Reveal Step 1'}
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleSolution}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition cursor-pointer shadow-2xs"
            >
              {showSolution ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Hide Solution
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Reveal Solution
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hint Drawer */}
        {showHint && question.hint && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs sm:text-sm text-amber-950 flex gap-2">
            <Lightbulb className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <WebText text={question.hint} />
          </div>
        )}

        {/* Hidden Step-by-Step Solution */}
        {showSolution && (
          <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
            <div className="rounded-lg border border-emerald-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm">
              <span className="font-bold uppercase tracking-wider text-emerald-800 mr-2">
                Answer:
              </span>
              <span className="font-semibold text-slate-900">{question.expectedAnswer}</span>
            </div>

            <div className="space-y-2.5">
              {question.steps.slice(0, revealedSteps).map((step, sIdx) => (
                <div
                  key={sIdx}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2 text-xs sm:text-sm"
                >
                  <div className="font-bold text-indigo-800">
                    Step {sIdx + 1}: {step.title}
                  </div>
                  <div className="text-slate-700">
                    <WebText text={step.explanation} />
                  </div>
                  {step.codeBlock && (
                    <CodeHighlighter
                      code={step.codeBlock.code}
                      language={step.codeBlock.language}
                      label={step.codeBlock.label}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
