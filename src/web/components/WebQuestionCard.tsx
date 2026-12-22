import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Eye,
  EyeOff,
  GripVertical,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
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
    label: 'Drag & Drop Blanks',
    style: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    icon: <GripVertical className="h-3 w-3" />,
  },
  match: {
    label: 'Drag & Drop Match',
    style: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    icon: <GripVertical className="h-3 w-3" />,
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

  // Drag & Drop / Click-to-place state for fill_blanks
  const blankCount = question.fillBlanksSpec?.expected.length ?? 0;
  const [blankValues, setBlankValues] = useState<(string | null)[]>(() =>
    Array(blankCount).fill(null)
  );
  const [activeToken, setActiveToken] = useState<string | null>(null);
  const [blankCheckResults, setBlankCheckResults] = useState<('correct' | 'incorrect')[] | null>(
    null
  );

  // Drag & Drop / Click-to-place state for match
  const [matchValues, setMatchValues] = useState<Record<string, string | null>>({});
  const [activeMatchToken, setActiveMatchToken] = useState<string | null>(null);
  const [matchCheckResults, setMatchCheckResults] = useState<
    Record<string, 'correct' | 'incorrect'> | null
  >(null);

  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState(0);

  const kindMeta = KIND_META[question.kind];
  const hasFillBlanks = Boolean(question.fillBlanksSpec);
  const hasMatch = Boolean(question.matchSpec);
  const hasOptions = Boolean(question.options && question.options.length > 0);
  const isMultiSelect =
    question.kind === 'mcq_multi' || (question.correctOptionIds?.length ?? 0) > 1;

  // Unused bank tokens for fill_blanks
  const availableBlankTokens = useMemo(() => {
    if (!question.fillBlanksSpec) return [];
    const usedCounts = new Map<string, number>();
    for (const v of blankValues) {
      if (v !== null) usedCounts.set(v, (usedCounts.get(v) ?? 0) + 1);
    }
    const remaining: { token: string; key: string }[] = [];
    const seen = new Map<string, number>();
    for (const tok of question.fillBlanksSpec.bank) {
      const idx = seen.get(tok) ?? 0;
      seen.set(tok, idx + 1);
      if (idx >= (usedCounts.get(tok) ?? 0)) {
        remaining.push({ token: tok, key: `${tok}-${idx}` });
      }
    }
    return remaining;
  }, [question.fillBlanksSpec, blankValues]);

  // Unused bank labels for match
  const availableMatchTokens = useMemo(() => {
    if (!question.matchSpec) return [];
    const used = new Set(Object.values(matchValues).filter((v): v is string => Boolean(v)));
    return question.matchSpec.bank.filter((label) => !used.has(label));
  }, [question.matchSpec, matchValues]);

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

  const placeBlankToken = (slotIdx: number, token: string) => {
    setBlankCheckResults(null);
    setBlankValues((prev) => {
      const next = [...prev];
      next[slotIdx] = token;
      return next;
    });
    setActiveToken(null);
  };

  const clearBlankSlot = (slotIdx: number) => {
    setBlankCheckResults(null);
    setBlankValues((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
  };

  const handleCheckBlanks = () => {
    if (!question.fillBlanksSpec) return;
    const res = question.fillBlanksSpec.expected.map((exp, idx) =>
      blankValues[idx] === exp ? 'correct' : 'incorrect'
    );
    setBlankCheckResults(res);
  };

  const resetBlanks = () => {
    setBlankValues(Array(blankCount).fill(null));
    setBlankCheckResults(null);
    setActiveToken(null);
  };

  const placeMatchToken = (pairId: string, label: string) => {
    setMatchCheckResults(null);
    setMatchValues((prev) => ({ ...prev, [pairId]: label }));
    setActiveMatchToken(null);
  };

  const clearMatchSlot = (pairId: string) => {
    setMatchCheckResults(null);
    setMatchValues((prev) => ({ ...prev, [pairId]: null }));
  };

  const handleCheckMatch = () => {
    if (!question.matchSpec) return;
    const res: Record<string, 'correct' | 'incorrect'> = {};
    for (const p of question.matchSpec.pairs) {
      res[p.id] = matchValues[p.id] === p.expectedLabel ? 'correct' : 'incorrect';
    }
    setMatchCheckResults(res);
  };

  const resetMatches = () => {
    setMatchValues({});
    setMatchCheckResults(null);
    setActiveMatchToken(null);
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

  const blanksAllCorrect =
    blankCheckResults !== null && blankCheckResults.every((r) => r === 'correct');
  const matchAllCorrect =
    matchCheckResults !== null &&
    Object.values(matchCheckResults).every((r) => r === 'correct');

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

        {/* Status Buttons */}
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

        {/* Drag-and-Drop Fill in the Blanks */}
        {hasFillBlanks && question.fillBlanksSpec && (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">
                Drag a tile into each blank (or click a tile, then click a blank):
              </span>
              <button
                type="button"
                onClick={resetBlanks}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" /> Reset blanks
              </button>
            </div>

            {/* Blank Sentence / Code Line */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs sm:text-sm text-slate-900 leading-loose flex flex-wrap items-center gap-1.5">
              {question.fillBlanksSpec.segments.map((seg, sIdx) => {
                if (typeof seg.blankIndex === 'number') {
                  const idx = seg.blankIndex;
                  const val = blankValues[idx];
                  const res = blankCheckResults?.[idx];
                  return (
                    <button
                      key={`blank-${sIdx}`}
                      type="button"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const tok = e.dataTransfer.getData('text/plain');
                        if (tok) placeBlankToken(idx, tok);
                      }}
                      onClick={() => {
                        if (activeToken !== null) {
                          placeBlankToken(idx, activeToken);
                        } else if (val !== null) {
                          clearBlankSlot(idx);
                        }
                      }}
                      title={val ? 'Click to remove tile' : 'Drop or click to place selected tile'}
                      className={`inline-flex min-w-[76px] min-h-[34px] items-center justify-center rounded-lg border-2 px-2.5 py-1 font-mono text-xs font-bold transition cursor-pointer ${
                        res === 'correct'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : res === 'incorrect'
                          ? 'border-rose-400 bg-rose-50 text-rose-800'
                          : val
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                          : activeToken
                          ? 'border-dashed border-sky-500 bg-sky-50/70 text-sky-700'
                          : 'border-dashed border-slate-300 bg-slate-50 text-slate-400'
                      }`}
                    >
                      {val ?? `Blank ${idx + 1}`}
                    </button>
                  );
                }
                return (
                  <span key={`txt-${sIdx}`} className="whitespace-pre-wrap">
                    {seg.text}
                  </span>
                );
              })}
            </div>

            {/* Draggable Token Bank */}
            <div className="flex flex-wrap items-center gap-2">
              {availableBlankTokens.map(({ token, key }) => {
                const isPicked = activeToken === token;
                return (
                  <button
                    key={key}
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', token);
                      setActiveToken(token);
                    }}
                    onClick={() => setActiveToken((prev) => (prev === token ? null : token))}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-xs font-semibold transition cursor-grab active:cursor-grabbing ${
                      isPicked
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                        : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50'
                    }`}
                  >
                    <GripVertical className="h-3 w-3 opacity-60" />
                    {token}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleCheckBlanks}
                disabled={blankValues.some((v) => v === null)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 transition cursor-pointer shadow-2xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Check Blanks
              </button>

              {blanksAllCorrect && (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <span>All blanks placed correctly!</span>
                  {status !== 'mastered' && (
                    <button
                      type="button"
                      onClick={() => onStatusChange(question.id, 'mastered')}
                      className="rounded bg-emerald-600 px-2.5 py-1 text-[11px] text-white hover:bg-emerald-500 cursor-pointer"
                    >
                      Mark Mastered
                    </button>
                  )}
                </div>
              )}
              {blankCheckResults && !blanksAllCorrect && (
                <span className="text-xs font-semibold text-amber-700">
                  Check the highlighted blank(s) and try swapping tiles.
                </span>
              )}
            </div>
          </div>
        )}

        {/* Drag-and-Drop Classify / Match */}
        {hasMatch && question.matchSpec && (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">
                Drag each description card onto its matching item (or click card, then click target):
              </span>
              <button
                type="button"
                onClick={resetMatches}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" /> Reset matches
              </button>
            </div>

            <div className="space-y-2.5">
              {question.matchSpec.pairs.map((pair) => {
                const chosen = matchValues[pair.id] ?? null;
                const res = matchCheckResults?.[pair.id];
                return (
                  <div
                    key={pair.id}
                    className="grid grid-cols-1 sm:grid-cols-[minmax(140px,1fr)_auto_minmax(200px,1.5fr)] items-center gap-2"
                  >
                    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-bold text-slate-900">
                      {pair.prompt}
                    </div>
                    <ArrowRight className="hidden sm:block h-4 w-4 text-slate-400" />
                    <button
                      type="button"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const tok = e.dataTransfer.getData('text/plain');
                        if (tok) placeMatchToken(pair.id, tok);
                      }}
                      onClick={() => {
                        if (activeMatchToken !== null) {
                          placeMatchToken(pair.id, activeMatchToken);
                        } else if (chosen !== null) {
                          clearMatchSlot(pair.id);
                        }
                      }}
                      className={`min-h-[40px] rounded-lg border-2 px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                        res === 'correct'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : res === 'incorrect'
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : chosen
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-950'
                          : activeMatchToken
                          ? 'border-dashed border-sky-500 bg-sky-50/70 text-sky-700'
                          : 'border-dashed border-slate-300 bg-white text-slate-400'
                      }`}
                    >
                      {chosen ?? 'Drop matching card here…'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {availableMatchTokens.map((label) => {
                const isPicked = activeMatchToken === label;
                return (
                  <button
                    key={label}
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', label);
                      setActiveMatchToken(label);
                    }}
                    onClick={() => setActiveMatchToken((prev) => (prev === label ? null : label))}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-grab active:cursor-grabbing ${
                      isPicked
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                        : 'border-slate-300 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50'
                    }`}
                  >
                    <GripVertical className="h-3 w-3 opacity-60 shrink-0" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleCheckMatch}
                disabled={question.matchSpec.pairs.some((p) => !matchValues[p.id])}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 transition cursor-pointer shadow-2xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Check Matches
              </button>

              {matchAllCorrect && (
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <span>All pairs matched correctly!</span>
                  {status !== 'mastered' && (
                    <button
                      type="button"
                      onClick={() => onStatusChange(question.id, 'mastered')}
                      className="rounded bg-emerald-600 px-2.5 py-1 text-[11px] text-white hover:bg-emerald-500 cursor-pointer"
                    >
                      Mark Mastered
                    </button>
                  )}
                </div>
              )}
              {matchCheckResults && !matchAllCorrect && (
                <span className="text-xs font-semibold text-amber-700">
                  One or more matches are off — click a matched slot to swap it.
                </span>
              )}
            </div>
          </div>
        )}

        {/* Multiple Choice / True-False Options */}
        {!hasFillBlanks && !hasMatch && hasOptions && question.options && (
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
                    className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition cursor-pointer ${optClass}`}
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
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 transition cursor-pointer shadow-2xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Check Answer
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
        )}

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            {question.hint && (
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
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
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 transition cursor-pointer"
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
