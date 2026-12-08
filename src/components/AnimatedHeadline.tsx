import React, { useEffect, useState } from 'react';

const PREFIX = 'Building dreams with ';
const ANIMATED_PHRASE = 'precision and excellence';

export const AnimatedHeadline: React.FC = () => {
  const [charCount, setCharCount] = useState(ANIMATED_PHRASE.length);
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'erasing' | 'waiting'>('pausing');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setCharCount(ANIMATED_PHRASE.length);
      return;
    }

    let timer: ReturnType<typeof setTimeout>;
    if (phase === 'typing') {
      if (charCount < ANIMATED_PHRASE.length) {
        timer = setTimeout(() => setCharCount((c) => c + 1), 95);
      } else {
        setPhase('pausing');
      }
    } else if (phase === 'pausing') {
      timer = setTimeout(() => setPhase('erasing'), 2000);
    } else if (phase === 'erasing') {
      if (charCount > 0) {
        timer = setTimeout(() => setCharCount((c) => c - 1), 45);
      } else {
        setPhase('waiting');
      }
    } else {
      timer = setTimeout(() => setPhase('typing'), 400);
    }

    return () => clearTimeout(timer);
  }, [charCount, phase, reducedMotion]);

  const visiblePhrase = reducedMotion
    ? ANIMATED_PHRASE
    : ANIMATED_PHRASE.slice(0, charCount);

  return (
    <h2 className="font-['Montserrat',sans-serif] text-[26px] sm:text-[32px] lg:text-[35px] font-bold leading-snug text-[#333333] text-center">
      <span>{PREFIX}</span>
      <span className="text-[#FF6700] font-extrabold inline-block">
        <span>{visiblePhrase}</span>
        {!reducedMotion && (
          <span className="eman-typing-cursor text-[#FF6700]" aria-hidden="true">
            |
          </span>
        )}
      </span>
      <span className="sr-only">{ANIMATED_PHRASE}</span>
    </h2>
  );
};
