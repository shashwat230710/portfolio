import { memo, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Zero-lag desktop-only editorial cursor accent.
 * Uses direct-DOM translate3d inside a demand-driven rAF (goes completely idle when stationary),
 * triggers zero React re-renders on pointermove, and avoids full-viewport overlay layers.
 */
export const CustomCursor = memo(function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const pointerQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    if (!pointerQuery.matches) return;

    let rafId = 0;
    let pointerX = -100;
    let pointerY = -100;
    let isVisible = false;
    let isExpanded = false;
    let lastTarget: EventTarget | null = null;

    const flushPosition = () => {
      rafId = 0;
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      const dotScale = isExpanded ? 0.6 : 1;
      const ringScale = isExpanded ? 1.5 : 1;

      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate3d(-50%, -50%, 0) scale(${dotScale})`;
      ring.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate3d(-50%, -50%, 0) scale(${ringScale})`;

      if (isVisible) {
        dot.style.opacity = '1';
        ring.style.opacity = isExpanded ? '0.82' : '0.45';
      } else {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
      }
    };

    const handleMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      isVisible = true;

      if (event.target !== lastTarget) {
        lastTarget = event.target;
        const target = event.target as HTMLElement | null;
        isExpanded = Boolean(
          target?.closest('a, button, [role="tab"], input, [data-cursor="expand"]'),
        );
      }

      if (!rafId) {
        rafId = requestAnimationFrame(flushPosition);
      }
    };

    const handleLeave = () => {
      isVisible = false;
      lastTarget = null;
      if (!rafId) {
        rafId = requestAnimationFrame(flushPosition);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0, transform: 'translate3d(-100px, -100px, 0)' }}
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden h-1.5 w-1.5 rounded-full bg-amber-400 will-change-transform lg:block"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0, transform: 'translate3d(-100px, -100px, 0)' }}
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden h-7 w-7 rounded-full border border-amber-400/70 transition-opacity duration-100 will-change-transform lg:block"
      />
    </>
  );
});
