import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { SKILL_GROUPS } from '../data';
import { getSkillConnections } from '../utils/portfolio';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import { SpotlightCard } from './InteractiveSurfaces';

export const SkillsSection = memo(function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>('PyTorch');
  const skillConnections = selectedSkill ? getSkillConnections(selectedSkill) : [];

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="mx-auto w-full max-w-[1440px] px-3 py-16 sm:px-5 sm:py-24"
    >
      <RevealBlock>
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#26262B] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA] uppercase">
              02 / EXPERTISE
            </p>
            <h2
              id="expertise-heading"
              className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl"
            >
              Capabilities across the AI &amp; full-stack lifecycle.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
            Select any technology below to inspect where it is applied across projects, internships, and certifications.
          </p>
        </div>
      </RevealBlock>

      {/* Interactive Editorial Capability Bento Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => (
          <RevealBlock key={group.id} delay={idx * 0.035} yOffset={14}>
            <SpotlightCard
              beamDelay={idx * 1.6}
              beamDuration={7.6}
              className="flex h-full flex-col justify-between rounded-3xl border border-[#26262B] bg-[#16161A] p-6 transition-colors duration-300 hover:border-white/25 sm:p-7"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-amber-400 uppercase tabular-nums">
                    {group.index}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.12em] text-[#A1A1AA] uppercase tabular-nums">
                    {group.skills.length} tools
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-[#F4F4F5] sm:text-2xl">
                  {group.domain}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {group.description}
                </p>

                <ul
                  className="mt-6 flex flex-wrap gap-2"
                  aria-label={`${group.domain} skills`}
                >
                  {group.skills.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <li key={skill}>
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(isSelected ? null : skill)}
                          aria-pressed={isSelected}
                          className={`inline-flex items-center rounded-full border px-3.5 py-1.5 font-mono text-xs transition-[transform,colors] duration-150 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap cursor-pointer ${
                            isSelected
                              ? 'border-amber-400/60 bg-[#F4F4F5] font-semibold text-[#111114]'
                              : 'border-[#26262B] bg-[#0F0F12] text-zinc-200 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {skill}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </SpotlightCard>
          </RevealBlock>
        ))}
      </div>

      {/* Inline Grounded Skill Trace Drawer */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            key={selectedSkill}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="mt-5 rounded-3xl border border-amber-500/35 bg-[#16161A] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs tracking-[0.12em] text-[#F4F4F5] uppercase">
                Resume trace · <span className="text-amber-400">{selectedSkill}</span>
              </p>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Clear selected skill"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#26262B] bg-[#0F0F12] text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {skillConnections.map((conn) => (
                <a
                  key={`${conn.kind}-${conn.label}`}
                  href={conn.sectionHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#26262B] bg-[#0F0F12] px-4 py-2 text-xs text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-white"
                >
                  <span className="font-mono text-[10px] tracking-wider text-amber-400 uppercase">
                    {conn.kind}
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span>{conn.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
