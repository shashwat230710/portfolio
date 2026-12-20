import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_TABS, PERSONAL_INFO, PROJECTS } from '../data';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';

/**
 * Section H — About Section ("05 / THE PERSON BEHIND THE WORK").
 * Rounded dark container (#141417) with a crisp 2-column editorial layout:
 * Left tall monochrome portrait with NAVI MUMBAI, INDIA caption;
 * Right headline, concise bio, degree line, and expandable deep-dive story tabs.
 */
export const AboutSection = memo(function AboutSection() {
  const [expanded, setExpanded] = useState<boolean>(false);
  const [activeTabId, setActiveTabId] = useState<string>(ABOUT_TABS[0].id);

  const activeTab = ABOUT_TABS.find((t) => t.id === activeTabId) ?? ABOUT_TABS[0];
  const beaconProject = PROJECTS.find((p) => p.id === 'beacon-ai');

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1440px] px-3 py-8 sm:px-5 lg:py-12"
    >
      <div className="rounded-3xl border border-[#26262B] bg-[#141417] p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Column: Tall Sharp Monochrome Portrait + Location Caption */}
          <div className="lg:col-span-5">
            <RevealBlock>
              <figure className="group">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0F]">
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={`Monochrome portrait of ${PERSONAL_INFO.name}`}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/5] w-full object-cover object-top grayscale contrast-[1.08] transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.025] group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="mt-3.5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#8E8E93] uppercase">
                  <span>{PERSONAL_INFO.location}</span>
                  <span className="text-[#52525B]">PORTRAIT · 2026</span>
                </figcaption>
              </figure>
            </RevealBlock>
          </div>

          {/* Right Column: Editorial Bio + Degree + Read More Disclosure */}
          <div className="lg:col-span-7">
            <RevealBlock delay={0.06}>
              <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#8E8E93] uppercase">
                05 / THE PERSON BEHIND THE WORK
              </p>

              <h2
                id="about-heading"
                className="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F4F4F5] sm:text-5xl"
              >
                Always curious.
                <br />
                Always building.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
                {PERSONAL_INFO.bio}
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8E8E93] uppercase">
                  {PERSONAL_INFO.degreeLine}
                </p>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((prev) => !prev)}
                  className="editorial-underline inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-[#F4F4F5] uppercase transition-colors hover:text-amber-300 cursor-pointer"
                >
                  <span>{expanded ? 'Show less' : 'Read more about me'}</span>
                  <ArrowUpRight className="h-4 w-4 text-amber-400" aria-hidden="true" />
                </button>
              </div>
            </RevealBlock>

            {/* Expandable Story, Benchmarks & Credentials Drawer */}
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D0D0F] p-5 sm:p-6">
                    <div
                      className="flex flex-wrap gap-2 border-b border-white/10 pb-4"
                      role="tablist"
                      aria-label="About details"
                    >
                      {ABOUT_TABS.map((tab) => {
                        const isSelected = tab.id === activeTab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveTabId(tab.id)}
                            className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#F4F4F5] font-semibold text-[#111114]'
                                : 'border border-white/10 bg-[#141417] text-[#8E8E93] hover:border-white/25 hover:text-[#F4F4F5]'
                            }`}
                          >
                            {tab.number} / {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-5">
                      <h3 className="text-lg font-bold tracking-tight text-[#F4F4F5]">
                        {activeTab.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {activeTab.body}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm text-[#D4D4D8]">
                        {activeTab.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      {activeTab.id === 'craft' && beaconProject && (
                        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                          {beaconProject.liveUrl && (
                            <a
                              href={beaconProject.liveUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300 hover:text-amber-200"
                            >
                              <span>Beacon-AI Live</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {beaconProject.githubUrl && (
                            <a
                              href={beaconProject.githubUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA] hover:text-[#F4F4F5]"
                            >
                              <span>Beacon-AI GitHub</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
});
