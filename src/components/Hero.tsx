import { useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { HERO_METRICS, PERSONAL_INFO, PROJECTS } from '../data';
import { copyTextToClipboard } from '../utils/portfolio';
import { AnimatedMetricValue, SpotlightCard } from './InteractiveSurfaces';
import { CINEMATIC_EASE } from './MotionPrimitives';

type DossierTab = 'focus' | 'builds' | 'links';

interface HeroProps {
  onOpenCommandPalette: () => void;
}

const DOSSIER_TABS: Array<{ id: DossierTab; label: string }> = [
  { id: 'focus', label: 'Core Focus' },
  { id: 'builds', label: 'Key Builds' },
  { id: 'links', label: 'Quick Links' },
];

export function Hero({ onOpenCommandPalette }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [dossierTab, setDossierTab] = useState<DossierTab>('focus');
  const [heroCopied, setHeroCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked parallax depth & gentle lift/fade (GPU transform + opacity only)
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const primaryOrbY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const secondaryOrbY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const heroContentY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.2]);
  const dossierY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const dossierOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--hero-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--hero-y', `${event.clientY - rect.top}px`);
  };

  const handleQuickCopyEmail = async () => {
    const ok = await copyTextToClipboard(PERSONAL_INFO.email);
    if (ok) {
      setHeroCopied(true);
      window.setTimeout(() => setHeroCopied(false), 2000);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-white/10 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle architectural parallax dot grid + counter-drifting ambient glow orbs */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: gridY }}
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_20%,#000_35%,transparent_100%)]"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: primaryOrbY }}
        className="pointer-events-none absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,rgba(59,130,246,0.03)_45%,transparent_70%)] will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: secondaryOrbY }}
        className="pointer-events-none absolute -right-20 top-10 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.09)_0%,rgba(59,130,246,0.02)_48%,transparent_72%)] will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(640px circle at var(--hero-x, 28%) var(--hero-y, 24%), rgba(59, 130, 246, 0.1), transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left column: Identity, Bio, Primary CTAs with scroll-linked lift & fade */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: heroContentY, opacity: heroContentOpacity }
            }
            className="lg:col-span-7 will-change-transform"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
              className="flex flex-col justify-between gap-7"
            >
              <div className="flex flex-col gap-6">
                {/* Identity row with compact, interactive framed portrait */}
                <div className="flex items-center gap-5">
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.05, rotate: -1.5 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className="specular-rim relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#121216] transition-colors duration-200 hover:border-blue-400/60 sm:h-24 sm:w-24"
                  >
                    {!imageError ? (
                      <img
                        src={PERSONAL_INFO.avatarUrl}
                        alt={`Portrait of ${PERSONAL_INFO.name}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#121216] font-display text-lg font-semibold text-zinc-300">
                        {PERSONAL_INFO.initials}
                      </div>
                    )}
                  </motion.div>

                  <div className="min-w-0">
                    <p className="font-mono text-xs font-medium text-blue-400 sm:text-[13px]">
                      {PERSONAL_INFO.headline}
                    </p>
                    <h1
                      id="hero-heading"
                      className="mt-1.5 text-3xl font-bold tracking-tight text-zinc-100 sm:text-5xl lg:leading-[1.08]"
                    >
                      {PERSONAL_INFO.name}
                    </h1>
                    <div className="mt-2 flex flex-col gap-1 text-xs text-zinc-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                        <span>{PERSONAL_INFO.location}</span>
                      </span>
                      <span aria-hidden="true" className="hidden text-zinc-600 sm:inline">
                        ·
                      </span>
                      <span className="font-mono">B.Tech. CSE · Class of 2027</span>
                    </div>
                  </div>
                </div>

                {/* Concise 2-sentence bio */}
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: CINEMATIC_EASE }}
                  className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-[17px] sm:leading-[1.7]"
                >
                  {PERSONAL_INFO.bio}
                </motion.p>
              </div>

              {/* Primary & secondary CTAs */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.14, ease: CINEMATIC_EASE }}
                className="flex flex-wrap items-center gap-2.5"
              >
                <motion.a
                  href="#projects"
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="group inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-400 whitespace-nowrap shrink-0"
                >
                  <span>View Projects</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.a>

                <motion.a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121216] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-blue-400/40 hover:bg-[#17171D] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Github
                    className="h-4 w-4 text-zinc-400 transition-colors duration-150 group-hover:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>GitHub</span>
                </motion.a>

                <motion.a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121216] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-blue-400/40 hover:bg-[#17171D] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Linkedin
                    className="h-4 w-4 text-zinc-400 transition-colors duration-150 group-hover:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>LinkedIn</span>
                </motion.a>

                <motion.a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121216] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-blue-400/40 hover:bg-[#17171D] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Mail
                    className="h-4 w-4 text-zinc-400 transition-colors duration-150 group-hover:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>Email</span>
                </motion.a>

                <motion.button
                  type="button"
                  onClick={onOpenCommandPalette}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  aria-label="Open quick command palette"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#121216]/80 px-3 py-2.5 font-mono text-xs text-zinc-400 transition-colors duration-150 hover:border-blue-400/40 hover:text-zinc-100 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Command className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>⌘K</span>
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right column: Interactive Engineer Dossier Card with parallax depth */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: dossierY, opacity: dossierOpacity }
            }
            className="lg:col-span-5 will-change-transform"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.48, delay: 0.1, ease: CINEMATIC_EASE }}
            >
              <SpotlightCard className="specular-rim flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121216] p-5 transition-colors duration-200 hover:border-blue-400/35 sm:p-6">
                <div className="relative z-10 flex flex-col">
                {/* Interactive Segmented Tab Bar */}
                <div
                  role="tablist"
                  aria-label="Engineer profile overview tabs"
                  className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#0B0B0F] p-1"
                >
                  {DOSSIER_TABS.map((tab) => {
                    const active = dossierTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setDossierTab(tab.id)}
                        className={`relative flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-dossier-tab"
                            aria-hidden="true"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 32 }
                            }
                            className="absolute inset-0 rounded-lg border border-blue-400/40 bg-blue-500/20"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Tab Content */}
                <div className="mt-5 min-h-[178px]">
                  <AnimatePresence mode="wait" initial={false}>
                    {dossierTab === 'focus' && (
                      <motion.div
                        key="focus"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-3.5 text-sm"
                      >
                        <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <span className="shrink-0 font-mono text-xs text-zinc-400">GenAI &amp; LLMs</span>
                          <span className="text-xs text-zinc-200 sm:text-right">
                            RAG · LangChain · Hugging Face · Vector Search
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <span className="shrink-0 font-mono text-xs text-zinc-400">Applied ML</span>
                          <span className="text-xs text-zinc-200 sm:text-right">
                            TensorFlow / PyTorch · Scikit-learn · DML · NLP
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 border-b border-white/10 pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <span className="shrink-0 font-mono text-xs text-zinc-400">Systems</span>
                          <span className="text-xs text-zinc-200 sm:text-right">
                            FastAPI · Flask · Docker · React.js · Node.js
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                          <span className="shrink-0 font-mono text-xs text-zinc-400">Seeking</span>
                          <span className="text-xs font-medium text-blue-400 sm:text-right">
                            AI/ML, GenAI/LLM &amp; ML Engineer Roles
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {dossierTab === 'builds' && (
                      <motion.div
                        key="builds"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-2.5"
                      >
                        {PROJECTS.map((project) => (
                          <a
                            key={project.id}
                            href="#projects"
                            className="group/item flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0D0D11] px-3.5 py-2.5 transition-colors hover:border-blue-400/40"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-zinc-100 group-hover/item:text-white">
                                {project.title}
                              </p>
                              <p className="truncate text-xs text-zinc-400">{project.subtitle}</p>
                            </div>
                            <span className="shrink-0 font-mono text-xs text-blue-400 tabular-nums">
                              {project.metrics[0].value}
                            </span>
                          </a>
                        ))}
                        <a
                          href="#experience"
                          className="group/item flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0D0D11] px-3.5 py-2.5 transition-colors hover:border-blue-400/40"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-zinc-100">
                              EconoCausal &amp; TerraSpectra
                            </p>
                            <p className="truncate text-xs text-zinc-400">
                              Infotact Solution · Double ML &amp; Multi-Spectral Forecasting
                            </p>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover/item:text-blue-400" aria-hidden="true" />
                        </a>
                      </motion.div>
                    )}

                    {dossierTab === 'links' && (
                      <motion.div
                        key="links"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-2.5"
                      >
                        <button
                          type="button"
                          onClick={handleQuickCopyEmail}
                          className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0D0D11] px-3.5 py-2.5 text-left text-xs transition-colors hover:border-blue-400/40 cursor-pointer"
                        >
                          <span className="truncate font-mono text-zinc-200">{PERSONAL_INFO.email}</span>
                          <span className="inline-flex shrink-0 items-center gap-1 text-blue-400">
                            {heroCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </span>
                        </button>

                        <div className="grid grid-cols-2 gap-2">
                          <a
                            href={PERSONAL_INFO.leetcodeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0D0D11] px-3 py-2.5 text-xs text-zinc-200 transition-colors hover:border-blue-400/40 hover:text-white"
                          >
                            <span>LeetCode</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                          </a>
                          <a
                            href={PERSONAL_INFO.hackerrankUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0D0D11] px-3 py-2.5 text-xs text-zinc-200 transition-colors hover:border-blue-400/40 hover:text-white"
                          >
                            <span>HackerRank</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                          </a>
                        </div>

                        <p className="pt-1 font-mono text-[11px] text-zinc-400">
                          {PERSONAL_INFO.phone} · {PERSONAL_INFO.location}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Compact grounded footer bar */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                  <span className="font-mono text-[11px] text-zinc-500">
                    University of Mumbai · 2027
                  </span>
                  <button
                    type="button"
                    onClick={onOpenCommandPalette}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition-colors hover:text-blue-400 cursor-pointer"
                  >
                    <span>Quick Jump</span>
                    <kbd className="rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-zinc-300">
                      ⌘K
                    </kbd>
                  </button>
                </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-width verified resume proof strip with count-up numbers & machined specular rims */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.15, ease: CINEMATIC_EASE }}
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HERO_METRICS.map((metric) => (
            <SpotlightCard
              key={metric.label}
              className="specular-rim rounded-xl border border-white/10 bg-[#121216] p-5 transition-colors duration-200 hover:border-blue-400/40"
            >
              <div className="relative z-10">
                <AnimatedMetricValue
                  value={metric.value}
                  className="font-mono text-2xl font-semibold tracking-tight text-zinc-100 tabular-nums"
                />
                <p className="mt-1 text-sm font-medium text-zinc-200">{metric.label}</p>
                <p className="mt-0.5 text-xs text-zinc-400">{metric.detail}</p>
              </div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
