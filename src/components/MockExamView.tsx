import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { PRACTICE_PROBLEMS } from '../data/practiceProblems';
import { ProblemStatus } from '../types';
import { ProblemCard } from './ProblemCard';

interface MockExamViewProps {
  getProblemStatus: (id: string) => ProblemStatus;
  setProblemStatus: (id: string, status: ProblemStatus) => void;
}

type PoolMode =
  | 'hard_plus_flagged'
  | 'medium_hard_flagged'
  | 'almost_or_flagged'
  | 'flagged_only'
  | 'all_29';

const FOUR_HOURS_SEC = 4 * 60 * 60;

function formatSeconds(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  getProblemStatus,
  setProblemStatus,
}) => {
  const [timedMode, setTimedMode] = useState<boolean>(true);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(FOUR_HOURS_SEC);
  const [poolMode, setPoolMode] = useState<PoolMode>('hard_plus_flagged');

  useEffect(() => {
    if (!timedMode || !timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timedMode, timerRunning]);

  const flaggedIds = useMemo(
    () =>
      new Set(
        PRACTICE_PROBLEMS.filter((p) => getProblemStatus(p.id) === 'needs_review').map(
          (p) => p.id
        )
      ),
    [getProblemStatus]
  );

  const almostIds = useMemo(
    () =>
      new Set(
        PRACTICE_PROBLEMS.filter((p) => getProblemStatus(p.id) === 'almost_there').map(
          (p) => p.id
        )
      ),
    [getProblemStatus]
  );

  const mockProblems = useMemo(() => {
    return PRACTICE_PROBLEMS.filter((p) => {
      const isFlagged = flaggedIds.has(p.id);
      const isAlmost = almostIds.has(p.id);
      if (poolMode === 'flagged_only') return isFlagged;
      if (poolMode === 'almost_or_flagged') return isFlagged || isAlmost;
      if (poolMode === 'hard_plus_flagged') return p.difficulty === 'Hard' || isFlagged;
      if (poolMode === 'medium_hard_flagged')
        return p.difficulty === 'Hard' || p.difficulty === 'Medium' || isFlagged;
      return true;
    });
  }, [poolMode, flaggedIds, almostIds]);

  const masteredInPool = mockProblems.filter((p) => getProblemStatus(p.id) === 'mastered').length;
  const flaggedInPool = mockProblems.filter((p) => getProblemStatus(p.id) === 'needs_review').length;

  return (
    <div className="space-y-6">
      {/* Banner + Controls */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-white via-indigo-50/40 to-rose-50/40 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800 border border-rose-200">
              <Flame className="h-3.5 w-3.5" />
              Day 7 • Mock Exam & Weak Spots
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              WiseFlow Exam Simulation
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Practice under real 4-hour exam constraints (manual calculation + scientific calculator only, no Python!). Pulls the hardest practice problems plus every question you flagged as{' '}
              <span className="text-amber-700 font-semibold">Needs Review</span>.
            </p>
          </div>

          {/* Timer Widget */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 min-w-[240px] shadow-2xs">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Timer className="h-3.5 w-3.5 text-indigo-600" />
                Exam Clock
              </span>
              <div className="flex rounded-lg bg-slate-100 p-0.5 border border-slate-200 text-xs">
                <button
                  type="button"
                  onClick={() => setTimedMode(true)}
                  className={`rounded-md px-2 py-1 font-medium cursor-pointer ${
                    timedMode ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Timed 4h
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimedMode(false);
                    setTimerRunning(false);
                  }}
                  className={`rounded-md px-2 py-1 font-medium cursor-pointer ${
                    !timedMode ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Untimed
                </button>
              </div>
            </div>

            {timedMode ? (
              <div className="space-y-2.5">
                <div
                  className={`font-mono text-2xl font-bold tracking-tight ${
                    secondsLeft < 900 ? 'text-rose-600' : 'text-slate-900'
                  }`}
                >
                  {formatSeconds(secondsLeft)}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 cursor-pointer"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" /> Start
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(FOUR_HOURS_SEC);
                    }}
                    className="inline-flex items-center justify-center rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-700 border border-slate-200 hover:bg-slate-200 cursor-pointer"
                    title="Reset 4h timer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-emerald-700 font-medium py-2">
                <Clock className="h-4 w-4" />
                Untimed deep-practice mode active
              </div>
            )}
          </div>
        </div>

        {/* Question Pool Selector & Live Stats */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['hard_plus_flagged', 'Hardest + Need Practice'],
                ['almost_or_flagged', `Almost There + Need Practice (${almostIds.size + flaggedIds.size})`],
                ['medium_hard_flagged', 'Medium & Hard + Flagged'],
                ['flagged_only', `Need Practice Only (${flaggedIds.size})`],
                ['all_29', `Full 29-Problem Exam`],
              ] as [PoolMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPoolMode(mode)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                  poolMode === mode
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-indigo-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5" /> {masteredInPool}/{mockProblems.length} Mastered
            </span>
            <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
              <AlertCircle className="h-3.5 w-3.5" /> {flaggedInPool} Flagged
            </span>
          </div>
        </div>
      </div>

      {/* Problem List */}
      {mockProblems.length === 0 ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600 mb-2" />
          <div className="text-lg font-semibold text-slate-900">No Flagged Weak Spots Remaining!</div>
          <p className="mt-1 text-sm text-slate-600">
            Switch to &ldquo;Hardest + Flagged&rdquo; or &ldquo;Full 29-Problem Exam&rdquo; above to simulate the full test.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {mockProblems.map((problem, idx) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              status={getProblemStatus(problem.id)}
              onStatusChange={setProblemStatus}
              showScratchpad
              indexLabel={`Mock #${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
