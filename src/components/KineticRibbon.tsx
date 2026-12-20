import { memo } from 'react';
import { HERO_METRICS } from '../data';

const RIBBON_ITEMS: Array<{ value: string; label: string }> = [
  ...HERO_METRICS.map((m) => ({ value: m.value, label: m.label })),
  { value: '14 ms', label: 'ARGOS Theta* / D* Lite Replan' },
  { value: '0.73 ms', label: 'Beacon-AI Ensemble Latency' },
  { value: 'DoubleML', label: 'Infotact EconoCausal & TerraSpectra' },
  { value: 'PyTorch · ONNX', label: 'LangChain · FastAPI · Hugging Face' },
];

/**
 * Editorial kinetic proof & stack ribbon separating Hero from Selected Work.
 * Runs 100% on the GPU compositor via translate3d with smooth pause-on-hover.
 */
export const KineticRibbon = memo(function KineticRibbon() {
  return (
    <div
      aria-label="Key resume highlights and core stack"
      className="marquee-group relative my-4 overflow-hidden border-y border-[#26262B] bg-[#121215] py-3.5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0F0F12] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0F0F12] to-transparent sm:w-28"
      />

      <div className="animate-marquee-fast flex items-center">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex shrink-0 items-center"
          >
            {RIBBON_ITEMS.map((item) => (
              <div
                key={`${dupIdx}-${item.label}`}
                className="flex shrink-0 items-center gap-3 px-6 font-mono text-xs whitespace-nowrap"
              >
                <span className="font-semibold tracking-tight text-amber-400 tabular-nums">
                  {item.value}
                </span>
                <span className="text-[11px] tracking-[0.08em] text-[#A1A1AA] uppercase">
                  {item.label}
                </span>
                <span aria-hidden="true" className="ml-4 text-zinc-700">
                  /
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});
