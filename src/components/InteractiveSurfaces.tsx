import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from 'framer-motion';
import { parseAnimatedMetric } from '../utils/portfolio';
import { CINEMATIC_EASE } from './MotionPrimitives';

/**
 * Sleek 2px gradient scroll progress bar pinned to the very top of the viewport,
 * driven by useScroll + useSpring (GPU-composited scaleX only).
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      data-testid="global-scroll-progress"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-blue-600 via-blue-400 to-sky-300 shadow-[0_0_10px_rgba(59,130,246,0.55)]"
    />
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
}

/**
 * Interactive dark surface with cursor-following radial spotlight glow
 * powered by pure CSS custom properties updated via onMouseMove.
 */
export function SpotlightCard({
  children,
  className = '',
  enableTilt = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);

    if (enableTilt && !prefersReducedMotion) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      rawRotateX.set(-py * 3.2);
      rawRotateY.set(px * 3.2);
    }
  };

  const handleMouseLeave = () => {
    if (enableTilt) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt && !prefersReducedMotion
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
      className={`spotlight-surface ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedMetricValueProps {
  value: string;
  className?: string;
  as?: 'p' | 'dd' | 'span';
}

/**
 * Counts up leading numeric resume metrics smoothly the first time they scroll
 * into view, falling back instantly when prefers-reduced-motion is enabled.
 */
export function AnimatedMetricValue({
  value,
  className = '',
  as = 'p',
}: AnimatedMetricValueProps) {
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef<boolean>(false);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    const parsed = parseAnimatedMetric(value);
    if (!parsed || prefersReducedMotion || !isInView || hasAnimatedRef.current) {
      if (prefersReducedMotion || !parsed) {
        setDisplay(value);
      }
      return;
    }

    hasAnimatedRef.current = true;
    const durationMs = 780;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const current = parsed.target * eased;
      const formatted =
        parsed.decimals > 0 ? current.toFixed(parsed.decimals) : String(Math.round(current));
      setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, value]);

  if (as === 'dd') {
    return (
      <dd ref={ref as React.RefObject<HTMLElement>} className={className}>
        {display}
      </dd>
    );
  }

  if (as === 'span') {
    return (
      <span ref={ref as React.RefObject<HTMLSpanElement>} className={className}>
        {display}
      </span>
    );
  }

  return (
    <p ref={ref as React.RefObject<HTMLParagraphElement>} className={className}>
      {display}
    </p>
  );
}

const MARQUEE_ITEMS = [
  'Python',
  'TensorFlow / PyTorch',
  'LangChain',
  'Hugging Face',
  'RAG & Vector Search',
  'FastAPI & Flask',
  'Scikit-learn',
  'Docker',
  'React.js & Node.js',
  'Time-Dependent A*',
  'Double Machine Learning',
  'Multimodal Forensics',
  '500+ LeetCode DSA',
];

/**
 * Slow continuous horizontal tech-stack marquee grounded strictly in Shashwat's resume.
 * Pauses cleanly on hover and subtly reverses direction on upward scroll.
 */
export function ResumeMarquee() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const [reverseDirection, setReverseDirection] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollVelocity.on('change', (latest) => {
      if (latest < -180) {
        setReverseDirection(true);
      } else if (latest > 180) {
        setReverseDirection(false);
      }
    });
    return () => unsubscribe();
  }, [scrollVelocity]);

  return (
    <div
      aria-hidden="true"
      className="marquee-group relative overflow-hidden border-b border-white/10 bg-[#0C0C10] py-3.5 select-none"
    >
      {/* Edge contrast fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0C0C10] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0C0C10] to-transparent sm:w-28" />

      <div
        className={`animate-marquee flex items-center gap-7 font-mono text-xs tracking-wide text-zinc-400 ${
          reverseDirection ? 'marquee-reverse' : ''
        }`}
      >
        {[0, 1].map((dupIdx) => (
          <div key={dupIdx} className="flex shrink-0 items-center gap-7 pr-7">
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${dupIdx}-${item}`} className="inline-flex items-center gap-7">
                <span className="transition-colors duration-150 hover:text-zinc-100">{item}</span>
                <span className="text-blue-400/55">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
