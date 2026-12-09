import { useCallback, useRef, useEffect } from 'react';
import { shouldReduceMotion } from '../utils/motionGuards';

/* === Tea-themed confetti using dynamic canvas-confetti with reduced-motion guard === */
export function useConfetti() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const fireTeaConfetti = useCallback(() => {
    if (shouldReduceMotion()) return;
    void import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4ade80', '#22c55e', '#92400e', '#a16207', '#d97706'],
        shapes: ['circle'],
        gravity: 1.2,
        ticks: 150,
      });
    });
  }, []);

  const fireRageConfetti = useCallback(() => {
    if (shouldReduceMotion()) return;
    void import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#ff0000', '#ff4444', '#ff6600', '#ff9900'],
        shapes: ['circle'],
        gravity: 0.8,
        ticks: 200,
      });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        if (shouldReduceMotion()) return;
        confetti({
          particleCount: 60,
          spread: 120,
          origin: { y: 0.4, x: 0.3 },
          colors: ['#ff0000', '#ff4444'],
          shapes: ['circle'],
          ticks: 150,
        });
        confetti({
          particleCount: 60,
          spread: 120,
          origin: { y: 0.4, x: 0.7 },
          colors: ['#ff0000', '#ff4444'],
          shapes: ['circle'],
          ticks: 150,
        });
      }, 200);
    });
  }, []);

  const fireAchievementConfetti = useCallback(() => {
    if (shouldReduceMotion()) return;
    void import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.3 },
        colors: ['#fbbf24', '#f59e0b', '#d97706', '#ffffff'],
        shapes: ['circle'],
        gravity: 1.5,
        ticks: 100,
      });
    });
  }, []);

  return { fireTeaConfetti, fireRageConfetti, fireAchievementConfetti };
}
