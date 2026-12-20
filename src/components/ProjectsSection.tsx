import { memo, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { FEATURED_DECK_PROJECTS, type ProjectItem } from '../data';
import { ProjectVisual } from './ProjectVisuals';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import { AnimatedMetricValue, SpotlightCard } from './InteractiveSurfaces';

const STICKY_TOP_CLASSES = ['lg:top-12 z-10', 'lg:top-16 z-20', 'lg:top-20 z-30'];

/**
 * Section C — Selected Work Sticky Stacking Project Deck (01 — 03).
 *
 * CRITICAL CSS STICKY RULE: Neither the section wrapper nor the stacking deck
 * container uses `overflow-hidden` so `lg:sticky` cards pin and overlap smoothly
 * as the visitor scrolls through the three featured projects.
 */
export const ProjectsSection = memo(function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.cardIndex);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: 0.1 },
    );

    cardRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProject]);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="mx-auto w-full max-w-[1440px] px-3 py-8 sm:px-5 lg:py-12"
    >
      {/* Rounded dark stage container — deliberately NO overflow-hidden so lg:sticky works */}
      <div className="rounded-3xl border border-[#26262B] bg-[#141417] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        {/* Section Header + Dynamic Right Counter */}
        <RevealBlock>
          <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#8E8E93] uppercase">
                SELECTED WORK / 01 — 03
              </p>
              <h2
                id="selected-work-heading"
                className="mt-4 text-4xl font-bold tracking-[-0.035em] text-[#F4F4F5] sm:text-5xl lg:text-[3.5rem]"
              >
                Ideas into systems.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8E8E93] sm:text-base">
                Three projects. Three different problems. One engineering mindset.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start md:self-end">
              <span className="font-mono text-xs tracking-[0.22em] text-[#F4F4F5] uppercase tabular-nums">
                0{activeIndex + 1} <span className="text-[#52525B]">/</span> 0
                {FEATURED_DECK_PROJECTS.length}
              </span>
            </div>
          </div>
        </RevealBlock>

        {/* Sticky Stacking Project Deck (3 Cards) */}
        <div
          data-testid="sticky-project-deck"
          className="mt-10 flex flex-col gap-8 lg:mt-14 lg:gap-12"
        >
          {FEATURED_DECK_PROJECTS.map((project, idx) => {
            const mediaOnRight = idx === 1;
            const stickyClass = STICKY_TOP_CLASSES[idx] ?? 'lg:top-28 z-30';
            const cleanTitle = project.title.replace(/\.$/, '');

            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-card-index={idx}
                data-cursor-label={`Explore / ${cleanTitle}`}
                className={`lg:sticky ${stickyClass}`}
              >
                <SpotlightCard
                  enableTilt={false}
                  beamDelay={idx * 2.2}
                  beamDuration={8.2}
                  className="group rounded-3xl border border-[#26262B] bg-[#16161B] shadow-[0_24px_70px_rgba(0,0,0,0.58)] hover:border-white/20"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[460px]">
                    {/* Visual Mockup / Interactive System Frame */}
                    <div
                      className={`relative overflow-hidden border-b border-white/10 lg:col-span-6 lg:border-b-0 ${
                        mediaOnRight
                          ? 'lg:order-2 lg:border-l'
                          : 'lg:order-1 lg:border-r'
                      }`}
                    >
                      <ProjectVisual type={project.visualType} interactive />
                    </div>

                    {/* Editorial Content Column */}
                    <div
                      className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
                        mediaOnRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#8E8E93] uppercase">
                            {project.categoryLabel}
                          </p>
                          <span className="font-mono text-[11px] tracking-[0.16em] text-[#52525B] tabular-nums">
                            {project.year}
                          </span>
                        </div>

                        <h3 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl">
                          {project.title}
                        </h3>

                        <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                          {project.summary}
                        </p>

                        {/* Grounded Key Metrics Strip */}
                        <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-4">
                          {project.metrics.map((metric) => (
                            <div key={metric.label} className="min-w-0">
                              <AnimatedMetricValue
                                value={metric.value}
                                className="font-mono text-sm font-semibold text-[#F4F4F5] tabular-nums sm:text-base"
                              />
                              <p className="mt-0.5 truncate font-mono text-[10px] tracking-[0.1em] text-[#8E8E93] uppercase">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Monospace Tags + Explore Project Action */}
                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                        <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E8E93] uppercase">
                          {project.tagsLine}
                        </p>

                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="editorial-underline inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F4F5] transition-colors hover:text-amber-300 cursor-pointer whitespace-nowrap"
                          >
                            <span>Explore project</span>
                            <ArrowUpRight className="h-4 w-4 text-[#8E8E93]" aria-hidden="true" />
                          </button>

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              aria-label={`View ${cleanTitle} source on GitHub`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#101014] text-[#A1A1AA] transition-colors hover:border-white/35 hover:text-[#F4F4F5]"
                            >
                              <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              aria-label={`Open ${cleanTitle} live link`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#101014] text-[#A1A1AA] transition-colors hover:border-amber-400/50 hover:text-amber-300"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Architecture Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#26262B] bg-[#141417] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-amber-400 uppercase">
                    {selectedProject.categoryLabel}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#8E8E93]">{selectedProject.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1C1C21] text-[#F4F4F5] transition-colors hover:border-white/35 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                <ProjectVisual type={selectedProject.visualType} interactive />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E8E93] uppercase">
                  ENGINEERING HIGHLIGHTS
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#0D0D0F] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#A1A1AA] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F5] px-5 py-2.5 text-xs font-semibold text-[#111114] transition-colors hover:bg-white"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#101014] px-5 py-2.5 text-xs font-semibold text-[#F4F4F5] transition-colors hover:border-amber-400/50 hover:text-amber-300"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Project</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
