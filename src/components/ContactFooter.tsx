import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { copyTextToClipboard } from '../utils/portfolio';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import { Magnetic, SpotlightCard } from './InteractiveSurfaces';

export const ContactFooter = memo(function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PERSONAL_INFO.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const socialLinks = [
    { label: 'GitHub', href: PERSONAL_INFO.githubUrl },
    { label: 'LinkedIn', href: PERSONAL_INFO.linkedinUrl },
    { label: 'LeetCode', href: PERSONAL_INFO.leetcodeUrl },
    { label: 'HackerRank', href: PERSONAL_INFO.hackerrankUrl },
  ];

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-[1440px] px-3 pt-10 pb-28 sm:px-5 sm:pt-16 sm:pb-32"
    >
      <RevealBlock>
        <SpotlightCard
          enableTilt={false}
          beamDelay={0.6}
          beamDuration={8.4}
          className="overflow-hidden rounded-3xl border border-[#26262B] bg-[#16161A] p-7 sm:p-12 lg:p-16"
        >
          {/* Constantly breathing warm ambient horizon glow behind CTA */}
          <div
            aria-hidden="true"
            className="animate-aura-breathe pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.16)_0%,rgba(245,158,11,0.045)_46%,transparent_72%)]"
          />
          <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA] uppercase">
                06 / GET IN TOUCH
              </p>
              <h2
                id="contact-heading"
                className="mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#F4F4F5] sm:text-6xl"
              >
                Let&apos;s build something intelligent.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Seeking AI/ML Engineer, GenAI/LLM Engineer, and Machine Learning Engineer internship and entry-level roles. Reach out directly by email or connect across verified developer profiles.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Magnetic strength={0.2}>
                  <motion.a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                    className="cta-shimmer group inline-flex items-center gap-3 rounded-full bg-[#F4F4F5] py-2 pr-2 pl-5 text-sm font-semibold text-[#111114] transition-colors hover:bg-white whitespace-nowrap shrink-0"
                  >
                    <span>Send an email</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111114] text-[#F4F4F5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </motion.a>
                </Magnetic>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileTap={{ scale: 0.97 }}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-2 rounded-full border border-[#26262B] bg-[#0F0F12] px-5 py-3 font-mono text-xs text-[#F4F4F5] transition-colors hover:border-amber-400/50 hover:text-amber-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                      <span>{PERSONAL_INFO.email}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Right Column: Phone + Verified Social Links */}
            <div className="flex flex-col gap-5 lg:items-end lg:text-right">
              <div className="space-y-1 font-mono text-xs text-[#A1A1AA]">
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="block text-zinc-200 transition-colors hover:text-amber-300"
                >
                  {PERSONAL_INFO.phone}
                </a>
                <p>{PERSONAL_INFO.location}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#26262B] bg-[#0F0F12] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Minimal Footer Metadata */}
          <div className="relative z-10 mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#26262B] pt-6 font-mono text-[11px] text-[#A1A1AA] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}</p>
            <a
              href="#top"
              className="editorial-underline text-zinc-300 transition-colors hover:text-[#F4F4F5]"
            >
              Back to top ↑
            </a>
          </div>
        </SpotlightCard>
      </RevealBlock>

      {/* Copy-to-Clipboard Toast Notification */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed right-6 bottom-24 z-50">
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
              className="flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-[#16161A] px-4 py-2.5 font-mono text-xs text-[#F4F4F5] shadow-xl"
            >
              <Check className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>Copied {PERSONAL_INFO.email}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
});
