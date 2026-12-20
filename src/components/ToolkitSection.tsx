import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS, TOOLKIT_ITEMS } from '../data';
import { getSkillConnections } from '../utils/portfolio';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';

/**
 * Section E — The Toolkit ("04 / THE TOOLKIT" — "Across the stack.").
 * Clean 3x2 frameless typographic grid separated ONLY by subtle bottom hairline
 * dividers (border-b border-white/10) with zero heavy card borders.
 */
export const ToolkitSection = memo(function ToolkitSection() {
  const [explorerOpen, setExplorerOpen] = useState<boolean>(false);
  const [selectedSkill, setSelectedSkill] = useState<string>('PyTorch');

  const connections = getSkillConnections(selectedSkill);

  return (
    <section
      id="expertise"
      aria-labelledby="toolkit-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <RevealBlock>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#8E8E93] uppercase">
              04 / THE TOOLKIT
            </p>
            <h2
              id="toolkit-heading"
              className="mt-4 text-4xl font-bold tracking-[-0.035em] text-[#F4F4F5] sm:text-5xl"
            >
              Across the stack.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#8E8E93]">
            Production languages, deep learning frameworks, retrieval vector stores, and cloud observability tools used across shipped builds.
          </p>
        </div>
      </RevealBlock>

      {/* Clean 3x2 Frameless Grid with Subtle Bottom Hairline Dividers */}
      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
        {TOOLKIT_ITEMS.map((item, idx) => (
          <RevealBlock key={item.id} delay={idx * 0.04}>
            <div className="group border-b border-white/10 py-8 transition-colors duration-200 hover:border-white/30">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#F4F4F5] transition-colors group-hover:text-amber-300">
                  {item.category}
                </h3>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#52525B] tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#8E8E93] transition-colors group-hover:text-[#D4D4D8]">
                {item.description}
              </p>
            </div>
          </RevealBlock>
        ))}
      </div>

      {/* Interactive Explore My Skills Toggle */}
      <RevealBlock delay={0.12}>
        <div className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            aria-expanded={explorerOpen}
            onClick={() => setExplorerOpen((prev) => !prev)}
            className="editorial-underline inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-[#F4F4F5] uppercase transition-colors hover:text-amber-300 cursor-pointer"
          >
            <span>{explorerOpen ? 'Hide skill map' : 'Explore my skills'}</span>
            <ArrowUpRight className="h-4 w-4 text-amber-400" aria-hidden="true" />
          </button>
        </div>
      </RevealBlock>

      {/* Expandable Grounded Skill-to-Project Trace Panel */}
      <AnimatePresence initial={false}>
        {explorerOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="overflow-hidden"
          >
            <div className="mt-8 rounded-3xl border border-white/10 bg-[#141417] p-6 sm:p-8">
              <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E8E93] uppercase">
                  INTERACTIVE STACK TRACE · SELECT A SKILL
                </p>
                <p className="font-mono text-[11px] text-amber-300">
                  Active: {selectedSkill}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-8">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.id}>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E8E93] uppercase">
                        {group.index} / {group.domain}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {group.skills.map((skill) => {
                          const active = selectedSkill === skill;
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => setSelectedSkill(skill)}
                              className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#F4F4F5] font-semibold text-[#111114]'
                                  : 'border border-white/10 bg-[#0D0D0F] text-[#A1A1AA] hover:border-white/30 hover:text-[#F4F4F5]'
                              }`}
                            >
                              {skill}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0D0D0F] p-5 lg:col-span-4">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-amber-400 uppercase">
                    APPLIED IN
                  </p>
                  <p className="mt-2 text-lg font-bold text-[#F4F4F5]">{selectedSkill}</p>
                  <ul className="mt-4 space-y-2.5">
                    {connections.map((conn) => (
                      <li key={`${conn.label}-${conn.sectionHref}`}>
                        <a
                          href={conn.sectionHref}
                          className="group flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#141417] px-3.5 py-2.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-amber-400/40 hover:text-[#F4F4F5]"
                        >
                          <span>{conn.label}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-[#8E8E93] group-hover:text-amber-300"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
