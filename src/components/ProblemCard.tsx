import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Maximize2,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { PracticeProblem, ProblemStatus } from '../types';
import { MathText } from './MathText';
import { getSessionById } from '../data/sessions';

interface ProblemCardProps {
  problem: PracticeProblem;
  status: ProblemStatus;
  onStatusChange: (id: string, status: ProblemStatus) => void;
  showScratchpad?: boolean;
  indexLabel?: string;
}

const DIFFICULTY_STYLES: Record<PracticeProblem['difficulty'], string> = {
  Core: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-800 border-amber-200',
  Hard: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  status,
  onStatusChange,
  showScratchpad = false,
  indexLabel,
}) => {
  const [revealedSteps, setRevealedSteps] = useState<number>(0);
  const [showAllSolution, setShowAllSolution] = useState<boolean>(false);
  const [showImages, setShowImages] = useState<boolean>(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [userDraft, setUserDraft] = useState<string>('');

  const session = getSessionById(problem.sessionId);
  const totalSteps = problem.steps.length;
  const isFullyRevealed = showAllSolution || revealedSteps >= totalSteps;

  const handleRevealNext = () => {
    if (revealedSteps < totalSteps) {
      const next = revealedSteps + 1;
      setRevealedSteps(next);
      if (next >= totalSteps) setShowAllSolution(true);
    }
  };

  const handleRevealAll = () => {
    setRevealedSteps(totalSteps);
    setShowAllSolution(true);
  };

  const handleHideSolution = () => {
    setRevealedSteps(0);
    setShowAllSolution(false);
  };

  return (
    <div
      className={`rounded-xl border bg-white shadow-xs transition-colors ${
        status === 'mastered'
          ? 'border-emerald-300 ring-1 ring-emerald-100'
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
              Exam {problem.examQuestionNumber}
            </span>
            {session && (
              <span className="rounded-md bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700 border border-sky-200">
                S{session.number}: {session.title}
              </span>
            )}
            <span
              className={`rounded-md px-2 py-0.5 text-xs font-semibold border ${DIFFICULTY_STYLES[problem.difficulty]}`}
            >
              {problem.difficulty}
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
            Mastered
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(problem.id, 'needs_review')}
            title="Adds this problem to your Day 7–8 review queue"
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
            onClick={() => onStatusChange(problem.id, 'unseen')}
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

      {/* Problem Body */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="text-sm sm:text-[15px] text-slate-800">
          <MathText text={problem.prompt} />
        </div>

        {/* WiseFlow Format Hint + Image Toggle Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-3.5 py-2.5 border border-slate-200">
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-indigo-700">WiseFlow Format:</span>{' '}
            {problem.wiseFlowFormatHint}
          </div>

          <button
            type="button"
            onClick={() => setShowImages((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
          >
            <ImageIcon className="h-3.5 w-3.5 text-sky-600" />
            {showImages ? 'Hide' : 'View'} Original Photo{problem.images.length > 1 ? 's' : ''} (
            {problem.images.length})
          </button>
        </div>

        {/* Thumbnails or Expanded Photos */}
        {!showImages ? (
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
        )}

        {/* Optional Mock Exam Scratchpad */}
        {showScratchpad && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Your WiseFlow Draft Answer (self-check before revealing):
            </label>
            <input
              type="text"
              value={userDraft}
              onChange={(e) => setUserDraft(e.target.value)}
              placeholder="Type your answer (use dot '.' for decimals, no pre-printed minus signs)..."
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        )}

        {/* Active Recall Solution Controls */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {!isFullyRevealed && (
            <button
              type="button"
              onClick={handleRevealNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-500 transition cursor-pointer shadow-xs"
            >
              <ChevronRight className="h-4 w-4" />
              {revealedSteps === 0
                ? `Reveal Step 1 of ${totalSteps}`
                : `Reveal Step ${revealedSteps + 1} of ${totalSteps}`}
            </button>
          )}

          {!isFullyRevealed && (
            <button
              type="button"
              onClick={handleRevealAll}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition cursor-pointer"
            >
              <Eye className="h-4 w-4 text-emerald-600" />
              Reveal Full Solution
            </button>
          )}

          {(revealedSteps > 0 || showAllSolution) && (
            <button
              type="button"
              onClick={handleHideSolution}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 border border-slate-200 hover:text-slate-900 transition cursor-pointer"
            >
              {isFullyRevealed ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Active Recall
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> Hide Steps
                </>
              )}
            </button>
          )}
        </div>

        {/* Revealed Solution Steps */}
        {revealedSteps > 0 && (
          <div className="space-y-2.5 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              Step-by-Step Solution ({Math.min(revealedSteps, totalSteps)} / {totalSteps})
            </div>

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
              <div className="mt-3 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
                  Final Answer
                </div>
                <div className="text-sm sm:text-base font-medium text-slate-900">
                  <MathText text={problem.finalAnswer} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal for Full-Screen Photo Verification */}
      {lightboxIdx !== null && (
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
