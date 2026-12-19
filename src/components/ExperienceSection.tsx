import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../data';
import { SpotlightCard } from './InteractiveSurfaces';
import { CINEMATIC_EASE, RevealBlock, SectionHeader } from './MotionPrimitives';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });
  const rawScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scaleY = useSpring(rawScaleY, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <RevealBlock>
          <SectionHeader
            index="02"
            id="experience-heading"
            title="Experience"
            subtitle="Applied machine learning engineering, causal forecasting pipelines, and generative AI workflow evaluation."
          />
        </RevealBlock>

        <div ref={timelineRef} className="relative space-y-8 pl-6 sm:pl-9">
          {/* Base timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] w-px bg-white/10 sm:left-[9px]"
          />

          {/* Scroll-linked illuminated cobalt timeline progress beam */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY }}
              className="absolute top-3 bottom-3 left-[7px] w-[2px] -ml-[0.5px] origin-top rounded-full bg-gradient-to-b from-blue-400 via-blue-500 to-sky-300 shadow-[0_0_12px_rgba(59,130,246,0.55)] sm:left-[9px]"
            />
          )}

          {EXPERIENCE.map((item, index) => (
            <RevealBlock
              key={item.id}
              delay={index * 0.12}
              yOffset={28}
              initialScale={0.97}
            >
              <div className="group relative">
                {/* Animated milestone dot that lights up & pulses when entering viewport */}
                <motion.span
                  aria-hidden="true"
                  initial={
                    prefersReducedMotion
                      ? false
                      : { scale: 0.6, opacity: 0.35 }
                  }
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease: CINEMATIC_EASE,
                  }}
                  className="absolute top-7 -left-[23px] z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-blue-400 bg-[#09090B] shadow-[0_0_14px_rgba(96,165,250,0.65)] transition-transform duration-200 group-hover:scale-125 sm:-left-[33px]"
                >
                  {!prefersReducedMotion && (
                    <motion.span
                      initial={{ scale: 1, opacity: 0.7 }}
                      whileInView={{ scale: [1, 2.35], opacity: [0.7, 0] }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 1.1,
                        delay: index * 0.12 + 0.15,
                        ease: 'easeOut',
                      }}
                      className="absolute inset-0 rounded-full border border-blue-400/80"
                    />
                  )}
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                </motion.span>

                <SpotlightCard className="specular-rim rounded-2xl border border-white/10 bg-[#121216] p-6 transition-colors duration-200 hover:border-blue-400/35 sm:p-7">
                  <article className="relative z-10">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-zinc-100 transition-colors duration-150 group-hover:text-white sm:text-xl">
                          {item.role}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
                          {item.organizationUrl ? (
                            <a
                              href={item.organizationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${item.organization} — ${item.organizationLinkLabel ?? 'External link'}`}
                              className="group/link inline-flex items-center gap-1 font-medium text-blue-400 transition-colors hover:text-blue-300"
                            >
                              <span>{item.organization}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : (
                            <span className="font-medium text-blue-400">{item.organization}</span>
                          )}
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="text-zinc-400">{item.location}</span>
                        </div>
                      </div>

                      <time className="font-mono text-xs font-medium text-zinc-400 tabular-nums sm:text-right sm:text-[13px] whitespace-nowrap shrink-0">
                        {item.period}
                      </time>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400/60"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Unboxed inline metadata focus areas */}
                    <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
                      {item.tags.map((tag, tagIdx) => (
                        <span key={tag} className="inline-flex items-center gap-2.5">
                          <span className="transition-colors duration-150 group-hover:text-zinc-300">
                            {tag}
                          </span>
                          {tagIdx < item.tags.length - 1 && (
                            <span aria-hidden="true" className="text-zinc-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </article>
                </SpotlightCard>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
