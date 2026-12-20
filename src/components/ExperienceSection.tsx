import { memo, useEffect, useRef, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data';
import { isValidDestinationUrl } from '../utils/portfolio';
import { RevealBlock } from './MotionPrimitives';
import { SpotlightCard } from './InteractiveSurfaces';

export const ExperienceSection = memo(function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);

  // Zero-lag scroll-drawn glowing timeline rail (cached geometry, GPU scaleY only)
  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    let rafId = 0;
    let railTop = 0;
    let railHeight = 1;
    let lastScrollHeight = 0;

    const measureRail = () => {
      if (!timelineRef.current) return;
      lastScrollHeight = document.documentElement.scrollHeight;
      const rect = timelineRef.current.getBoundingClientRect();
      railTop = rect.top + window.scrollY;
      railHeight = Math.max(1, rect.height);
    };

    const updateRail = () => {
      rafId = 0;
      if (!fillRef.current) return;
      if (document.documentElement.scrollHeight !== lastScrollHeight) {
        measureRail();
      }
      const viewportFocusY = window.scrollY + window.innerHeight * 0.68;
      const progress = Math.min(1, Math.max(0.14, (viewportFocusY - railTop) / railHeight));
      fillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateRail);
    };

    const handleResize = () => {
      measureRail();
      handleScroll();
    };

    measureRail();
    updateRail();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-[1440px] px-3 py-16 sm:px-5 sm:py-24"
    >
      <RevealBlock>
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#26262B] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA] uppercase">
              03 / EXPERIENCE
            </p>
            <h2
              id="experience-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl"
            >
              Applied ML pipelines &amp; GenAI evaluation.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
            Hands-on engineering roles combining causal dynamic pricing, multi-spectral forecasting, and generative AI workflow optimization.
          </p>
        </div>
      </RevealBlock>

      <div ref={timelineRef} className="relative md:pl-10">
        {/* Scroll-Drawn Vertical Progress Rail (desktop/tablet) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 bottom-3 left-3 hidden w-[2px] overflow-hidden rounded-full bg-[#26262B] md:block"
        >
          <div
            ref={fillRef}
            style={{ transform: prefersReducedMotion ? 'scaleY(1)' : 'scaleY(0.18)' }}
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-amber-400 via-amber-500 to-amber-300/60 will-change-transform"
          />
        </div>

        <div className="space-y-5">
          {EXPERIENCE.map((item, idx) => {
            const isCurrent = item.period.toLowerCase().includes('present');
            return (
              <div key={item.id} className="relative">
                {/* Timeline Milestone Node */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-9 -left-[34px] hidden h-3.5 w-3.5 items-center justify-center md:flex"
                >
                  {isCurrent && !prefersReducedMotion && (
                    <span
                      style={{ '--sonar-dur': '2.4s' } as CSSProperties}
                      className="animate-sonar-ring absolute h-4 w-4 rounded-full border border-amber-400/80"
                    />
                  )}
                  <span
                    className={`h-2.5 w-2.5 rounded-full border ${
                      isCurrent
                        ? 'border-amber-300 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.75)]'
                        : 'border-amber-400/60 bg-[#16161A]'
                    }`}
                  />
                </div>

                <SpotlightCard
                  beamDelay={idx * 2.4}
                  beamDuration={7.8}
                  className="group rounded-3xl border border-[#26262B] bg-[#16161A] p-6 transition-colors duration-300 hover:border-white/25 sm:p-8"
                >
                  <article className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                    {/* Left Column: Timeline & Organization */}
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase tabular-nums">
                        <span className="text-amber-400">0{idx + 1}</span>
                        <span aria-hidden="true">/</span>
                        <time>{item.period}</time>
                      </div>
                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#F4F4F5]">
                        {item.role}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#A1A1AA]">
                        {isValidDestinationUrl(item.organizationUrl) ? (
                          <a
                            href={item.organizationUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${item.organization} — ${item.organizationLinkLabel ?? 'External link'}`}
                            className="inline-flex items-center gap-1 font-medium text-[#F4F4F5] transition-colors hover:text-amber-300"
                          >
                            <span>{item.organization}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="font-medium text-[#F4F4F5]">{item.organization}</span>
                        )}
                        <span aria-hidden="true" className="text-zinc-600">·</span>
                        <span>{item.location}</span>
                      </div>
                    </div>

                    {/* Right Column: Impact Bullets & Grounded Tags */}
                    <div className="lg:col-span-8">
                      <ul className="space-y-3">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base"
                          >
                            <CheckCircle2
                              className="mt-1 h-4 w-4 shrink-0 text-amber-400"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#26262B] pt-4 font-mono text-[11px] text-[#A1A1AA]">
                        {item.tags.map((tag, tagIndex) => (
                          <span key={tag} className="inline-flex items-center gap-3">
                            <span>{tag}</span>
                            {tagIndex < item.tags.length - 1 && (
                              <span aria-hidden="true" className="text-zinc-600">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
