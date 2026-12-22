import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Circle,
  ExternalLink,
  Eye,
  EyeOff,
  HelpCircle,
  Image as ImageIcon,
  Lightbulb,
  Maximize2,
  PenTool,
  PlayCircle,
  RotateCcw,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { PracticeProblem, ProblemSourcePaper, ProblemStatus } from '../types';
import { AnswerCheckResult, checkSlotAnswers } from '../utils/answerChecker';
import { getInteractiveTemplate } from '../data/interactiveTemplates';
import { getSessionById } from '../data/sessions';
import { InlineAnswerWidget } from './InlineAnswerWidget';
import { MathText } from './MathText';
import { VisualDiagram } from './VisualDiagram';
import { WhiteboardCard } from './WhiteboardCard';

const SOURCE_BADGES: Record<ProblemSourcePaper, { label: string; style: string }> = {
  warmup: { label: 'Starter Warm-Up', style: 'bg-teal-50 text-teal-700 border-teal-200' },
  paper39: { label: 'Paper 39', style: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  paper36: { label: 'Paper 36', style: 'bg-purple-50 text-purple-700 border-purple-200' },
  paper64: { label: 'Paper 64', style: 'bg-sky-50 text-sky-800 border-sky-200' },
};

interface ProblemCardProps {
  problem: PracticeProblem;
  status: ProblemStatus;
  onStatusChange: (id: string, status: ProblemStatus) => void;
  showScratchpad?: boolean;
  indexLabel?: string;
  defaultExpanded?: boolean;
}

const DIFFICULTY_STYLES: Record<PracticeProblem['difficulty'], string> = {
  Core: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-800 border-amber-200',
  Hard: 'bg-rose-50 text-rose-700 border-rose-200',
};

const DIFFICULTY_LABELS: Record<PracticeProblem['difficulty'], string> = {
  Core: 'Beginner',
  Medium: 'Intermediate',
  Hard: 'Challenge',
};

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  status,
  onStatusChange,
  showScratchpad = true,
  indexLabel,
  defaultExpanded = false,
}) => {
  const template = useMemo(() => getInteractiveTemplate(problem.id), [problem.id]);
  const slotCount = template?.slotCount ?? 1;
  const totalSteps = problem.steps.length;

  const [revealedSteps, setRevealedSteps] = useState<number>(defaultExpanded ? totalSteps : 0);
  const [showAllSolution, setShowAllSolution] = useState<boolean>(defaultExpanded);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [showHelp, setShowHelp] = useState<boolean>(false);
  const [showVisualSketch, setShowVisualSketch] = useState<boolean>(false);
  const [highlightVideos, setHighlightVideos] = useState<boolean>(false);
  const [showImages, setShowImages] = useState<boolean>(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [slotValues, setSlotValues] = useState<string[]>(() => Array(slotCount).fill(''));
  const [checkResult, setCheckResult] = useState<AnswerCheckResult | null>(null);
  const [emptyNotice, setEmptyNotice] = useState<boolean>(false);

  const solutionContainerRef = useRef<HTMLDivElement>(null);
  const finalAnswerRef = useRef<HTMLDivElement>(null);
  const videoRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSlotValues(Array(slotCount).fill(''));
    setCheckResult(null);
    setEmptyNotice(false);
    setRevealedSteps(defaultExpanded ? totalSteps : 0);
    setShowAllSolution(defaultExpanded);
    setRevealedHints(0);
    setShowHelp(false);
    setShowVisualSketch(false);
  }, [problem.id, slotCount, defaultExpanded, totalSteps]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const session = getSessionById(problem.sessionId);
  const hints = problem.hints ?? [];
  const totalHints = hints.length;
  const isFullyRevealed = showAllSolution || revealedSteps >= totalSteps;
  const hasAnyInput = slotValues.some((v) => v.trim().length > 0);

  const handleSlotChange = (idx: number, val: string) => {
    setSlotValues((prev) => {
      const next = prev.length === slotCount ? [...prev] : Array(slotCount).fill('');
      next[idx] = val;
      return next;
    });
    if (checkResult) setCheckResult(null);
    if (emptyNotice) setEmptyNotice(false);
  };

  const handleCheckAnswer = () => {
    const result = checkSlotAnswers(problem.id, slotValues, template?.slotLabels);
    if (!result) {
      setEmptyNotice(true);
      setCheckResult(null);
      return;
    }
    setEmptyNotice(false);
    setCheckResult(result);
  };

  const handleRevealNext = () => {
    if (revealedSteps < totalSteps) {
      const next = revealedSteps + 1;
      setRevealedSteps(next);
      if (next >= totalSteps) setShowAllSolution(true);
      if (next === 1) {
        requestAnimationFrame(() => {
          const el = solutionContainerRef.current;
          if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 140;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          }
        });
      }
    }
  };

  const handleRevealAll = () => {
    setRevealedSteps(totalSteps);
    setShowAllSolution(true);
    requestAnimationFrame(() => {
      setTimeout(() => {
        const target = finalAnswerRef.current ?? solutionContainerRef.current;
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      }, 60);
    });
  };

  const handleHideSolution = () => {
    setRevealedSteps(0);
    setShowAllSolution(false);
  };

  const handleNextHint = () => {
    if (revealedHints < totalHints) {
      setRevealedHints((prev) => prev + 1);
    }
  };

  const handleWatchVideoClick = () => {
    setHighlightVideos(true);
    const el = videoRowRef.current;
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
    setTimeout(() => setHighlightVideos(false), 1800);
  };

  const handleResetAll = () => {
    handleHideSolution();
    setRevealedHints(0);
    setShowHelp(false);
    setShowVisualSketch(false);
    setSlotValues(Array(slotCount).fill(''));
    setCheckResult(null);
    setEmptyNotice(false);
  };

  const showResetButton =
    revealedSteps > 0 ||
    showAllSolution ||
    revealedHints > 0 ||
    showHelp ||
    showVisualSketch ||
    checkResult !== null ||
    hasAnyInput;

  return (
    <div
      className={`rounded-xl border bg-white shadow-xs transition-colors ${
        status === 'mastered'
          ? 'border-emerald-300 ring-1 ring-emerald-100'
          : status === 'almost_there'
          ? 'border-sky-300 ring-1 ring-sky-100'
          : status === 'needs_review'
          ? 'border-amber-300 ring-1 ring-amber-100'
          : 'border-slate-200'
      }`}
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-4 py-3.5 sm:px-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {indexLabel && (
              <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-700 border border-indigo-200">
                {indexLabel}
              </span>
            )}
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-mono text-slate-700 border border-slate-200">
              {problem.examQuestionNumber}
            </span>
            {problem.sourcePaper && (
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold border ${SOURCE_BADGES[problem.sourcePaper].style}`}
              >
                {SOURCE_BADGES[problem.sourcePaper].label}
              </span>
            )}
            {session && (
              <span className="rounded-md bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700 border border-sky-200">
                S{session.number}: {session.title}
              </span>
            )}
            <span
              className={`rounded-md px-2 py-0.5 text-xs font-semibold border ${DIFFICULTY_STYLES[problem.difficulty]}`}
            >
              {DIFFICULTY_LABELS[problem.difficulty]}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">{problem.title}</h3>
        </div>

        {/* Status Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStatusChange(problem.id, 'mastered')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer border ${
              status === 'mastered'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-white text-slate-600 border-slate-300 hover:border-emerald-500 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Got It!
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(problem.id, 'almost_there')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer border ${
              status === 'almost_there'
                ? 'bg-sky-600 text-white border-sky-600 shadow-2xs'
                : 'bg-white text-slate-600 border-slate-300 hover:border-sky-500 hover:text-sky-700'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            Almost There
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(problem.id, 'needs_review')}
            title="Marks this problem for extra practice"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer border ${
              status === 'needs_review'
                ? 'bg-amber-500 text-white border-amber-500 shadow-2xs'
                : 'bg-white text-slate-600 border-slate-300 hover:border-amber-500 hover:text-amber-700'
            }`}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            Need Practice
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(problem.id, 'unseen')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer border ${
              status === 'unseen'
                ? 'bg-slate-700 text-white border-slate-700'
                : 'bg-slate-50 text-slate-500 border-slate-200 hover:text-slate-800'
            }`}
          >
            <Circle className="h-3.5 w-3.5" />
            Not Tried
          </button>
        </div>
      </div>

      {/* Problem Body */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="text-sm sm:text-[15px] text-slate-800">
          <MathText text={problem.prompt} />
          {problem.visual && <VisualDiagram id={problem.visual} />}
        </div>

        {/* Format Hint + Original Photos */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-3.5 py-2 border border-slate-200">
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-indigo-700">Answer Format:</span>{' '}
            {problem.wiseFlowFormatHint}
          </div>

          {problem.images.length > 0 && (
            <button
              type="button"
              onClick={() => setShowImages((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
            >
              <ImageIcon className="h-3.5 w-3.5 text-sky-600" />
              {showImages ? 'Hide' : 'View'} Original Photo{problem.images.length > 1 ? 's' : ''} (
              {problem.images.length})
            </button>
          )}
        </div>

        {/* Thumbnails or Expanded Photos */}
        {problem.images.length > 0 &&
          (!showImages ? (
            <div className="flex flex-wrap items-center gap-2">
              {problem.images.map((img, idx) => (
                <button
                  key={img.filename}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1.5 pr-3 hover:border-indigo-400 hover:bg-indigo-50/40 transition cursor-pointer"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}practice-images/${img.filename}`}
                    alt={img.label}
                    loading="lazy"
                    className="h-10 w-14 rounded object-cover opacity-90 group-hover:opacity-100 border border-slate-200"
                  />
                  <span className="text-xs text-slate-600 group-hover:text-indigo-700">
                    {img.label}
                  </span>
                  <Maximize2 className="h-3 w-3 text-slate-400 group-hover:text-indigo-600" />
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {problem.images.map((img, idx) => (
                <div
                  key={img.filename}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700">
                    <span className="font-medium">{img.label}</span>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-500 cursor-pointer font-medium"
                    >
                      <Maximize2 className="h-3 w-3" /> Zoom
                    </button>
                  </div>
                  <img
                    src={`${import.meta.env.BASE_URL}practice-images/${img.filename}`}
                    alt={img.label}
                    onClick={() => setLightboxIdx(idx)}
                    className="w-full max-h-80 object-contain bg-slate-950 cursor-zoom-in"
                  />
                </div>
              ))}
            </div>
          ))}

        {/* Khan-Academy-Style Interactive Answer Box */}
        {showScratchpad && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Your Answer
                </span>
                {slotCount > 1 && (
                  <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 border border-indigo-200">
                    {slotCount} interactive boxes
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-500">
                Press{' '}
                <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-mono text-slate-700">
                  Enter
                </kbd>{' '}
                in any box to check
              </span>
            </div>

            <InlineAnswerWidget
              template={template}
              values={slotValues}
              onChangeSlot={handleSlotChange}
              onSubmit={handleCheckAnswer}
              slotResults={checkResult?.slotResults}
            />

            {/* Empty Answer Gentle Prompt */}
            {emptyNotice && (
              <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2 text-xs font-medium text-amber-800">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>Fill in at least one box or select an option above, then click Check.</span>
              </div>
            )}

            {/* Instant Check Feedback Banner */}
            {checkResult && (
              <div
                className={`flex flex-wrap items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm font-medium ${
                  checkResult.status === 'correct'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : checkResult.status === 'close'
                    ? 'border-sky-300 bg-sky-50 text-sky-900'
                    : 'border-amber-300 bg-amber-50 text-amber-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  {checkResult.status === 'correct' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  ) : checkResult.status === 'close' ? (
                    <TrendingUp className="h-4 w-4 text-sky-600 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                  )}
                  <span>{checkResult.feedback}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {checkResult.status === 'correct' && status !== 'mastered' && (
                    <button
                      type="button"
                      onClick={() => onStatusChange(problem.id, 'mastered')}
                      className="rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-emerald-500 transition cursor-pointer shadow-2xs"
                    >
                      Mark as Got It!
                    </button>
                  )}
                  {checkResult.status !== 'correct' &&
                    totalHints > 0 &&
                    revealedHints < totalHints && (
                      <button
                        type="button"
                        onClick={handleNextHint}
                        className="rounded-md border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100 transition cursor-pointer"
                      >
                        Get a hint
                      </button>
                    )}
                </div>
              </div>
            )}

            {/* Khan-Academy-Style Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/90 pt-3">
              {/* Left: Stuck? quick links */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="text-xs font-semibold text-slate-500">Stuck?</span>

                {problem.khanLinks && problem.khanLinks.length > 0 && (
                  <button
                    type="button"
                    onClick={handleWatchVideoClick}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline transition cursor-pointer"
                  >
                    <PlayCircle className="h-3.5 w-3.5 text-emerald-600" />
                    Watch a video
                  </button>
                )}

                {totalHints > 0 && revealedHints < totalHints && (
                  <button
                    type="button"
                    onClick={handleNextHint}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 hover:underline transition cursor-pointer"
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                    {revealedHints === 0
                      ? `Get a hint (1/${totalHints})`
                      : `Next hint (${revealedHints + 1}/${totalHints})`}
                  </button>
                )}

                {problem.helpText && (
                  <button
                    type="button"
                    onClick={() => setShowHelp((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 hover:underline transition cursor-pointer"
                  >
                    <HelpCircle className="h-3.5 w-3.5 text-sky-600" />
                    {showHelp ? 'Hide start guide' : 'How do I start?'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowVisualSketch((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 hover:text-purple-800 hover:underline transition cursor-pointer"
                >
                  <PenTool className="h-3.5 w-3.5 text-purple-600" />
                  {showVisualSketch ? 'Hide sketch' : 'Visual sketch'}
                </button>
              </div>

              {/* Right: Check + Explain / Step Controls */}
              <div className="flex flex-wrap items-center gap-2">
                {showResetButton && (
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                  >
                    {isFullyRevealed ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" /> Reset
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Clear
                      </>
                    )}
                  </button>
                )}

                {!isFullyRevealed && (
                  <button
                    type="button"
                    onClick={handleRevealNext}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 border border-slate-300 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4 text-indigo-600" />
                    {revealedSteps === 0
                      ? `Explain · Step 1/${totalSteps}`
                      : `Step ${revealedSteps + 1}/${totalSteps}`}
                  </button>
                )}

                {!isFullyRevealed && (
                  <button
                    type="button"
                    onClick={handleRevealAll}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 border border-slate-300 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
                  >
                    <Eye className="h-4 w-4 text-emerald-600" />
                    Show Solution
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCheckAnswer}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-500 transition cursor-pointer shadow-xs"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Check
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Fallback Controls when showScratchpad is false */}
        {!showScratchpad && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {totalHints > 0 && revealedHints < totalHints && (
              <button
                type="button"
                onClick={handleNextHint}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3.5 py-2 text-xs sm:text-sm font-semibold text-amber-800 border border-amber-300 hover:bg-amber-100 transition cursor-pointer"
              >
                <Lightbulb className="h-4 w-4 text-amber-600" />
                {revealedHints === 0
                  ? `Hint (1/${totalHints})`
                  : `Next Hint (${revealedHints + 1}/${totalHints})`}
              </button>
            )}
            {problem.helpText && (
              <button
                type="button"
                onClick={() => setShowHelp((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-3.5 py-2 text-xs sm:text-sm font-semibold text-sky-800 border border-sky-200 hover:bg-sky-100 transition cursor-pointer"
              >
                <HelpCircle className="h-4 w-4" />
                {showHelp ? 'Hide Help' : 'How Do I Start?'}
              </button>
            )}
            {!isFullyRevealed && (
              <button
                type="button"
                onClick={handleRevealNext}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-500 transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
                {revealedSteps === 0 ? `Reveal Step 1 of ${totalSteps}` : `Reveal Step ${revealedSteps + 1} of ${totalSteps}`}
              </button>
            )}
            {!isFullyRevealed && (
              <button
                type="button"
                onClick={handleRevealAll}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 transition cursor-pointer"
              >
                <Eye className="h-4 w-4 text-emerald-600" />
                Show Full Solution
              </button>
            )}
          </div>
        )}

        {/* Khan Academy Related Videos Strip */}
        {problem.khanLinks && problem.khanLinks.length > 0 && (
          <div
            ref={videoRowRef}
            className={`flex flex-wrap items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition ${
              highlightVideos
                ? 'bg-emerald-50 ring-2 ring-emerald-300'
                : 'bg-transparent'
            }`}
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 mr-1">
              <PlayCircle className="h-3.5 w-3.5 text-emerald-600" />
              Khan Academy:
            </span>
            {problem.khanLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50/70 px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-100 hover:border-emerald-300 transition"
              >
                <span>Watch: {link.title}</span>
                <ExternalLink className="h-3 w-3 text-emerald-600 shrink-0" />
              </a>
            ))}
          </div>
        )}

        {/* Standalone Visual Whiteboard Sketch (when toggled) */}
        {showVisualSketch && <WhiteboardCard id={problem.id} />}

        {/* Help Panel */}
        {showHelp && problem.helpText && (
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-800 mb-1.5">
              <HelpCircle className="h-4 w-4 text-sky-600" />
              How to Approach This Problem
            </div>
            <MathText text={problem.helpText} />
            {problem.khanLinks && problem.khanLinks.length > 0 && (
              <div className="mt-3 pt-2.5 border-t border-sky-200/80 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-sky-900">
                  Watch step-by-step on Khan Academy:
                </span>
                {problem.khanLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-white px-2.5 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-50 transition"
                  >
                    <PlayCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>{link.title}</span>
                    <ExternalLink className="h-3 w-3 text-emerald-600 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Revealed Hints */}
        {revealedHints > 0 && (
          <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Lightbulb className="h-4 w-4 text-amber-600" />
              Hints ({revealedHints}/{totalHints})
            </div>
            {hints.slice(0, revealedHints).map((hint, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-amber-200/80 bg-white px-3.5 py-2.5 text-sm text-slate-800"
              >
                <span className="font-semibold text-amber-700">Hint {idx + 1}: </span>
                <MathText text={hint} className="inline" />
              </div>
            ))}
          </div>
        )}

        {/* Revealed Solution Steps */}
        {revealedSteps > 0 && (
          <div
            ref={solutionContainerRef}
            className="space-y-2.5 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              Step-by-Step Solution ({Math.min(revealedSteps, totalSteps)} / {totalSteps})
            </div>

            {isFullyRevealed && !showVisualSketch && (
              <WhiteboardCard id={problem.id} label="Visual Step-by-Step Whiteboard" />
            )}

            <div className="space-y-2.5">
              {problem.steps.slice(0, revealedSteps).map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-white p-3.5 text-sm shadow-2xs"
                >
                  <div className="font-semibold text-indigo-700 mb-1">
                    Step {idx + 1}: {step.title}
                  </div>
                  <MathText text={step.content} />
                </div>
              ))}
            </div>

            {isFullyRevealed && (
              <div
                ref={finalAnswerRef}
                className="mt-3 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Final Answer
                  </div>
                  {checkResult && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${
                        checkResult.status === 'correct'
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : checkResult.status === 'close'
                          ? 'bg-sky-100 text-sky-800 border-sky-300'
                          : 'bg-amber-100 text-amber-800 border-amber-300'
                      }`}
                    >
                      Your check:{' '}
                      {checkResult.status === 'correct'
                        ? 'Matches!'
                        : checkResult.status === 'close'
                        ? 'Close — check format'
                        : 'Not quite'}
                    </span>
                  )}
                </div>
                <div className="text-sm sm:text-base font-medium text-slate-900">
                  <MathText text={problem.finalAnswer} />
                </div>
                {checkResult?.status === 'correct' && status !== 'mastered' && (
                  <button
                    type="button"
                    onClick={() => onStatusChange(problem.id, 'mastered')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mark as Got It!
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && problem.images[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-5xl w-full flex flex-col rounded-xl border border-slate-300 bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 bg-slate-50">
              <div className="text-sm font-medium text-slate-800">
                {problem.images[lightboxIdx].label} —{' '}
                <span className="font-mono text-xs text-slate-500">
                  {problem.images[lightboxIdx].filename}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {problem.images.length > 1 && (
                  <div className="flex gap-1">
                    {problem.images.map((im, i) => (
                      <button
                        key={im.filename}
                        type="button"
                        onClick={() => setLightboxIdx(i)}
                        className={`rounded px-2 py-1 text-xs cursor-pointer ${
                          i === lightboxIdx
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        Photo {i + 1}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="rounded-lg bg-slate-200 p-1.5 text-slate-700 hover:bg-slate-300 hover:text-slate-900 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-slate-950 flex items-center justify-center p-2">
              <img
                src={`${import.meta.env.BASE_URL}practice-images/${problem.images[lightboxIdx].filename}`}
                alt={problem.images[lightboxIdx].label}
                className="max-h-[82vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
