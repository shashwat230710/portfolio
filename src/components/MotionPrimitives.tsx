import type { ReactNode } from 'react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
  initialScale?: number;
  withBlur?: boolean;
}

/**
 * Static structural wrapper for editorial sections and cards.
 * Renders immediately in place with zero IntersectionObserver or whileInView pop-up delay
 * so fast scrolling and cross-origin iframe embeds stay 100% instantaneous and smooth.
 */
export function RevealBlock({ children, className }: RevealBlockProps) {
  return <div className={className}>{children}</div>;
}
