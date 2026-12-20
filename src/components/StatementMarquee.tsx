import { memo } from 'react';

const STATEMENT_REPEATS = [0, 1, 2, 3];

/**
 * Section F — Statement Marquee Band.
 * Full-width horizontal strip featuring massive condensed uppercase
 * "BUILD. QUESTION. REPEAT." typography in muted grey (#52525B) with smooth
 * continuous GPU marquee drift.
 */
export const StatementMarquee = memo(function StatementMarquee() {
  return (
    <section
      aria-label="Engineering ethos"
      className="w-full overflow-hidden border-y border-white/10 bg-[#0D0D0F] py-10 sm:py-14"
    >
      <div className="flex w-max animate-marquee-statement select-none will-change-transform">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1}
            className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
          >
            {STATEMENT_REPEATS.map((rep) => (
              <span
                key={`${trackIdx}-${rep}`}
                className="font-editorial text-[clamp(3.75rem,10vw,8.5rem)] leading-[0.9] tracking-[0.02em] text-[#52525B] uppercase transition-colors duration-300 hover:text-[#8E8E93]"
              >
                BUILD. QUESTION. REPEAT.
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
});
