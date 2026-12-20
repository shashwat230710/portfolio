import { memo, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { Magnetic } from './InteractiveSurfaces';
import { RevealBlock } from './MotionPrimitives';

interface ContactFooterProps {
  onOpenResume: () => void;
}

const FOOTER_SECTION_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Engineering Lab', href: '#lab' },
  { label: 'Skills', href: '#expertise' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Section I — Oversized Statement Footer ("LET'S TALK.").
 */
export const ContactFooter = memo(function ContactFooter({
  onOpenResume,
}: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      aria-labelledby="footer-cta-heading"
      className="mx-auto w-full max-w-[1440px] px-4 pt-20 pb-28 sm:px-6 lg:px-8 lg:pt-28 lg:pb-28"
    >
      <RevealBlock>
        {/* Massive Condensed Display Headline */}
        <h2
          id="footer-cta-heading"
          className="font-editorial bg-gradient-to-b from-white via-neutral-200 to-neutral-600 bg-clip-text text-center text-[clamp(4.2rem,17vw,15rem)] leading-[0.86] tracking-[0.02em] text-transparent uppercase select-none"
        >
          LET&apos;S TALK.
        </h2>

        {/* Subcopy + Status Pill (Left) & Primary CTAs (Right) */}
        <div className="mt-12 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-4">
            <p className="text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Have an ambitious AI/ML product, research engineering role, or full-stack system in mind? Always open to meaningful technical conversations.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141417] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.1em] text-[#F4F4F5]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-amber-400"
                />
                Open to AI/ML &amp; SWE roles
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#141417] px-3.5 py-1.5 font-mono text-[11px] text-[#8E8E93] transition-colors hover:border-white/25 hover:text-[#F4F4F5] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span className="text-amber-300">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.2}>
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Let's%20Connect%20%E2%80%94%20Shashwat%20Shukla`}
                className="cta-shimmer group inline-flex items-center gap-2.5 rounded-full bg-[#F4F4F5] px-6 py-3.5 text-sm font-semibold text-[#111114] transition-colors hover:bg-white whitespace-nowrap"
              >
                <span>Get in touch</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={onOpenResume}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#141417] px-6 py-3.5 text-sm font-semibold text-[#F4F4F5] transition-colors hover:border-white/40 hover:bg-[#1C1C21] cursor-pointer whitespace-nowrap"
            >
              <span>View résumé</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#8E8E93] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F4F5]"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </RevealBlock>

      {/* Hairline Divider & Navigation Row */}
      <div className="mt-16 border-t border-white/10 pt-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-base font-bold tracking-tight text-[#F4F4F5]">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#8E8E93] uppercase">
              {PERSONAL_INFO.headline} · {PERSONAL_INFO.locationDisplay}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[#A1A1AA]"
          >
            {FOOTER_SECTION_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-[#F4F4F5]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="transition-colors hover:text-[#F4F4F5] cursor-pointer"
            >
              Résumé
            </button>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-0.5 text-[#F4F4F5] transition-colors hover:text-amber-300"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-0.5 text-[#F4F4F5] transition-colors hover:text-amber-300"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>

        {/* Bottom Copyright + BACK TO TOP */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.16em] text-[#52525B] uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name.toUpperCase()} — ALL RIGHTS RESERVED.</p>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 self-start text-[#8E8E93] transition-colors hover:text-[#F4F4F5] sm:self-auto cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
});
