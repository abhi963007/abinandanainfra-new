import { useEffect, useState } from 'react';
import { CapsulesWordmark } from '../Icons/Icons.jsx';

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const step = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        setExiting(true);
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 550);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-darkBrown transition-opacity duration-500 ease-out pointer-events-none ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-white transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
        <div className="relative z-10 mix-blend-exclusion text-white w-[180px] md:w-[220px] lg:w-[calc(240/1920*100vw)]">
          <CapsulesWordmark className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
}
