import { useCallback, useEffect, useState } from 'react';
import { ProblemStatus } from '../types';

const STORAGE_KEY = 'mse1_study_progress_v1';

interface StoredProgress {
  problemStatus: Record<string, ProblemStatus>;
  sessionReviewed: Record<string, boolean>;
}

const DEFAULT_PROGRESS: StoredProgress = {
  problemStatus: {},
  sessionReviewed: {},
};

function loadProgress(): StoredProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      problemStatus: parsed.problemStatus ?? {},
      sessionReviewed: parsed.sessionReviewed ?? {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const getProblemStatus = useCallback(
    (id: string): ProblemStatus => progress.problemStatus[id] ?? 'unseen',
    [progress.problemStatus]
  );

  const setProblemStatus = useCallback((id: string, status: ProblemStatus) => {
    setProgress((prev) => ({
      ...prev,
      problemStatus: {
        ...prev.problemStatus,
        [id]: status,
      },
    }));
  }, []);

  const isSessionReviewed = useCallback(
    (sessionId: string): boolean => Boolean(progress.sessionReviewed[sessionId]),
    [progress.sessionReviewed]
  );

  const toggleSessionReviewed = useCallback((sessionId: string) => {
    setProgress((prev) => ({
      ...prev,
      sessionReviewed: {
        ...prev.sessionReviewed,
        [sessionId]: !prev.sessionReviewed[sessionId],
      },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    getProblemStatus,
    setProblemStatus,
    isSessionReviewed,
    toggleSessionReviewed,
    resetAllProgress,
  };
}
