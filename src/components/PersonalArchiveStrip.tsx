import { memo } from 'react';
import { ARCHIVE_FRAMES, type ArchiveFrameItem } from '../data';
import { RevealBlock } from './MotionPrimitives';

function ArchiveFrameVisual({ frame }: { frame: ArchiveFrameItem }) {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-[#26262B] bg-[#111115] p-4 text-zinc-400 transition-colors duration-300 ease-out group-hover:border-amber-500/35 group-hover:text-amber-400">
      {frame.kind === 'dml-plate' && (
        <svg viewBox="0 0 220 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="220" height="120" rx="8" fill="#141418" />
          {/* Spectral & causal lift grid */}
          <line x1="20" y1="88" x2="200" y2="88" stroke="rgba(255,255,255,0.12)" />
          <line x1="20" y1="62" x2="200" y2="62" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <line x1="20" y1="36" x2="200" y2="36" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          {/* Multi-spectral forecast bars */}
          <rect x="28" y="64" width="12" height="24" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="48" y="52" width="12" height="36" rx="2" fill="rgba(255,255,255,0.16)" />
          <rect x="68" y="42" width="12" height="46" rx="2" fill="currentColor" fillOpacity="0.32" />
          {/* DoubleML causal response curve */}
          <path d="M92 80 C 118 76, 134 46, 162 40 C 178 36, 190 30, 198 26" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="162" cy="40" r="3.5" fill="#F4F4F5" />
          <circle cx="198" cy="26" r="3.5" fill="currentColor" />
          <text x="20" y="24" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">INFOTACT SOLUTIONS</text>
          <text x="20" y="104" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono, monospace">DOUBLEML · TERRASPECTRA</text>
        </svg>
      )}
      {frame.kind === 'beacon-plate' && (
        <svg viewBox="0 0 220 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="220" height="120" rx="8" fill="#141418" />
          <path d="M22 36 H74 V60 H102" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M22 84 H74 V60 H102" stroke="#A1A1AA" strokeWidth="1.5" />
          <rect x="102" y="34" width="100" height="52" rx="6" fill="#19191E" stroke="currentColor" strokeOpacity="0.55" />
          <text x="112" y="56" fill="#F4F4F5" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">93.4%</text>
          <text x="112" y="72" fill="currentColor" fontSize="8" fontFamily="JetBrains Mono, monospace">0.73ms · 5-MODALITY</text>
          <text x="18" y="30" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono, monospace">TF-IDF ENSEMBLE</text>
          <text x="18" y="96" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono, monospace">ELA · PRNU · C2PA</text>
        </svg>
      )}
      {frame.kind === 'argos-plate' && (
        <svg viewBox="0 0 220 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="220" height="120" rx="8" fill="#141418" />
          <polygon points="62,24 80,34 80,54 62,64 44,54 44,34" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.45" />
          <polygon points="98,24 116,34 116,54 98,64 80,54 80,34" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
          <polygon points="80,54 98,64 98,84 80,94 62,84 62,64" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeOpacity="0.55" />
          <polygon points="116,54 134,64 134,84 116,94 98,84 98,64" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
          <polyline points="26,88 62,44 98,44 134,74 190,34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="26" cy="88" r="3.5" fill="#F4F4F5" />
          <circle cx="190" cy="34" r="3.5" fill="currentColor" />
          <text x="112" y="102" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono, monospace">THETA*/D* · 0.965 F1</text>
        </svg>
      )}
      {frame.kind === 'rift-plate' && (
        <svg viewBox="0 0 220 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="220" height="120" rx="8" fill="#141418" />
          <rect x="20" y="20" width="180" height="80" rx="6" fill="#17171C" stroke="rgba(255,255,255,0.16)" />
          <line x1="20" y1="38" x2="200" y2="38" stroke="rgba(255,255,255,0.12)" />
          <circle cx="32" cy="29" r="2.5" fill="currentColor" />
          <text x="44" y="32" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono, monospace">RIFT HACKATHON · 2026</text>
          <text x="34" y="64" fill="#F4F4F5" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Rift-Mart Y2K</text>
          <text x="34" y="82" fill="currentColor" fontSize="8.5" fontFamily="JetBrains Mono, monospace">CUSTOM AI PAYMENT FLOW</text>
        </svg>
      )}
      {frame.kind === 'dsa-plate' && (
        <svg viewBox="0 0 220 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="220" height="120" rx="8" fill="#141418" />
          <text x="22" y="54" fill="#F4F4F5" fontSize="28" fontWeight="700" fontFamily="JetBrains Mono, monospace">500+</text>
          <text x="22" y="74" fill="currentColor" fontSize="8.5" fontFamily="JetBrains Mono, monospace">LEETCODE DSA · CONTESTS</text>
          <line x1="22" y1="86" x2="198" y2="86" stroke="rgba(255,255,255,0.12)" />
          <text x="22" y="102" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">HACKERRANK 5-STAR · C++ · PY</text>
        </svg>
      )}
      {frame.kind === 'credentials-plate' && (
        <svg viewBox="0 0 220 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="220" height="120" rx="8" fill="#141418" />
          <rect x="18" y="18" width="184" height="36" rx="6" fill="#19191E" stroke="currentColor" strokeOpacity="0.45" />
          <text x="28" y="33" fill="currentColor" fontSize="7.5" fontFamily="JetBrains Mono, monospace">B.TECH. CSE · CLASS OF 2027</text>
          <text x="28" y="47" fill="#F4F4F5" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">UNIV. OF MUMBAI · 7.4/10</text>
          <rect x="18" y="64" width="88" height="38" rx="6" fill="#17171C" stroke="rgba(255,255,255,0.14)" />
          <text x="26" y="80" fill="#F4F4F5" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">NPTEL 2025</text>
          <text x="26" y="94" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono, monospace">GEN AI CERT</text>
          <rect x="114" y="64" width="88" height="38" rx="6" fill="#17171C" stroke="rgba(255,255,255,0.14)" />
          <text x="122" y="80" fill="#F4F4F5" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">LANGCHAIN</text>
          <text x="122" y="94" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono, monospace">DS·ML·DL·NLP</text>
        </svg>
      )}
    </div>
  );
}

/**
 * Pure compositor-thread personal archive marquee strip.
 * Automatically pauses off-screen and transitions monochrome plates to warm amber on hover
 * without expensive per-frame CSS filter repaints.
 */
export const PersonalArchiveStrip = memo(function PersonalArchiveStrip() {
  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="overflow-hidden border-y border-[#26262B] bg-[#111115] py-14 sm:py-20"
    >
      <div className="mx-auto mb-8 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-3 sm:px-5">
        <RevealBlock>
          <p
            id="archive-heading"
            className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#A1A1AA] uppercase"
          >
            04 / FROM THE PERSONAL ARCHIVE
          </p>
        </RevealBlock>
        <p className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
          CONTACT SHEET · NAVI MUMBAI &amp; BUILDS · 2025–2027
        </p>
      </div>

      <div className="marquee-group relative overflow-hidden">
        {/* Subtle edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#111115] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#111115] to-transparent sm:w-24"
        />

        <div className="animate-marquee flex gap-4 py-1">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-stretch gap-4"
            >
              {ARCHIVE_FRAMES.map((frame) => (
                <figure
                  key={`${dupIdx}-${frame.id}`}
                  data-cursor="expand"
                  className="group flex w-[250px] shrink-0 flex-col rounded-2xl border border-[#26262B] bg-[#16161A] p-3 transition-colors duration-300 hover:border-white/25 sm:w-[275px]"
                >
                  <ArchiveFrameVisual frame={frame} />
                  <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-1">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#F4F4F5]">
                        {frame.caption}
                      </p>
                      <p className="truncate font-mono text-[10px] text-[#A1A1AA]">
                        {frame.sublabel}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] tracking-wider text-zinc-500 uppercase tabular-nums">
                      {frame.frameCode}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
