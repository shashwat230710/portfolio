import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ABOUT_TABS, ACHIEVEMENTS, EDUCATION, PERSONAL_INFO } from '../data';
import { isValidDestinationUrl } from '../utils/portfolio';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';

export const AboutSection = memo(function AboutSection() {
  const [activeTabId, setActiveTabId] = useState<string>(ABOUT_TABS[0].id);
  const activeTab = ABOUT_TABS.find((t) => t.id === activeTabId) ?? ABOUT_TABS[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1440px] px-3 py-16 sm:px-5 sm:py-24"
    >
      <RevealBlock>
        <div className="relative overflow-hidden rounded-3xl border border-[#26262B] bg-[#16161A] p-6 sm:p-10 lg:p-12">
          {/* Constant subtle top-edge light sweep & warm breathing corner aura */}
          <div
            aria-hidden="true"
            style={{ '--beam-duration': '9s', '--beam-delay': '1.2s' } as Record<string, string>}
            className="card-border-beam"
          />
          <div
            aria-hidden="true"
            className="animate-aura-breathe pointer-events-none absolute -top-28 -right-28 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.12)_0%,rgba(245,158,11,0.03)_48%,transparent_72%)]"
          />
          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* LEFT COLUMN — Monochrome Square Portrait with Gentle Color Reveal on Hover */}
            <div className="space-y-5 lg:col-span-5">
              <div
                data-cursor="expand"
                className="group relative aspect-square w-full overflow-hidden rounded-xl border border-[#26262B] bg-[#0F0F12]"
              >
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={`Portrait of ${PERSONAL_INFO.name}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top grayscale transition-[transform,filter] duration-400 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-45"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-zinc-200 uppercase">
                  <span>{PERSONAL_INFO.name}</span>
                  <span className="text-amber-300">{PERSONAL_INFO.location}</span>
                </div>
              </div>

              {/* Compact Grounded Education Strip */}
              <div className="rounded-2xl border border-[#26262B] bg-[#0F0F12] p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
                  <span>EDUCATION</span>
                  <span className="tabular-nums text-amber-400">CLASS OF {EDUCATION.graduationYear}</span>
                </div>
                <p className="mt-2 text-base font-bold tracking-tight text-[#F4F4F5]">
                  {EDUCATION.degree}
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                  {isValidDestinationUrl(EDUCATION.institutionUrl) ? (
                    <a
                      href={EDUCATION.institutionUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-amber-300"
                    >
                      <span>{EDUCATION.institution}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span>{EDUCATION.institution}</span>
                  )}
                  <span className="font-mono text-xs font-semibold text-[#F4F4F5] tabular-nums">
                    CGPA {EDUCATION.cgpa}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN — Editorial Bio & Interactive 01 / 02 / 03 Toggle Pills */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA] uppercase">
                  05 / THE PERSON BEHIND THE WORK
                </p>

                <h2
                  id="about-heading"
                  className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl"
                >
                  Always curious. Always building.
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {PERSONAL_INFO.bio}
                </p>

                {/* Interactive Numbered Toggle Pills (01, 02, 03) */}
                <div
                  role="tablist"
                  aria-label="About Shashwat highlights"
                  className="mt-8 flex flex-wrap items-center gap-2"
                >
                  {ABOUT_TABS.map((tab) => {
                    const selected = tab.id === activeTab.id;
                    return (
                      <motion.button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTabId(tab.id)}
                        whileTap={{ scale: 0.96 }}
                        className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selected
                            ? 'text-[#111114]'
                            : 'border border-[#26262B] bg-[#0F0F12] text-[#A1A1AA] hover:border-white/30 hover:text-[#F4F4F5]'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="about-tab-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-[#F4F4F5]"
                          />
                        )}
                        <span className="relative z-10 font-bold tabular-nums">{tab.number}</span>
                        <span className="relative z-10 font-medium">{tab.label}</span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Animated Highlight Content */}
                <div className="mt-6 min-h-[210px] rounded-2xl border border-[#26262B] bg-[#0F0F12] p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    >
                      <h3 className="text-lg font-semibold tracking-tight text-[#F4F4F5]">
                        {activeTab.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {activeTab.body}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {activeTab.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Verified Achievements & Certifications Quick Links */}
              <div className="mt-6 border-t border-[#26262B] pt-6">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                  VERIFIED CREDENTIALS &amp; PROFILES
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ACHIEVEMENTS.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-[#26262B] bg-[#0F0F12] px-4 py-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-amber-400/45"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] tracking-wider text-[#A1A1AA] uppercase">
                          {item.issuerOrPlatform}
                          {item.year ? ` · ${item.year}` : ''}
                        </p>
                        <p className="truncate text-xs font-semibold text-[#F4F4F5]">
                          {item.title}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
});
