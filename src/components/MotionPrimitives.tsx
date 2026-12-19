import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  initialScale?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
  initialScale = 1,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: initialScale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.52, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeader({ index, title, subtitle, id }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-2 sm:mb-12">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-blue-400 tabular-nums">
          {index}
        </span>
        <h2
          id={id}
          className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
