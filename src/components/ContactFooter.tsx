import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { copyTextToClipboard } from '../utils/portfolio';
import { SpotlightCard } from './InteractiveSurfaces';
import { RevealBlock, SectionHeader } from './MotionPrimitives';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PERSONAL_INFO.email);
    if (ok) {
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    }
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <RevealBlock>
            <SectionHeader
              index="05"
              id="contact-heading"
              title="Contact"
              subtitle="Open to AI/ML Engineer, GenAI/LLM Engineer, and Machine Learning Engineer internships and entry-level opportunities."
            />
          </RevealBlock>

          <RevealBlock delay={0.06} yOffset={24} initialScale={0.98}>
            <SpotlightCard className="specular-rim rounded-2xl border border-white/10 bg-[#121216] p-6 transition-colors duration-200 hover:border-blue-400/35 sm:p-8 lg:p-10">
              <div className="relative z-10">
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-zinc-400">Direct Email</p>
                    <p className="mt-2 break-all font-display text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                      {PERSONAL_INFO.email}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-zinc-400">
                      <a
                        href={PERSONAL_INFO.phoneHref}
                        className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-zinc-200 tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                        <span>{PERSONAL_INFO.phone}</span>
                      </a>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span className="text-xs">{PERSONAL_INFO.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      onClick={handleCopyEmail}
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                      aria-label={copied ? 'Email address copied' : 'Copy email address'}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        copied
                          ? 'border border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
                          : 'bg-blue-500 text-white hover:bg-blue-400'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="copied"
                            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.75 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
                            transition={{ duration: 0.15 }}
                            className="inline-flex items-center gap-2"
                          >
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Copied Email</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.75 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.75 }}
                            transition={{ duration: 0.15 }}
                            className="inline-flex items-center gap-2"
                          >
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copy Email</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>

                    <motion.a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-blue-400/40 hover:bg-white/[0.07] hover:text-white whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                      <span>Send Message</span>
                    </motion.a>
                  </div>
                </div>

                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>

                {/* Social & coding profile links */}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-white"
                  >
                    <Github className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-blue-400" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-white"
                  >
                    <Linkedin className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-blue-400" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_INFO.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>LeetCode</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_INFO.hackerrankUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>HackerRank</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </RevealBlock>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-400 sm:flex-row lg:px-8">
          <p className="font-mono">© 2026 {PERSONAL_INFO.name}</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </footer>
    </>
  );
}
