import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface OverlayMenuDrawerProps {
  open: boolean;
  activeSection: string;
  onClose: () => void;
  onOpenResume: () => void;
}

export function OverlayMenuDrawer({
  open,
  activeSection,
  onClose,
  onOpenResume,
}: OverlayMenuDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const socialLinks = [
    { label: 'GitHub', href: PERSONAL_INFO.githubUrl },
    { label: 'LinkedIn', href: PERSONAL_INFO.linkedinUrl },
    { label: 'LeetCode', href: PERSONAL_INFO.leetcodeUrl },
    { label: 'HackerRank', href: PERSONAL_INFO.hackerrankUrl },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0F0F12]/[0.98] p-5 sm:p-8"
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4">
            <a
              href="#top"
              onClick={onClose}
              className="inline-flex items-center gap-2.5"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F4F5] font-mono text-xs font-bold text-[#111114]">
                {PERSONAL_INFO.initials}
              </span>
              <span className="text-base font-semibold tracking-tight text-[#F4F4F5]">
                {PERSONAL_INFO.firstName}
                <span className="text-amber-400">.</span>
              </span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#26262B] bg-[#16161A] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30 hover:bg-[#1E1E24] cursor-pointer"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Center Giant Editorial Navigation Links */}
          <div className="mx-auto my-8 grid w-full max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <nav aria-label="Full-screen menu navigation" className="lg:col-span-8">
              <ul className="divide-y divide-[#26262B]">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.04 + idx * 0.04,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <a
                        href={link.href}
                        onClick={onClose}
                        className="group flex items-baseline justify-between gap-4 py-4 sm:py-5"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-xs tracking-[0.18em] text-amber-400 tabular-nums">
                            {link.index}
                          </span>
                          <span
                            className={`text-3xl font-bold tracking-[-0.03em] transition-colors sm:text-5xl ${
                              isActive
                                ? 'text-amber-300'
                                : 'text-[#F4F4F5] group-hover:text-amber-300'
                            }`}
                          >
                            {link.label}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-6 w-6 text-[#A1A1AA] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#F4F4F5]"
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Column: Resume & Social Actions */}
            <div className="space-y-6 rounded-3xl border border-[#26262B] bg-[#16161A] p-6 lg:col-span-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                  DIRECT CONTACT
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="mt-2 block text-base font-semibold text-[#F4F4F5] transition-colors hover:text-amber-300"
                >
                  {PERSONAL_INFO.email}
                </a>
                <p className="mt-1 font-mono text-xs text-[#A1A1AA]">{PERSONAL_INFO.location}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  download={PERSONAL_INFO.resumeDownloadName}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F5] px-4 py-2 text-xs font-semibold text-[#111114] transition-colors hover:bg-white"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#26262B] bg-[#0F0F12] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30 cursor-pointer"
                >
                  <span>Preview CV</span>
                </button>
              </div>

              <div className="border-t border-[#26262B] pt-4">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                  PROFILES
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 rounded-full border border-[#26262B] bg-[#0F0F12] px-3 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
            <span>{PERSONAL_INFO.educationCompact}</span>
            <span>ESC TO CLOSE</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
