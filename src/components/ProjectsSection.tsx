import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data';
import { getProjectById } from '../utils/portfolio';
import { AnimatedMetricValue, SpotlightCard } from './InteractiveSurfaces';
import { CINEMATIC_EASE, RevealBlock, SectionHeader } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisuals';

export function ProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const selectedProject: ProjectItem | undefined = getProjectById(PROJECTS, selectedProjectId);
  const prefersReducedMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 80%', 'end 60%'],
  });
  const rawScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const railScaleY = useSpring(rawScaleY, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!selectedProjectId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectId]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <RevealBlock>
          <SectionHeader
            index="01"
            id="projects-heading"
            title="Featured Projects"
            subtitle="Production-focused ML platforms and geospatial routing systems engineered with automated testing, RESTful backends, and measurable validation."
          />
        </RevealBlock>

        {/* Scroll-drawn section progress rail on left framing Featured Projects */}
        <div ref={railRef} className="relative pl-5 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[6px] w-px bg-white/10 sm:left-[8px]"
          />
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: railScaleY }}
              className="absolute top-2 bottom-2 left-[6px] w-[2px] -ml-[0.5px] origin-top rounded-full bg-gradient-to-b from-blue-400 via-blue-500 to-sky-300 shadow-[0_0_12px_rgba(59,130,246,0.55)] sm:left-[8px]"
            />
          )}

          {/* Top milestone pulse dot */}
          <motion.span
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scale: 0.65, opacity: 0.4 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
            className="absolute top-1.5 left-0 z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-blue-400/80 bg-[#09090B] shadow-[0_0_12px_rgba(96,165,250,0.65)] sm:left-[1.5px]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          </motion.span>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <RevealBlock
                key={project.id}
                delay={index * 0.12}
                yOffset={28}
                initialScale={0.97}
                className="h-full"
              >
                <SpotlightCard className="specular-rim group h-full overflow-hidden rounded-2xl border border-white/10 bg-[#121216] transition-colors duration-200 hover:border-blue-400/40">
                  <article className="relative z-10 flex h-full flex-col">
                    <ProjectVisual type={project.visualType} interactive />

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      {/* Lead directly with primary title & 1-line subtitle */}
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-zinc-100 transition-colors duration-150 group-hover:text-white sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-blue-400">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                        {project.summary}
                      </p>

                      {/* Key Engineering Highlights surfaced directly on card */}
                      <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0D0D11]/85 p-4">
                        <p className="font-mono text-[11px] font-medium tracking-wide text-blue-400">
                          KEY HIGHLIGHTS
                        </p>
                        <ul
                          aria-label={`${project.title} highlights`}
                          className="mt-2.5 space-y-2"
                        >
                          {project.highlights.map((bullet, bulletIdx) => (
                            <motion.li
                              key={bullet}
                              initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true, amount: 'some' }}
                              transition={{
                                duration: 0.4,
                                delay: index * 0.08 + bulletIdx * 0.06,
                                ease: CINEMATIC_EASE,
                              }}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-200 sm:text-[13px]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Grounded metrics grid with smooth scroll-triggered count-up */}
                      <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/10 py-4">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-lg p-1.5 -m-1.5 transition-colors duration-150 hover:bg-white/[0.03]"
                          >
                            <dt className="text-xs text-zinc-400">{metric.label}</dt>
                            <AnimatedMetricValue
                              as="dd"
                              value={metric.value}
                              className="mt-0.5 font-mono text-base font-semibold text-zinc-100 tabular-nums"
                            />
                          </div>
                        ))}
                      </dl>

                      {/* Monospace tech stack pills */}
                      <div
                        className="mt-5 flex flex-wrap gap-2"
                        aria-label={`${project.title} tech stack`}
                      >
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400/45 hover:text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action row: verified links + Architecture Details modal trigger */}
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {project.liveUrl && (
                            <motion.a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={prefersReducedMotion ? undefined : { y: -1.5, scale: 1.02 }}
                              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                              className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-blue-400 whitespace-nowrap shrink-0"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </motion.a>
                          )}
                          {project.githubUrl && (
                            <motion.a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={prefersReducedMotion ? undefined : { y: -1.5, scale: 1.02 }}
                              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors duration-150 hover:border-blue-400/40 hover:bg-white/[0.07] hover:text-white whitespace-nowrap shrink-0"
                            >
                              <Github className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                              <span>GitHub</span>
                            </motion.a>
                          )}
                        </div>

                        <motion.button
                          type="button"
                          onClick={() => setSelectedProjectId(project.id)}
                          whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                          transition={{ type: 'spring', stiffness: 450, damping: 26 }}
                          aria-label={`Inspect ${project.title} architecture details`}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-zinc-400 transition-colors duration-150 hover:bg-white/[0.05] hover:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Details</span>
                        </motion.button>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>

      {/* Project Architecture Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedProjectId(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
              className="specular-rim relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121216] shadow-2xl"
            >
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
                <div>
                  <h3
                    id="project-modal-title"
                    className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-blue-400">{selectedProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto">
                <ProjectVisual type={selectedProject.visualType} interactive={false} />

                <div className="space-y-5 p-6">
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                    {selectedProject.summary}
                  </p>

                  <div>
                    <h4 className="font-mono text-xs font-medium text-zinc-400">
                      Key Implementation &amp; Evaluation Highlights
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProject.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <dl className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#0D0D11] p-4 sm:grid-cols-4">
                    {selectedProject.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-xs text-zinc-400">{metric.label}</dt>
                        <dd className="mt-1 font-mono text-base font-semibold text-zinc-100 tabular-nums">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-end gap-2.5 border-t border-white/10 bg-[#0F0F13] px-6 py-4">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Github className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-400 whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
