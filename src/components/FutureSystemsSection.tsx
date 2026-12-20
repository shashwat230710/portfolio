import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { FUTURE_CONCEPTS, type FutureConceptItem } from '../data';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import { SpotlightCard } from './InteractiveSurfaces';

/**
 * Section D — Future Systems / Concepts ("Next in the lab.").
 * 3-column dark bordered concept grid with spotlight glow, interactive
 * concept architecture drawer, and an Engineering Lab overview sheet.
 */
export const FutureSystemsSection = memo(function FutureSystemsSection() {
  const [selectedConcept, setSelectedConcept] = useState<FutureConceptItem | null>(null);
  const [labModalOpen, setLabModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!selectedConcept && !labModalOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedConcept(null);
        setLabModalOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedConcept, labModalOpen]);

  return (
    <section
      id="lab"
      aria-labelledby="future-systems-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-8 lg:py-28"
    >
      <RevealBlock>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#8E8E93] uppercase">
              FUTURE SYSTEMS / 03 CONCEPTS
            </p>
            <h2
              id="future-systems-heading"
              className="mt-4 text-4xl font-bold tracking-[-0.035em] text-[#F4F4F5] sm:text-5xl"
            >
              Next in the lab.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#8E8E93]">
            Active research prototypes exploring production MLOps drift control, real-time robotics perception, and autonomous agentic commerce.
          </p>
        </div>
      </RevealBlock>

      {/* 3-Column Dark Bordered Cards */}
      <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {FUTURE_CONCEPTS.map((concept, idx) => {
          const cleanTitle = concept.title.replace(/\.$/, '');
          return (
            <RevealBlock key={concept.id} delay={idx * 0.06}>
              <div
                data-cursor-label={`Explore / ${cleanTitle}`}
                className="h-full"
              >
                <SpotlightCard
                  enableTilt
                  beamDelay={idx * 1.9}
                  beamDuration={8}
                  className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#141417] p-6 hover:border-white/25 sm:p-7"
                >
                  <div>
                    <p className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#8E8E93] uppercase">
                      {concept.eyebrow}
                    </p>
                    <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-[#F4F4F5]">
                      {concept.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {concept.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {concept.stack.slice(0, 4).map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-[#0D0D0F] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#8E8E93] uppercase"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedConcept(concept)}
                        className="editorial-underline inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F4F5] transition-colors hover:text-amber-300 cursor-pointer"
                      >
                        <span>Explore concept</span>
                        <ArrowUpRight className="h-4 w-4 text-[#8E8E93]" aria-hidden="true" />
                      </button>

                      {concept.githubUrl && (
                        <a
                          href={concept.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`View ${cleanTitle} on GitHub`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0D0D0F] text-[#A1A1AA] transition-colors hover:border-white/35 hover:text-[#F4F4F5]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </RevealBlock>
          );
        })}
      </div>

      {/* Bottom Lab Action Link */}
      <RevealBlock delay={0.14}>
        <div className="mt-10 flex justify-start">
          <button
            type="button"
            onClick={() => setLabModalOpen(true)}
            className="editorial-underline inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-[#F4F4F5] uppercase transition-colors hover:text-amber-300 cursor-pointer"
          >
            <span>View Engineering Lab</span>
            <ArrowUpRight className="h-4 w-4 text-amber-400" aria-hidden="true" />
          </button>
        </div>
      </RevealBlock>

      {/* Concept Spec Modal */}
      <AnimatePresence>
        {selectedConcept && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
            onClick={() => setSelectedConcept(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-[#26262B] bg-[#141417] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-amber-400 uppercase">
                    {selectedConcept.eyebrow}
                  </p>
                  <h3
                    id="concept-modal-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5]"
                  >
                    {selectedConcept.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedConcept(null)}
                  aria-label="Close concept specification"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1C1C21] text-[#F4F4F5] transition-colors hover:border-white/35 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {selectedConcept.summary}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E8E93] uppercase">
                  SYSTEM ARCHITECTURE NOTES
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {selectedConcept.architecturePoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {selectedConcept.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#0D0D0F] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#A1A1AA] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {selectedConcept.githubUrl && (
                <div className="mt-6">
                  <a
                    href={selectedConcept.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F5] px-5 py-2.5 text-xs font-semibold text-[#111114] transition-colors hover:bg-white"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Inspect Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Engineering Lab Overview Modal */}
      <AnimatePresence>
        {labModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lab-overview-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
            onClick={() => setLabModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#26262B] bg-[#141417] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-amber-400 uppercase">
                    ENGINEERING LAB / ROADMAP
                  </p>
                  <h3
                    id="lab-overview-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5]"
                  >
                    Active R&amp;D Systems &amp; Architecture Notes
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLabModalOpen(false)}
                  aria-label="Close Engineering Lab overview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1C1C21] text-[#F4F4F5] transition-colors hover:border-white/35 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 divide-y divide-white/10">
                {FUTURE_CONCEPTS.map((item) => (
                  <div key={item.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E8E93] uppercase">
                        {item.eyebrow}
                      </p>
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-amber-300 uppercase hover:text-amber-200"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <h4 className="mt-1.5 text-lg font-bold text-[#F4F4F5]">{item.title}</h4>
                    <p className="mt-1.5 text-sm text-[#A1A1AA]">{item.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-[#0D0D0F] px-2.5 py-0.5 font-mono text-[10px] text-[#8E8E93]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
