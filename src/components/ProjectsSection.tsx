import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data';
import {
  filterProjectsByCategory,
  getProjectById,
  isValidDestinationUrl,
} from '../utils/portfolio';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisuals';
import { AnimatedMetricValue, SpotlightCard } from './InteractiveSurfaces';

const PROJECT_FILTERS: Array<{ id: 'all' | ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Work' },
  { id: 'ai-ml', label: 'AI / ML' },
  { id: 'systems', label: 'Systems & Routing' },
  { id: 'hackathon', label: 'Hackathon' },
];

export const ProjectsSection = memo(function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const visibleProjects = filterProjectsByCategory(PROJECTS, activeFilter);
  const selectedProject: ProjectItem | undefined = getProjectById(PROJECTS, selectedProjectId);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto w-full max-w-[1440px] px-3 py-16 sm:px-5 sm:py-24"
    >
      {/* Numbered Monospace Header + Filter Tabs */}
      <RevealBlock>
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#26262B] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA] uppercase">
              01 / SELECTED WORK
            </p>
            <h2
              id="work-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl"
            >
              Engineered systems with verifiable outcomes.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  whileTap={{ scale: 0.96 }}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#111114]'
                      : 'border border-[#26262B] bg-[#16161A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4F4F5]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F4F4F5]"
                    />
                  )}
                  <span className="relative z-10 font-medium">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </RevealBlock>

      {/* Asymmetric Editorial Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {visibleProjects.map((project, index) => {
          const isWide = activeFilter === 'all' && project.featuredSpan === 'wide';
          const isCompact = activeFilter === 'all' && project.featuredSpan === 'compact';
          const isFull = activeFilter !== 'all' || project.featuredSpan === 'full';

          const colSpanClass = isFull
            ? 'lg:col-span-12'
            : isWide
              ? 'lg:col-span-7'
              : isCompact
                ? 'lg:col-span-5'
                : 'lg:col-span-6';

          const isHorizontalCard = project.visualType === 'rift';

          return (
            <RevealBlock
              key={project.id}
              delay={index * 0.04}
              yOffset={16}
              className={colSpanClass}
            >
              <SpotlightCard
                beamDelay={index * 1.9}
                beamDuration={7.2}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#26262B] bg-[#16161A] transition-colors duration-300 hover:border-white/25"
              >
                <article
                  data-cursor="expand"
                  className={`relative z-10 flex h-full ${
                    isHorizontalCard ? 'flex-col lg:grid lg:grid-cols-12' : 'flex-col'
                  }`}
                >
                  {/* Visual Preview Frame */}
                  <div className={isHorizontalCard ? 'lg:col-span-5' : ''}>
                    <ProjectVisual type={project.visualType} />
                  </div>

                  {/* Card Body */}
                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                      isHorizontalCard ? 'lg:col-span-7' : ''
                    }`}
                  >
                    <div>
                      {/* Quiet Unboxed Editorial Metadata */}
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                        <span>{project.categoryLabel}</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-[1.7rem]">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-amber-300/90">
                            {project.subtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(project.id)}
                          aria-label={`Inspect ${project.title} full highlights`}
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#26262B] bg-[#0F0F12] text-[#F4F4F5] transition-all duration-300 group-hover:border-amber-400/50 group-hover:bg-[#F4F4F5] group-hover:text-[#111114] cursor-pointer"
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                        {project.summary}
                      </p>

                      {/* Key Engineering Highlights from Resume */}
                      <ul
                        aria-label={`${project.title} key highlights`}
                        className="mt-4 space-y-2 border-t border-[#26262B] pt-4"
                      >
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-[13px]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Key Metrics Row */}
                      <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-[#26262B] py-4 sm:grid-cols-4">
                        {project.metrics.map((metric) => (
                          <div key={metric.label} className="flex flex-col-reverse">
                            <dt className="mt-1 font-mono text-[10px] tracking-[0.08em] text-[#A1A1AA] uppercase">
                              {metric.label}
                            </dt>
                            <AnimatedMetricValue
                              as="dd"
                              value={metric.value}
                              className="font-mono text-lg font-semibold tracking-tight text-[#F4F4F5] tabular-nums"
                            />
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Footer: Tech Stack & Links */}
                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div
                        className="flex flex-wrap items-center gap-1.5"
                        aria-label={`${project.title} tech stack`}
                      >
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#26262B] bg-[#0F0F12] px-2.5 py-1 font-mono text-[10px] tracking-wide text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        {isValidDestinationUrl(project.liveUrl) && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-4 py-2 text-xs font-semibold text-[#111114] transition-colors hover:bg-white whitespace-nowrap shrink-0"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {isValidDestinationUrl(project.githubUrl) && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#26262B] bg-[#0F0F12] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30 hover:bg-[#1C1C22] whitespace-nowrap shrink-0"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </RevealBlock>
          );
        })}
      </div>

      {/* Project Architecture Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/86 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="group max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#26262B] bg-[#16161A] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#26262B] px-6 py-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                    {selectedProject.categoryLabel} · {selectedProject.year}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-2xl font-bold tracking-tight text-[#F4F4F5]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-amber-300">{selectedProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#26262B] bg-[#0F0F12] text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-[#F4F4F5] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ProjectVisual type={selectedProject.visualType} />

              <div className="space-y-6 p-6">
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {selectedProject.summary}
                </p>

                <div>
                  <h4 className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#F4F4F5] uppercase">
                    Verified Architecture & Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#26262B] pt-5">
                  {isValidDestinationUrl(selectedProject.liveUrl) && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-5 py-2.5 text-xs font-semibold text-[#111114] transition-colors hover:bg-white"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {isValidDestinationUrl(selectedProject.githubUrl) && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#26262B] bg-[#0F0F12] px-5 py-2.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Source on GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
