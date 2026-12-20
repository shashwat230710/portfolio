import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Enables subtle GPU 3D perspective tilt on desktop pointer hover */
  enableTilt?: boolean;
  /** Staggered delay (seconds) for the constant ambient top-border light sweep */
  beamDelay?: number;
  /** Duration (seconds) for the ambient top-border light sweep */
  beamDuration?: number;
}

const SPOTLIGHT_HALF_SIZE = 230;

/**
 * Dark editorial bento card surface with:
 * 1. Constant living hairline amber light beam sweeping the top edge (GPU transform/opacity).
 * 2. Compositor-only cursor spotlight (moves pre-painted glow layer via translate3d).
 * 3. Optional subtle 3D perspective micro-tilt (±2.2deg) with mouseenter-cached bounds.
 * Zero repaints, zero synchronous layout reads during mousemove.
 */
export function SpotlightCard({
  children,
  className = '',
  enableTilt = true,
  beamDelay = 0,
  beamDuration = 7.5,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const latestPosRef = useRef<{ x: number; y: number; rx: number; ry: number }>({
    x: 0,
    y: 0,
    rx: 0,
    ry: 0,
  });

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = (event: MouseEvent<HTMLDivElement>) => {
    rectRef.current = event.currentTarget.getBoundingClientRect();
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = rectRef.current ?? event.currentTarget.getBoundingClientRect();
    rectRef.current = rect;
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    latestPosRef.current.x = localX - SPOTLIGHT_HALF_SIZE;
    latestPosRef.current.y = localY - SPOTLIGHT_HALF_SIZE;

    if (enableTilt && !prefersReducedMotion) {
      const nx = (localX / Math.max(1, rect.width)) * 2 - 1;
      const ny = (localY / Math.max(1, rect.height)) * 2 - 1;
      latestPosRef.current.rx = -ny * 2.1;
      latestPosRef.current.ry = nx * 2.1;
    }

    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const { x, y, rx, ry } = latestPosRef.current;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (enableTilt && !prefersReducedMotion && cardRef.current) {
        cardRef.current.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -2px, 0)`;
      }
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
  };

  const beamStyle = {
    '--beam-delay': `${beamDelay}s`,
    '--beam-duration': `${beamDuration}s`,
  } as CSSProperties;

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-surface overflow-hidden transition-[transform,border-color] duration-200 ease-out will-change-transform ${className}`}
    >
      {!prefersReducedMotion && (
        <div aria-hidden="true" style={beamStyle} className="card-border-beam" />
      )}
      <div ref={glowRef} aria-hidden="true" className="spotlight-glow" />
      {children}
    </div>
  );
}

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Lightweight direct-DOM magnetic pull wrapper for primary CTA pills.
 * Caches bounds on mouseenter and updates transform on the compositor with zero spring loops.
 */
export function Magnetic({ children, className = '', strength = 0.24 }: MagneticProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const targetOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (prefersReducedMotion || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = rectRef.current ?? ref.current.getBoundingClientRect();
    rectRef.current = rect;
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    targetOffsetRef.current.x = Math.max(-11, Math.min(11, offsetX));
    targetOffsetRef.current.y = Math.max(-7, Math.min(7, offsetY));

    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      if (ref.current) {
        const { x, y } = targetOffsetRef.current;
        ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  if (prefersReducedMotion) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform duration-150 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Ultra-slim 2px warm amber-to-white scroll progress bar pinned to viewport top.
 * Uses a passive native scroll listener + rAF direct scaleX transform with zero
 * React re-renders or Framer Motion scroll overhead.
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    let rafId = 0;
    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );

    const updateBar = () => {
      rafId = 0;
      if (!barRef.current) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      barRef.current.style.transform = `scaleX(${progress})`;
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateBar);
    };

    const handleResize = () => {
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      handleScroll();
    };

    updateBar();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{ transform: 'scaleX(0)' }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-amber-500 via-amber-300 to-zinc-100 will-change-transform"
    />
  );
}

interface AnimatedMetricValueProps {
  value: string;
  className?: string;
  as?: 'p' | 'dd' | 'span';
}

/**
 * Renders verified resume metrics immediately in crisp tabular monospace with zero
 * scroll delay or per-frame rAF jitter.
 */
export function AnimatedMetricValue({
  value,
  className = '',
  as: Tag = 'p',
}: AnimatedMetricValueProps) {
  return <Tag className={className}>{value}</Tag>;
}
