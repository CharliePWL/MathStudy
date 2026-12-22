import { useCallback, useEffect, useState } from 'react';
import { WebProblemStatus } from '../types';

const WEB_STORAGE_KEY = 'web1_study_progress_v1';

interface StoredWebProgress {
  questionStatus: Record<string, WebProblemStatus>;
  moduleReviewed: Record<string, boolean>;
}

const DEFAULT_WEB_PROGRESS: StoredWebProgress = {
  questionStatus: {},
  moduleReviewed: {},
};

function loadWebProgress(): StoredWebProgress {
  try {
    const raw = localStorage.getItem(WEB_STORAGE_KEY);
    if (!raw) return DEFAULT_WEB_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredWebProgress>;
    return {
      questionStatus: parsed.questionStatus ?? {},
      moduleReviewed: parsed.moduleReviewed ?? {},
    };
  } catch {
    return DEFAULT_WEB_PROGRESS;
  }
}

export function useWebProgress() {
  const [progress, setProgress] = useState<StoredWebProgress>(() => loadWebProgress());

  useEffect(() => {
    try {
      localStorage.setItem(WEB_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const getQuestionStatus = useCallback(
    (id: string): WebProblemStatus => progress.questionStatus[id] ?? 'unseen',
    [progress.questionStatus]
  );

  const setQuestionStatus = useCallback((id: string, status: WebProblemStatus) => {
    setProgress((prev) => ({
      ...prev,
      questionStatus: {
        ...prev.questionStatus,
        [id]: status,
      },
    }));
  }, []);

  const isModuleReviewed = useCallback(
    (moduleId: string): boolean => Boolean(progress.moduleReviewed[moduleId]),
    [progress.moduleReviewed]
  );

  const toggleModuleReviewed = useCallback((moduleId: string) => {
    setProgress((prev) => ({
      ...prev,
      moduleReviewed: {
        ...prev.moduleReviewed,
        [moduleId]: !prev.moduleReviewed[moduleId],
      },
    }));
  }, []);

  const resetWebProgress = useCallback(() => {
    setProgress(DEFAULT_WEB_PROGRESS);
  }, []);

  return {
    progress,
    getQuestionStatus,
    setQuestionStatus,
    isModuleReviewed,
    toggleModuleReviewed,
    resetWebProgress,
  };
}
