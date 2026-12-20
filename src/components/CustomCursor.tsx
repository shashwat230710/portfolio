import { memo, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * Desktop-only editorial custom cursor (automatically disabled on touch devices).
 * Features a smooth-following white dot + subtle outer ring via Framer Motion spring physics,
 * and morphs into a floating pill tooltip ("Explore / [Project Title]") over featured project cards.
 */
export const CustomCursor = memo(function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');

  const visibleRef = useRef<boolean>(false);
  const expandedRef = useRef<boolean>(false);
  const labelRef = useRef<string>('');
  const lastTargetRef = useRef<EventTarget | null>(null);
  const lastCoordsRef = useRef<{ x: number; y: number }>({ x: -120, y: -120 });

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);
  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.25 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.25 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!finePointer.matches) return;
    setEnabled(true);

    let scrollRaf = 0;

    const syncTargetState = (target: HTMLElement | null) => {
      const labelEl = target?.closest('[data-cursor-label]') as HTMLElement | null;
      const nextLabel = labelEl?.getAttribute('data-cursor-label') ?? '';
      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }

      const nextExpanded = Boolean(
        nextLabel || target?.closest('a, button, [role="tab"], input, [data-cursor="expand"]'),
      );
      if (nextExpanded !== expandedRef.current) {
        expandedRef.current = nextExpanded;
        setExpanded(nextExpanded);
      }
    };

    const handleMove = (event: PointerEvent) => {
      lastCoordsRef.current.x = event.clientX;
      lastCoordsRef.current.y = event.clientY;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      if (event.target !== lastTargetRef.current) {
        lastTargetRef.current = event.target;
        syncTargetState(event.target as HTMLElement | null);
      }
    };

    const handleScroll = () => {
      if (!visibleRef.current || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const { x, y } = lastCoordsRef.current;
        if (x < 0 || y < 0) return;
        const underPointer = document.elementFromPoint(x, y) as HTMLElement | null;
        lastTargetRef.current = underPointer;
        syncTargetState(underPointer);
      });
    };

    const handleLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
      if (labelRef.current) {
        labelRef.current = '';
        setCursorLabel('');
      }
      lastTargetRef.current = null;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (!enabled || prefersReducedMotion) {
    return null;
  }

  const hasTooltip = Boolean(cursorLabel);

  return (
    <>
      {/* Crisp white dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !hasTooltip ? 1 : 0,
          scale: expanded ? 0.55 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden h-2 w-2 rounded-full bg-[#F4F4F5] shadow-[0_0_0_1px_rgba(13,13,15,0.65)] will-change-transform lg:block"
      />

      {/* Subtle outer spring ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !hasTooltip ? (expanded ? 0.85 : 0.42) : 0,
          scale: expanded ? 1.55 : 1,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden h-8 w-8 rounded-full border border-white/60 will-change-transform lg:block"
      />

      {/* Morphing floating pill tooltip ("Explore / [Project Title]") */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '16px',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && hasTooltip ? 1 : 0,
          scale: visible && hasTooltip ? 1 : 0.88,
        }}
        transition={{ duration: 0.14 }}
        className="pointer-events-none fixed top-0 left-0 z-[75] hidden items-center gap-1.5 rounded-full border border-white/25 bg-[#F4F4F5] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#111114] uppercase shadow-2xl will-change-transform whitespace-nowrap lg:inline-flex"
      >
        <span>{cursorLabel}</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </motion.div>
    </>
  );
});
