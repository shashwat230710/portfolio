import { memo, useMemo, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  buildHexPoints,
  computeArgosRoute,
  type ArgosRiskLayer,
} from '../utils/argosGrid';

interface ProjectVisualProps {
  type: 'beacon' | 'argos' | 'rift';
  interactive?: boolean;
}

type BeaconStageId = 'text' | 'image' | 'api' | 'eval';

const BEACON_STAGES: Record<
  BeaconStageId,
  { label: string; summary: string }
> = {
  text: {
    label: 'Text Ensemble',
    summary:
      '3-submodel TF-IDF & stylometric ensemble: 93.4% multi-domain holdout accuracy (81.4%–96.2% across Webis, ISOT, CoAID, LIAR) at 0.73 ms avg latency.',
  },
  image: {
    label: '5-Signal CV',
    summary:
      'ELA, PRNU, EXIF/C2PA, chromatic & 8×8 grid forensics achieving 100% provenance accuracy in ~840 ms, plus Levenshtein URL typosquatting (<1 ms).',
  },
  api: {
    label: 'RSS & DSP',
    summary:
      'Web Audio PCM DSP, 8-keyframe video analysis, and live RSS pre-scanner across 5 accredited feeds (0.0% false-Fake rate on 30 dispatches) with Gemini Search grounding.',
  },
  eval: {
    label: 'Benchmarks',
    summary:
      '5 modalities verified end-to-end: 93.4% text accuracy, 100% provenance & URL separation, 2–5 ms/batch RSS scanning, and 10 automated unit tests (<1 s).',
  },
};

const RISK_LAYER_BUTTONS: Array<{ id: ArgosRiskLayer; label: string }> = [
  { id: 'ice', label: 'Ice' },
  { id: 'iceberg', label: 'Iceberg' },
  { id: 'weather', label: 'Weather' },
  { id: 'ocean', label: 'Ocean' },
];

/**
 * Constantly live interactive project schematics strictly grounded in
 * Shashwat's resume architecture. All continuous motion (signal packets,
 * radar sweep, sonar rings, waypoint cascade) runs 100% on the GPU compositor
 * via HTML overlay transform/opacity layers — zero SVG repaint storms.
 */
export const ProjectVisual = memo(function ProjectVisual({
  type,
  interactive = true,
}: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = !prefersReducedMotion;

  const [beaconStage, setBeaconStage] = useState<BeaconStageId>('api');
  const [forecastHours, setForecastHours] = useState<number>(18);
  const [activeLayers, setActiveLayers] = useState<Record<ArgosRiskLayer, boolean>>({
    ice: true,
    iceberg: true,
    weather: true,
    ocean: false,
  });

  const argosResult = useMemo(
    () => computeArgosRoute(forecastHours, activeLayers),
    [forecastHours, activeLayers],
  );

  const toggleLayer = (layer: ArgosRiskLayer) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  if (type === 'beacon') {
    const isActive = (stage: BeaconStageId) => beaconStage === stage;

    return (
      <div className="relative w-full overflow-hidden border-b border-[#26262B] bg-[#111115]">
        <div className="relative h-48 overflow-hidden px-4 pt-4 pb-2">
          {/* Continuous subtle horizontal amber telemetry scan sweep */}
          {shouldAnimate && (
            <div
              aria-hidden="true"
              className="animate-schematic-scan pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-transparent via-amber-400/[0.06] to-transparent"
            />
          )}

          <div className="relative mx-auto aspect-[480/150] h-full max-w-full transition-transform duration-300 ease-out group-hover:scale-[1.025]">
            <svg
              viewBox="0 0 480 150"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Beacon-AI multimodal misinformation detection pipeline schematic"
              className="h-full w-full"
            >
              <defs>
                <pattern id="beacon-editorial-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.08)" />
                </pattern>
              </defs>
              <rect width="480" height="150" fill="url(#beacon-editorial-grid)" />

              <path d="M154 43 H184 V75 H206" stroke="rgba(245,158,11,0.3)" strokeWidth="1.35" strokeLinecap="round" strokeDasharray="4 4" />
              <path d="M154 105 H184 V75 H206" stroke="rgba(245,158,11,0.3)" strokeWidth="1.35" strokeLinecap="round" strokeDasharray="4 4" />
              <path d="M332 75 H362" stroke="rgba(245,158,11,0.38)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="4 4" />

              <g onClick={interactive ? () => setBeaconStage('text') : undefined} className={interactive ? 'cursor-pointer' : undefined}>
                <rect
                  x="10"
                  y="22"
                  width="144"
                  height="42"
                  rx="8"
                  fill={isActive('text') ? '#201B14' : '#16161A'}
                  stroke={isActive('text') ? '#F59E0B' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={isActive('text') ? '1.5' : '1'}
                />
                <text x="20" y="39" fill={isActive('text') ? '#FCD34D' : '#A1A1AA'} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  TEXT ENSEMBLE
                </text>
                <text x="20" y="54" fill="#F4F4F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  3-Model · 0.73 ms
                </text>
              </g>

              <g onClick={interactive ? () => setBeaconStage('image') : undefined} className={interactive ? 'cursor-pointer' : undefined}>
                <rect
                  x="10"
                  y="84"
                  width="144"
                  height="42"
                  rx="8"
                  fill={isActive('image') ? '#201B14' : '#16161A'}
                  stroke={isActive('image') ? '#F59E0B' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={isActive('image') ? '1.5' : '1'}
                />
                <text x="20" y="101" fill={isActive('image') ? '#FCD34D' : '#A1A1AA'} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  5-SIGNAL CV + URL
                </text>
                <text x="20" y="116" fill="#F4F4F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  ELA · PRNU · C2PA
                </text>
              </g>

              <circle cx="184" cy="75" r="3.2" fill="#F59E0B" />

              <g onClick={interactive ? () => setBeaconStage('api') : undefined} className={interactive ? 'cursor-pointer' : undefined}>
                <rect
                  x="206"
                  y="42"
                  width="126"
                  height="66"
                  rx="10"
                  fill={isActive('api') ? '#211C13' : '#17171C'}
                  stroke={isActive('api') ? '#F59E0B' : 'rgba(245,158,11,0.38)'}
                  strokeWidth={isActive('api') ? '1.5' : '1'}
                />
                <text x="216" y="62" fill="#F59E0B" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  5-MODALITY ENGINE
                </text>
                <text x="216" y="79" fill="#F4F4F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  RSS · Audio · Video
                </text>
                <text x="216" y="95" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  Gemini Grounded
                </text>
              </g>

              <circle cx="360" cy="75" r="2.5" fill="#F59E0B" />

              <g onClick={interactive ? () => setBeaconStage('eval') : undefined} className={interactive ? 'cursor-pointer' : undefined}>
                <rect
                  x="362"
                  y="36"
                  width="108"
                  height="78"
                  rx="8"
                  fill={isActive('eval') ? '#201B14' : '#16161A'}
                  stroke={isActive('eval') ? '#F59E0B' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={isActive('eval') ? '1.5' : '1'}
                />
                <text x="372" y="54" fill={isActive('eval') ? '#FCD34D' : '#A1A1AA'} fontSize="8" fontFamily="JetBrains Mono, monospace">
                  4-DOMAIN EVAL
                </text>
                <text x="372" y="78" fill="#F4F4F5" fontSize="16" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                  93.4%
                </text>
                <text x="372" y="97" fill="#F59E0B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  0.0% False-Fake
                </text>
              </g>
            </svg>

            {/* Constantly live GPU-composited signal packets & fusion sonar pulse */}
            {shouldAnimate && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {/* Text branch live signal packet */}
                <div className="absolute top-[28.6%] left-[32%] h-1.5 w-[11%] -translate-y-1/2 overflow-visible">
                  <span
                    style={{ '--packet-dur': '2.1s', '--packet-delay': '0s' } as CSSProperties}
                    className="animate-packet-x block h-1.5 w-full"
                  >
                    <span className="block h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.9)]" />
                  </span>
                </div>

                {/* CV/URL branch live signal packet */}
                <div className="absolute top-[70%] left-[32%] h-1.5 w-[11%] -translate-y-1/2 overflow-visible">
                  <span
                    style={{ '--packet-dur': '2.1s', '--packet-delay': '1.05s' } as CSSProperties}
                    className="animate-packet-x block h-1.5 w-full"
                  >
                    <span className="block h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.9)]" />
                  </span>
                </div>

                {/* Fusion hub concentric sonar ring at (184/480=38.33%, 75/150=50%) */}
                <span
                  style={{ '--sonar-dur': '2.2s' } as CSSProperties}
                  className="animate-sonar-ring absolute top-1/2 left-[38.33%] -mt-2 -ml-2 h-4 w-4 rounded-full border border-amber-400/80"
                />

                {/* Output eval live signal packet */}
                <div className="absolute top-1/2 left-[69%] h-1.5 w-[7%] -translate-y-1/2 overflow-visible">
                  <span
                    style={{ '--packet-dur': '1.7s', '--packet-delay': '0.5s' } as CSSProperties}
                    className="animate-packet-x block h-1.5 w-full"
                  >
                    <span className="block h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_rgba(251,191,36,0.95)]" />
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {interactive && (
          <div className="border-t border-[#26262B] bg-[#0F0F12]/90 px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Beacon-AI pipeline stages">
              {(Object.keys(BEACON_STAGES) as BeaconStageId[]).map((stageId) => {
                const selected = beaconStage === stageId;
                return (
                  <button
                    key={stageId}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setBeaconStage(stageId)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#F4F4F5] text-[#111114] font-semibold'
                        : 'border border-[#26262B] bg-[#16161A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4F4F5]'
                    }`}
                  >
                    {BEACON_STAGES[stageId].label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#A1A1AA]">
              {BEACON_STAGES[beaconStage].summary}
            </p>
          </div>
        )}
      </div>
    );
  }

  if (type === 'rift') {
    return (
      <div className="relative h-full min-h-[190px] w-full overflow-hidden border-b border-[#26262B] bg-[#111115] lg:border-r lg:border-b-0">
        <div className="relative flex h-full items-center justify-center p-5 transition-transform duration-300 ease-out group-hover:scale-[1.025]">
          <div className="relative aspect-[420/156] w-full max-w-[420px]">
            <svg
              viewBox="0 0 420 156"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Rift-Mart retro Y2K storefront and custom AI payment workflow schematic"
              className="h-full w-full"
            >
              <defs>
                <pattern id="rift-grid" width="18" height="18" patternUnits="userSpaceOnUse">
                  <path d="M 18 0 L 0 0 0 18" stroke="rgba(255,255,255,0.045)" strokeWidth="0.75" />
                </pattern>
              </defs>
              <rect width="420" height="156" rx="12" fill="url(#rift-grid)" />

              {/* Retro Y2K browser chrome frame */}
              <rect x="14" y="14" width="178" height="128" rx="8" fill="#16161A" stroke="rgba(255,255,255,0.16)" />
              <line x1="14" y1="36" x2="192" y2="36" stroke="rgba(255,255,255,0.12)" />
              <circle cx="28" cy="25" r="3" fill="#F59E0B" />
              <circle cx="39" cy="25" r="3" fill="#52525B" />
              <circle cx="50" cy="25" r="3" fill="#52525B" />
              <text x="64" y="28" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
                RIFT-MART // Y2K
              </text>
              <rect x="26" y="48" width="154" height="32" rx="4" fill="#1E1E24" stroke="rgba(245,158,11,0.35)" />
              <text x="36" y="67" fill="#F4F4F5" fontSize="10" fontFamily="JetBrains Mono, monospace">
                RETRO Y2K INTERFACE
              </text>
              <rect x="26" y="90" width="72" height="38" rx="4" fill="#121215" stroke="rgba(255,255,255,0.1)" />
              <rect x="108" y="90" width="72" height="38" rx="4" fill="#121215" stroke="rgba(255,255,255,0.1)" />
              <text x="36" y="112" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                CATALOG
              </text>
              <text x="118" y="112" fill="#FCD34D" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                CHECKOUT
              </text>

              {/* Connector flow */}
              <path d="M192 78 H234" stroke="rgba(245,158,11,0.38)" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Custom AI payment workflow card */}
              <rect x="234" y="28" width="172" height="100" rx="10" fill="#1E1A13" stroke="rgba(245,158,11,0.55)" strokeWidth="1.2" />
              <text x="248" y="50" fill="#F59E0B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                CUSTOM AI WORKFLOW
              </text>
              <text x="248" y="74" fill="#F4F4F5" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                AI Payment Flow
              </text>
              <text x="248" y="94" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                RIFT HACKATHON · 2026
              </text>
              <rect x="248" y="104" width="96" height="14" rx="7" fill="rgba(245,158,11,0.16)" />
              <text x="256" y="114" fill="#FCD34D" fontSize="8" fontFamily="JetBrains Mono, monospace">
                VERIFIED REPO
              </text>
            </svg>

            {/* Live GPU-composited retro scanline + payment stream packet */}
            {shouldAnimate && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <div className="animate-crt-scan absolute inset-x-[4%] top-0 h-5 bg-gradient-to-b from-transparent via-amber-400/[0.08] to-transparent" />
                <div className="absolute top-1/2 left-[45.5%] h-1.5 w-[10.5%] -translate-y-1/2 overflow-visible">
                  <span
                    style={{ '--packet-dur': '1.9s' } as CSSProperties}
                    className="animate-packet-x block h-1.5 w-full"
                  >
                    <span className="block h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.95)]" />
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ARGOS Interactive Time-Dependent A* Hex Grid
  const dynamicPoints = argosResult.dynamicPath.map((c) => `${c.x},${c.y}`).join(' ');
  const staticPoints = argosResult.staticPath.map((c) => `${c.x},${c.y}`).join(' ');
  const vesselIndex =
    argosResult.dynamicPath.length > 1
      ? Math.min(
          argosResult.dynamicPath.length - 1,
          Math.round((forecastHours / 48) * (argosResult.dynamicPath.length - 1)),
        )
      : 0;
  const vesselWaypoint = argosResult.dynamicPath[vesselIndex];

  return (
    <div className="relative w-full overflow-hidden border-b border-[#26262B] bg-[#111115]">
      <div className="relative h-40 overflow-hidden px-3 pt-3">
        {/* Continuous polar SAR radar scan sweep */}
        {shouldAnimate && (
          <div
            aria-hidden="true"
            style={{ animationDelay: '1.2s' }}
            className="animate-schematic-scan pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-transparent via-amber-400/[0.07] to-transparent"
          />
        )}

        <div className="relative mx-auto aspect-[480/162] h-full max-w-full transition-transform duration-300 ease-out group-hover:scale-[1.025]">
          <svg
            viewBox="0 0 480 162"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="ARGOS interactive adaptive H3 hex grid and time-dependent A* polar route planner schematic"
            className="h-full w-full"
          >
            <defs>
              <pattern id="argos-editorial-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.75" />
              </pattern>
            </defs>
            <rect width="480" height="162" fill="url(#argos-editorial-grid)" />

            {argosResult.cells.map((cell) => {
              const fillOpacity = Math.max(0.03, cell.risk * 0.42);
              const isHighRisk = cell.risk >= 0.45;
              const strokeColor = isHighRisk
                ? 'rgba(245, 158, 11, 0.55)'
                : 'rgba(255, 255, 255, 0.11)';
              return (
                <polygon
                  key={cell.id}
                  points={buildHexPoints(cell.x, cell.y, 19.5)}
                  fill={
                    cell.risk > 0.15
                      ? `rgba(245, 158, 11, ${fillOpacity.toFixed(2)})`
                      : 'rgba(255, 255, 255, 0.02)'
                  }
                  stroke={strokeColor}
                  strokeWidth={isHighRisk ? '1.1' : '0.8'}
                />
              );
            })}

            {staticPoints && (
              <polyline
                points={staticPoints}
                fill="none"
                stroke="rgba(161, 161, 170, 0.52)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            )}

            {dynamicPoints && (
              <polyline
                points={dynamicPoints}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {argosResult.dynamicPath.map((cell, idx) => (
              <circle
                key={`wp-${cell.id}`}
                cx={cell.x}
                cy={cell.y}
                r={idx === 0 || idx === argosResult.dynamicPath.length - 1 ? 4 : 2.3}
                fill={idx === 0 ? '#F4F4F5' : '#F59E0B'}
              />
            ))}

            {vesselWaypoint && (
              <circle
                cx={vesselWaypoint.x}
                cy={vesselWaypoint.y}
                r="4.5"
                fill="#F4F4F5"
                stroke="#F59E0B"
                strokeWidth="1.75"
              />
            )}
          </svg>

          {/* Constantly live GPU-composited waypoint cascade & vessel sonar pulse */}
          {shouldAnimate && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {argosResult.dynamicPath.map((cell, idx) => (
                <span
                  key={`pulse-${cell.id}`}
                  style={{
                    left: `${(cell.x / 480) * 100}%`,
                    top: `${(cell.y / 162) * 100}%`,
                    animationDelay: `${(idx * 0.28).toFixed(2)}s`,
                  }}
                  className="animate-waypoint-cascade absolute -mt-1.5 -ml-1.5 h-3 w-3 rounded-full bg-amber-400/55"
                />
              ))}

              {vesselWaypoint && (
                <span
                  style={{
                    left: `${(vesselWaypoint.x / 480) * 100}%`,
                    top: `${(vesselWaypoint.y / 162) * 100}%`,
                    '--sonar-dur': '2.3s',
                  } as CSSProperties}
                  className="animate-sonar-ring absolute -mt-2.5 -ml-2.5 h-5 w-5 rounded-full border border-amber-300/90"
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Responsive Route Legend & Live Risk Readout */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 pb-2.5 font-mono text-[10px]">
        <span className="text-[#A1A1AA]">
          — Theta* + D* Lite (CVaR) &nbsp;·&nbsp; --- Static Baseline
        </span>
        <span className="text-amber-300 tabular-nums">
          T+{forecastHours}h · Dynamic {argosResult.dynamicRiskAvg}% vs Static{' '}
          {argosResult.staticRiskAvg}%
        </span>
      </div>

      {interactive && (
        <div className="border-t border-[#26262B] bg-[#0F0F12]/90 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" aria-label="ARGOS hazard layers">
              {RISK_LAYER_BUTTONS.map((layer) => {
                const enabled = activeLayers[layer.id];
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={enabled}
                    onClick={() => toggleLayer(layer.id)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer ${
                      enabled
                        ? 'bg-[#F4F4F5] text-[#111114] font-semibold'
                        : 'border border-[#26262B] bg-[#16161A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4F4F5]'
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="argos-forecast-slider"
                className="font-mono text-[10px] tracking-wider text-[#A1A1AA] uppercase tabular-nums whitespace-nowrap"
              >
                T+{forecastHours}h
              </label>
              <input
                id="argos-forecast-slider"
                type="range"
                min={0}
                max={48}
                step={6}
                value={forecastHours}
                onChange={(e) => setForecastHours(Number(e.target.value))}
                className="h-1.5 w-20 cursor-pointer accent-amber-400"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
