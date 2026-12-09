import { useState, useCallback, useRef, useEffect } from 'react';
import { ACHIEVEMENTS } from '../data/teapot-content';
import type { Achievement } from '../data/teapot-content';

/* === Achievement tracking system (strictly in-memory per CLAUDE.md) === */

export function useAchievements() {
  const [unlocked, setUnlocked] = useState<Set<string>>(() => new Set());
  const [latestUnlock, setLatestUnlock] = useState<Achievement | null>(null);
  const unlockedRef = useRef<Set<string>>(new Set());
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const unlock = useCallback((id: string) => {
    if (unlockedRef.current.has(id)) return;
    const achievement = ACHIEVEMENTS.find((a) => a.id === id);
    if (!achievement) return;

    const next = new Set(unlockedRef.current);
    next.add(id);
    unlockedRef.current = next;
    setUnlocked(next);

    setLatestUnlock(achievement);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setLatestUnlock(null), 3000);
  }, []);

  const isUnlocked = useCallback((id: string) => unlocked.has(id), [unlocked]);

  return { unlocked, latestUnlock, unlock, isUnlocked, allAchievements: ACHIEVEMENTS };
}
