import { memo } from 'react';
import { PERSONAL_INFO } from '../data';
import { RevealBlock } from './MotionPrimitives';

/**
 * Section B — Editorial Context Statement ("01 / A LITTLE CONTEXT").
 * Minimalist dark typography block with generous vertical breathing room.
 */
export const ContextSection = memo(function ContextSection() {
  return (
    <section
      id="context"
      aria-labelledby="context-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="max-w-6xl">
        <RevealBlock>
          <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#8E8E93] uppercase">
            01 / A LITTLE CONTEXT
          </p>

          <h2
            id="context-heading"
            className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.75rem]"
          >
            <span className="block text-[#F4F4F5]">
              Building intelligent systems for real-world problems.
            </span>
            <span className="mt-1 block text-[#8E8E93]">
              Curiosity is the starting point.
            </span>
          </h2>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#8E8E93] uppercase">
                AI / ML / FULL-STACK
              </p>
            </div>
            <div className="md:col-span-8">
              <p className="max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {PERSONAL_INFO.contextParagraph}
              </p>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
});
