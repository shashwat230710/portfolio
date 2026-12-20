import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, X } from 'lucide-react';
import { ACHIEVEMENTS, CLASSROOM_ACHIEVEMENTS } from '../data';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import editorialArchiveLabImg from '../assets/images/editorial_archive_lab_1797764801855.jpg';

/**
 * Section G — Achievements & Editorial Visual ("Beyond the classroom.").
 * Asymmetric 2-column split: left stacked heading + hairline-divided list,
 * right tall 3:4 high-contrast monochrome engineering candid photograph.
 */
export const AchievementsSection = memo(function AchievementsSection() {
  const [modalMode, setModalMode] = useState<'all' | 'certificates' | null>(null);

  useEffect(() => {
    if (!modalMode) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModalMode(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [modalMode]);

  const modalItems =
    modalMode === 'certificates'
      ? ACHIEVEMENTS.filter((item) => item.category === 'Certification')
      : ACHIEVEMENTS;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Left Column: Stacked Heading + Hairline-Divided Achievements */}
        <div className="lg:col-span-7">
          <RevealBlock>
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#8E8E93] uppercase">
              MILESTONES &amp; FIELD WORK
            </p>
            <h2
              id="achievements-heading"
              className="mt-4 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F4F4F5] sm:text-5xl lg:text-[3.4rem]"
            >
              Beyond the
              <br />
              classroom.
            </h2>
          </RevealBlock>

          <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
            {CLASSROOM_ACHIEVEMENTS.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.04}>
                <div className="group flex flex-col gap-2 py-5 transition-colors hover:bg-white/[0.015] sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-base font-semibold tracking-tight text-[#F4F4F5] sm:text-lg">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93] uppercase">
                        · {item.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#8E8E93]">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 self-start pt-0.5">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#52525B] uppercase tabular-nums">
                      {item.year}
                    </span>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Open link for ${item.title}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-[#8E8E93] transition-colors hover:border-amber-400/50 hover:text-amber-300"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock delay={0.14}>
            <div className="mt-8 flex flex-wrap items-center gap-7">
              <button
                type="button"
                onClick={() => setModalMode('all')}
                className="editorial-underline inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.15em] text-[#F4F4F5] uppercase transition-colors hover:text-amber-300 cursor-pointer"
              >
                <span>View all achievements</span>
                <ArrowUpRight className="h-4 w-4 text-amber-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setModalMode('certificates')}
                className="editorial-underline inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.15em] text-[#A1A1AA] uppercase transition-colors hover:text-[#F4F4F5] cursor-pointer"
              >
                <span>View certificates</span>
                <ArrowUpRight className="h-4 w-4 text-[#8E8E93]" aria-hidden="true" />
              </button>
            </div>
          </RevealBlock>
        </div>

        {/* Right Column: Tall 3:4 Monochrome Editorial Archive Photograph */}
        <div className="lg:col-span-5">
          <RevealBlock delay={0.08}>
            <figure className="group">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141417]">
                <img
                  src={editorialArchiveLabImg}
                  alt="Late-night AI engineering workspace with geospatial visualization, notebook sketches, and hardware components"
                  className="aspect-[3/4] w-full object-cover grayscale contrast-[1.08] transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3.5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#8E8E93] uppercase">
                <span>FROM THE PERSONAL ARCHIVE</span>
                <span className="text-[#52525B]">35MM · LAB BENCH</span>
              </figcaption>
            </figure>
          </RevealBlock>
        </div>
      </div>

      {/* Achievements & Certificates Modal */}
      <AnimatePresence>
        {modalMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="credentials-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
            onClick={() => setModalMode(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#26262B] bg-[#141417] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-amber-400 uppercase">
                    {modalMode === 'certificates'
                      ? 'VERIFIED CREDENTIALS'
                      : 'ACHIEVEMENTS & PROFILES'}
                  </p>
                  <h3
                    id="credentials-modal-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5]"
                  >
                    {modalMode === 'certificates'
                      ? 'Certificates & Coursework'
                      : 'Competitive Programming & Certifications'}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  aria-label="Close credentials modal"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1C1C21] text-[#F4F4F5] transition-colors hover:border-white/35 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 divide-y divide-white/10">
                {modalItems.map((ach) => (
                  <div
                    key={ach.id}
                    className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E8E93] uppercase">
                        <Award className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                        <span>{ach.issuerOrPlatform}</span>
                        {ach.year && <span>· {ach.year}</span>}
                      </div>
                      <h4 className="mt-1.5 text-base font-semibold text-[#F4F4F5]">
                        {ach.title}
                      </h4>
                      <p className="mt-1 text-sm text-[#A1A1AA]">{ach.detail}</p>
                    </div>

                    {ach.url && (
                      <a
                        href={ach.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/15 bg-[#0D0D0F] px-4 py-2 font-mono text-[11px] font-medium text-[#F4F4F5] transition-colors hover:border-amber-400/50 hover:text-amber-300 sm:self-center"
                      >
                        <span>{ach.linkLabel ?? 'Verify'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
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
