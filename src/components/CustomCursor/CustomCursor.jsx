import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const cursorRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const pos = { x: -120, y: -120 };
    const target = { x: pos.x, y: pos.y };
    let rafId = 0;

    const lerp = (a, b, t) => a + (b - a) * t;

    const tick = () => {
      pos.x = lerp(pos.x, target.x, 0.22);
      pos.y = lerp(pos.y, target.y, 0.22);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setIsHidden(false);

      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;

      const textHolder = el.closest('[data-cursor-text]');
      if (textHolder) {
        setCursorText(textHolder.getAttribute('data-cursor-text') || '');
        setIsPointer(false);
        return;
      }

      setCursorText('');
      const interactive = el.closest('a, button, [role="button"], input, .cursor-pointer');
      setIsPointer(Boolean(interactive));
    };

    const onLeave = () => setIsHidden(true);
    const onClearState = () => {
      setCursorText('');
      setIsPointer(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onClearState, { passive: true });
    window.addEventListener('click', onClearState, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onClearState);
      window.removeEventListener('click', onClearState);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const cls = [
    'mf-cursor -exclusion',
    isHidden ? '-hidden' : '',
    isPointer ? '-pointer' : '',
    cursorText ? '-text -active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={cursorRef} className={cls} aria-hidden="true">
      <div className="mf-cursor-text">{cursorText}</div>
    </div>
  );
}
