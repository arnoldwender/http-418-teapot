import { useState, useEffect, useRef } from 'react';
import { glitchText } from '../data/teapot-content';
import { shouldReduceMotion } from '../utils/motionGuards';

const BASE_TITLE = 'I AM A TEAPOT';

export function useGlitchTitle() {
  const [titleText, setTitleText] = useState(BASE_TITLE);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (shouldReduceMotion()) return;
    const iv = setInterval(() => {
      setTitleText(glitchText(BASE_TITLE, 0.12));
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setTitleText(BASE_TITLE), 120);
    }, 4000);
    return () => {
      clearInterval(iv);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return titleText;
}
