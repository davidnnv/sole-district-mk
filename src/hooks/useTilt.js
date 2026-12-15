import { useCallback, useRef } from 'react';

// 3D tilt that follows the mouse. Sets CSS variables on the element:
// --rx / --ry (rotation) and --mx / --my (pointer position, used for the light glare).
// Does nothing on touch screens or when the visitor prefers reduced motion.
export function useTilt(max = 10) {
  const ref = useRef(null);

  const onPointerMove = useCallback((e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${((px - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-(py - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    el.classList.add('is-tilting');
  }, [max]);

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    ['--rx', '--ry', '--mx', '--my'].forEach((p) => el.style.removeProperty(p));
    el.classList.remove('is-tilting');
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
