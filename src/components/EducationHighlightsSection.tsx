import { ArrowUpRight, Award, Github, GraduationCap, Terminal } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, HACKATHONS } from '../data';
import { SpotlightCard } from './InteractiveSurfaces';
import { RevealBlock, SectionHeader } from './MotionPrimitives';

export function EducationHighlightsSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <RevealBlock>
          <SectionHeader
            index="04"
            id="education-heading"
            title="Education & Highlights"
            subtitle="Academic foundation in Computer Science, hackathon builds, competitive programming milestones, and verified certifications."
          />
        </RevealBlock>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: Education + Hackathon */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <RevealBlock yOffset={24} initialScale={0.97}>
              <SpotlightCard className="specular-rim rounded-2xl border border-white/10 bg-[#121216] p-6 transition-colors duration-200 hover:border-blue-400/35">
                <article className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-blue-400">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span>Education</span>
                    </span>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {EDUCATION.graduationYear}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">
                    {EDUCATION.degree}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
                    {EDUCATION.institutionUrl ? (
                      <a
                        href={EDUCATION.institutionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 font-medium text-zinc-200 transition-colors hover:text-blue-400"
                      >
                        <span>{EDUCATION.institution}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-blue-400"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span className="font-medium text-zinc-200">{EDUCATION.institution}</span>
                    )}
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                    <span className="text-zinc-400">{EDUCATION.location}</span>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-zinc-400">Cumulative GPA</span>
                    <span className="font-mono text-sm font-semibold text-zinc-100 tabular-nums">
                      {EDUCATION.cgpa}
                    </span>
                  </div>
                </article>
              </SpotlightCard>
            </RevealBlock>

            {HACKATHONS.map((hackathon, idx) => (
              <RevealBlock key={hackathon.id} delay={0.08 * (idx + 1)} yOffset={24} initialScale={0.97}>
                <SpotlightCard className="specular-rim rounded-2xl border border-white/10 bg-[#121216] p-6 transition-colors duration-200 hover:border-blue-400/35">
                  <article className="relative z-10">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-blue-400">
                        <Terminal className="h-4 w-4" aria-hidden="true" />
                        <span>Hackathon</span>
                      </span>
                      <span className="font-mono text-xs text-zinc-400 tabular-nums">
                        {hackathon.year}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-100">
                      {hackathon.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {hackathon.description}
                    </p>

                    {hackathon.githubUrl && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <a
                          href={hackathon.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-2 text-xs font-medium text-zinc-200 transition-colors hover:text-blue-400"
                        >
                          <Github className="h-3.5 w-3.5 text-zinc-400 group-hover/link:text-blue-400" aria-hidden="true" />
                          <span>{hackathon.projectLabel}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-blue-400"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    )}
                  </article>
                </SpotlightCard>
              </RevealBlock>
            ))}
          </div>

          {/* Right column: Achievements & Certifications */}
          <div className="lg:col-span-7">
            <RevealBlock delay={0.1} yOffset={24} initialScale={0.97} className="h-full">
              <SpotlightCard className="specular-rim h-full rounded-2xl border border-white/10 bg-[#121216] p-6 transition-colors duration-200 hover:border-blue-400/35 sm:p-7">
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-blue-400">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>Achievements &amp; Certifications</span>
                    </span>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {ACHIEVEMENTS.length} verified
                    </span>
                  </div>

                  <ul className="divide-y divide-white/10">
                    {ACHIEVEMENTS.map((item) => (
                      <li
                        key={item.id}
                        className="group/row rounded-lg py-5 transition-transform duration-150 first:pt-5 last:pb-0 hover:translate-x-1"
                      >
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                              <span className="font-mono text-zinc-300 transition-colors group-hover/row:text-blue-400">
                                {item.issuerOrPlatform}
                              </span>
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                              <span>{item.category}</span>
                              {item.year && (
                                <>
                                  <span aria-hidden="true" className="text-zinc-600">
                                    ·
                                  </span>
                                  <span className="font-mono tabular-nums">{item.year}</span>
                                </>
                              )}
                            </div>

                            <h3 className="mt-1.5 text-base font-semibold tracking-tight text-zinc-100">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                              {item.detail}
                            </p>
                          </div>

                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${item.linkLabel ?? 'Verify'} — ${item.title}`}
                              className="group/btn inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors duration-150 hover:border-blue-400/45 hover:bg-white/[0.07] hover:text-white whitespace-nowrap shrink-0 self-start"
                            >
                              <span>{item.linkLabel ?? 'View'}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-blue-400"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
