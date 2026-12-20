import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

/**
 * Crisp editorial fade-up reveal for headlines and narrative blocks.
 * Uses viewport={{ once: true, amount: "some" }} with zero rootMargin so elements
 * reveal immediately on first visible pixel across both full-screen and embedded preview frames.
 */
export function RevealBlock({
  children,
  delay = 0,
  className = '',
  yOffset = 24,
}: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.48, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
