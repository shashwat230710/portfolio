import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { SKILL_GROUPS } from '../data';
import { filterSkillGroups, getSkillConnections } from '../utils/portfolio';
import { SpotlightCard } from './InteractiveSurfaces';
import { CINEMATIC_EASE, RevealBlock, SectionHeader } from './MotionPrimitives';

const DOMAIN_TABS = [
  { id: 'all', label: 'All Domains' },
  ...SKILL_GROUPS.map((group) => ({ id: group.id, label: group.domain })),
];

export function SkillsSection() {
  const [activeDomain, setActiveDomain] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const visibleGroups = filterSkillGroups(SKILL_GROUPS, activeDomain);
  const prefersReducedMotion = useReducedMotion();

  const connections = selectedSkill ? getSkillConnections(selectedSkill) : [];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <RevealBlock>
          <SectionHeader
            index="03"
            id="skills-heading"
            title="Technical Skills"
            subtitle="Filter by domain or click any technology to trace where it is applied across projects, experience, and certifications."
          />
        </RevealBlock>

        {/* Interactive domain filter bar with shared-layout sliding cobalt highlight */}
        <RevealBlock delay={0.05}>
          <div
            role="tablist"
            aria-label="Filter technical skills by domain"
            className="mb-6 inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#121216] p-1.5"
          >
            {DOMAIN_TABS.map((tab) => {
              const isSelected = activeDomain === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDomain(tab.id)}
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-tab"
                      aria-hidden="true"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg bg-blue-500 shadow-[0_0_16px_rgba(59,130,246,0.32)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Interactive Resume Connection Inspector when a skill is clicked */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              key={selectedSkill}
              initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
              role="region"
              aria-label={`Resume connections for ${selectedSkill}`}
              className="specular-rim mb-6 rounded-xl border border-blue-400/35 bg-[#121722] p-4 sm:px-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-blue-300">{selectedSkill}</span>
                  <span aria-hidden="true" className="text-zinc-500">
                    ·
                  </span>
                  <span className="text-zinc-300">Applied across resume</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label={`Clear ${selectedSkill} selection`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {connections.map((conn) => (
                  <a
                    key={`${conn.kind}-${conn.label}`}
                    href={conn.sectionHref}
                    className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0D0D11] px-3 py-1.5 text-xs text-zinc-200 transition-colors hover:border-blue-400/50 hover:text-white"
                  >
                    <span className="font-mono text-[11px] text-blue-400">{conn.kind}</span>
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                    <span>{conn.label}</span>
                    <ArrowUpRight
                      className="h-3 w-3 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Domain skill cards with smooth AnimatePresence layout reflow & clickable skill badges */}
        <motion.div
          layout={!prefersReducedMotion}
          data-testid="skills-grid"
          className={`grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -6 }}
                transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
                className="h-full"
              >
                <SpotlightCard className="specular-rim h-full rounded-2xl border border-white/10 bg-[#121216] p-6 transition-colors duration-200 hover:border-blue-400/35">
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-base font-semibold tracking-tight text-zinc-100 sm:text-lg">
                          {group.domain}
                        </h3>
                        <span className="font-mono text-xs text-zinc-400 tabular-nums">
                          {group.skills.length} items
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-zinc-400">{group.description}</p>
                    </div>

                    <ul
                      aria-label={`${group.domain} skills`}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {group.skills.map((skill) => {
                        const isPicked = selectedSkill === skill;
                        return (
                          <li key={skill}>
                            <motion.button
                              type="button"
                              aria-pressed={isPicked}
                              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                              onClick={() =>
                                setSelectedSkill((prev) => (prev === skill ? null : skill))
                              }
                              className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors duration-150 cursor-pointer ${
                                isPicked
                                  ? 'border border-blue-400/70 bg-blue-500/20 text-white shadow-[0_0_12px_rgba(59,130,246,0.28)]'
                                  : 'border border-white/10 bg-white/[0.04] text-zinc-200 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white'
                              }`}
                            >
                              {skill}
                            </motion.button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
