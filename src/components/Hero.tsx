import { memo, useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu } from 'lucide-react';
import { HERO_NAV_LINKS, PERSONAL_INFO } from '../data';
import { Magnetic } from './InteractiveSurfaces';

interface HeroProps {
  onOpenMenu: () => void;
  onOpenResume: () => void;
}

export const Hero = memo(function Hero({ onOpenMenu, onOpenResume }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const glowLayerRef = useRef<HTMLDivElement | null>(null);
  const portraitLayerRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const normRef = useRef<{ x: number; y: number; scrollRatio: number }>({
    x: 0,
    y: 0,
    scrollRatio: 0,
  });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;

    const flushTransforms = () => {
      rafRef.current = 0;
      const { x, y, scrollRatio } = normRef.current;
      const textScrollOffset = scrollRatio * 44;
      const portraitScrollOffset = -scrollRatio * 24;

      if (textLayerRef.current) {
        textLayerRef.current.style.transform = `translate3d(${(-x * 18).toFixed(1)}px, ${(-y * 10 + textScrollOffset).toFixed(1)}px, 0)`;
      }
      if (glowLayerRef.current) {
        glowLayerRef.current.style.transform = `translate3d(calc(-50% + ${(x * 20).toFixed(1)}px), calc(-44% + ${(y * 12 + portraitScrollOffset * 0.5).toFixed(1)}px), 0)`;
      }
      if (portraitLayerRef.current) {
        portraitLayerRef.current.style.transform = `translate3d(${(x * 13).toFixed(1)}px, ${(y * 8 + portraitScrollOffset).toFixed(1)}px, 0)`;
      }
    };

    const handleScroll = () => {
      const y = window.scrollY;
      if (y > 980 && normRef.current.scrollRatio === 1) return;
      const nextRatio = Math.min(1, Math.max(0, y / 880));
      if (Math.abs(nextRatio - normRef.current.scrollRatio) < 0.002) return;
      normRef.current.scrollRatio = nextRatio;
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(flushTransforms);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [prefersReducedMotion]);

  const schedulePointerUpdate = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const { x, y, scrollRatio } = normRef.current;
      const textScrollOffset = scrollRatio * 44;
      const portraitScrollOffset = -scrollRatio * 24;

      if (textLayerRef.current) {
        textLayerRef.current.style.transform = `translate3d(${(-x * 18).toFixed(1)}px, ${(-y * 10 + textScrollOffset).toFixed(1)}px, 0)`;
      }
      if (glowLayerRef.current) {
        glowLayerRef.current.style.transform = `translate3d(calc(-50% + ${(x * 20).toFixed(1)}px), calc(-44% + ${(y * 12 + portraitScrollOffset * 0.5).toFixed(1)}px), 0)`;
      }
      if (portraitLayerRef.current) {
        portraitLayerRef.current.style.transform = `translate3d(${(x * 13).toFixed(1)}px, ${(y * 8 + portraitScrollOffset).toFixed(1)}px, 0)`;
      }
    });
  };

  const handlePanelMouseEnter = () => {
    if (prefersReducedMotion || !leftPanelRef.current) return;
    rectRef.current = leftPanelRef.current.getBoundingClientRect();
  };

  const handlePanelMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !leftPanelRef.current) return;
    const rect = rectRef.current ?? leftPanelRef.current.getBoundingClientRect();
    rectRef.current = rect;
    normRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    normRef.current.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    schedulePointerUpdate();
  };

  const handlePanelMouseLeave = () => {
    rectRef.current = null;
    normRef.current.x = 0;
    normRef.current.y = 0;
    schedulePointerUpdate();
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="mx-auto w-full max-w-[1440px] px-3 pt-3 pb-4 sm:px-5 sm:pt-5 lg:min-h-[100svh] lg:flex lg:flex-col"
    >
      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
        {/* LEFT PANEL — 8 Columns, Dark #121215 Bento Canvas */}
        <div
          ref={leftPanelRef}
          onMouseEnter={handlePanelMouseEnter}
          onMouseMove={handlePanelMouseMove}
          onMouseLeave={handlePanelMouseLeave}
          className="relative flex min-h-[600px] flex-col justify-between overflow-hidden rounded-3xl border border-[#26262B] bg-[#121215] p-5 sm:min-h-[660px] sm:p-7 lg:col-span-8 lg:min-h-0 lg:p-8"
        >
          {/* Living hairline amber border sweep across top edge */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              style={{ '--beam-duration': '8.5s', '--beam-delay': '0.4s' } as CSSProperties}
              className="card-border-beam"
            />
          )}

          {/* Subtle fine matte architectural vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.035),transparent_65%)]"
          />

          {/* Top Bar inside Left Panel: Avatar + Wordmark on left, Menu pill on right */}
          <div className="relative z-30 flex items-center justify-between gap-4">
            <a
              href="#top"
              className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
            >
              <img
                src={PERSONAL_INFO.avatarUrl}
                alt={`Avatar of ${PERSONAL_INFO.name}`}
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full border border-white/15 object-cover object-top transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-base font-semibold tracking-tight text-[#F4F4F5]">
                {PERSONAL_INFO.firstName}
                <span className="text-amber-400">.</span>
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#26262B] bg-[#16161A] px-4 py-2 text-xs font-medium tracking-wide text-[#F4F4F5] transition-colors duration-150 hover:border-white/30 hover:bg-[#1E1E24] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Menu</span>
              <Menu className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
            </button>
          </div>

          {/* Centerpiece Stage: Giant SHASHWAT Display Text + Breathing Amber Rim Glow + Floating Foreground Portrait */}
          <div className="relative my-4 flex flex-1 flex-col items-center justify-center py-4 sm:my-2">
            {/* Top-right monospace tagline */}
            <p className="relative z-30 mb-3 self-end text-right font-mono text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase sm:absolute sm:top-2 sm:right-0 sm:mb-0 sm:max-w-[230px] sm:text-[11px]">
              {PERSONAL_INFO.tagline}
            </p>

            {/* Giant Edge-to-Edge Uppercase Display Name behind portrait (z-10) */}
            <div
              ref={textLayerRef}
              aria-hidden="true"
              className="pointer-events-none relative z-10 w-full select-none text-center transition-transform duration-200 ease-out will-change-transform"
            >
              <div className="font-editorial bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-[clamp(4.8rem,15vw,12.5rem)] leading-[0.86] tracking-[0.02em] text-transparent uppercase">
                {PERSONAL_INFO.firstName}
              </div>
            </div>

            {/* Constantly Breathing Warm Amber / Gold Rim Glow behind the Portrait (z-15) */}
            <div
              ref={glowLayerRef}
              aria-hidden="true"
              style={{ transform: 'translate3d(-50%, -44%, 0)' }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-[15] h-[310px] w-[310px] rounded-full transition-transform duration-200 ease-out will-change-transform sm:h-[390px] sm:w-[390px] lg:h-[440px] lg:w-[440px]"
            >
              <div className="animate-aura-breathe h-full w-full rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.38)_0%,rgba(245,158,11,0.14)_38%,rgba(245,158,11,0.035)_58%,transparent_74%)]" />
            </div>

            {/* Foreground Sculptural Portrait Layered IN FRONT of Giant Display Text (z-20) */}
            <div
              ref={portraitLayerRef}
              className="pointer-events-none relative z-20 -mt-8 transition-transform duration-200 ease-out will-change-transform sm:-mt-20 lg:-mt-24"
            >
              <div className="animate-gentle-float relative mx-auto h-[235px] w-[195px] sm:h-[285px] sm:w-[235px] lg:h-[320px] lg:w-[264px]">
                {/* Warm amber rim accent ring */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-[1.5px] rounded-t-[136px] rounded-b-[28px] bg-gradient-to-b from-amber-400/65 via-amber-500/24 to-transparent opacity-90"
                />
                <div className="relative h-full w-full overflow-hidden rounded-t-[134px] rounded-b-[26px] bg-[#16161A] shadow-2xl">
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={`Portrait of ${PERSONAL_INFO.name}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Subtle amber rim light edge sheen + bottom blend into dark panel */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(245,158,11,0.24),transparent_48%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#121215] via-[#121215]/55 to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Left Editorial Stack + Metadata */}
          <div className="relative z-30 flex flex-col gap-5 pt-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-4">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                — {PERSONAL_INFO.roleShort}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Magnetic strength={0.22}>
                  <a
                    href="#work"
                    className="cta-shimmer group inline-flex items-center gap-3 rounded-full bg-[#F4F4F5] py-2 pr-2 pl-5 text-sm font-semibold text-[#111114] shadow-lg transition-[background-color,transform] duration-150 hover:scale-[1.02] hover:bg-white active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <span>View my work</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111114] text-[#F4F4F5] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                </Magnetic>

                <a
                  href="#contact"
                  className="editorial-underline inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F4F5] transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-1 font-mono text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase sm:items-end sm:text-right">
              <span className="text-zinc-300">{PERSONAL_INFO.location}</span>
              <span>{PERSONAL_INFO.focusAreas.join(' · ')}</span>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL — 4 Columns, Contrasting Light #F4F4F5 Editorial Card */}
        <aside
          aria-label="Overview and Resume"
          className="flex flex-col justify-between gap-7 rounded-3xl bg-[#F4F4F5] p-6 text-[#111114] sm:p-8 lg:col-span-4"
        >
          {/* Top Minimal Horizontal Nav */}
          <nav
            aria-label="Primary hero navigation"
            className="flex items-center justify-between gap-3 border-b border-black/10 pb-4"
          >
            {HERO_NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="group relative pb-1 text-xs font-semibold tracking-tight text-[#52525B] transition-colors hover:text-[#111114] whitespace-nowrap shrink-0 sm:text-[13px]"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 bg-[#111114] transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Editorial Bio Copy */}
          <div className="space-y-4">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#52525B] uppercase">
              {PERSONAL_INFO.motto}
            </p>
            <h1 className="text-[1.65rem] font-bold leading-[1.2] tracking-[-0.03em] text-[#111114] sm:text-[1.85rem]">
              Hi, I&apos;m {PERSONAL_INFO.name}.{' '}
              <span className="font-medium text-[#52525B]">
                {PERSONAL_INFO.introHeadline}
              </span>
            </h1>
            <div className="space-y-0.5 text-sm leading-relaxed text-[#52525B]">
              <p>{PERSONAL_INFO.introSubtextLineOne}</p>
              <p>{PERSONAL_INFO.introSubtextLineTwo}</p>
            </div>
          </div>

          {/* Embedded Light-Gray Resume Card (#E8E8EC, rounded-2xl) */}
          <div className="rounded-2xl bg-[#E8E8EC] p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#52525B] uppercase">
                THE RÉSUMÉ
              </p>
              <button
                type="button"
                onClick={onOpenResume}
                className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#111114] underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-[#111114] uppercase cursor-pointer whitespace-nowrap shrink-0"
              >
                Preview
              </button>
            </div>

            <div className="mt-3">
              <p className="text-lg font-bold tracking-tight text-[#111114]">
                {PERSONAL_INFO.name}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#52525B]">
                {PERSONAL_INFO.roleLineOne} · {PERSONAL_INFO.roleLineTwo}
              </p>
            </div>

            <div className="mt-5">
              <Magnetic strength={0.18} className="w-full">
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  download={PERSONAL_INFO.resumeDownloadName}
                  className="cta-shimmer group flex w-full items-center justify-between rounded-full bg-[#111114] py-2 pr-2 pl-5 text-sm font-semibold text-[#F4F4F5] transition-[background-color,transform] duration-150 hover:scale-[1.01] hover:bg-black active:scale-[0.98]"
                >
                  <span>Download CV</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F4F5] text-[#111114] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Bottom Monospace Education Line */}
          <div className="border-t border-black/10 pt-4">
            <p className="font-mono text-[10px] font-medium tracking-[0.15em] text-[#52525B] uppercase">
              {PERSONAL_INFO.educationCompact}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
});
