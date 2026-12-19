import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  buildHexPoints,
  computeArgosRoute,
  type ArgosRiskLayer,
} from '../utils/argosGrid';

interface ProjectVisualProps {
  type: 'beacon' | 'argos';
  interactive?: boolean;
}

type BeaconStageId = 'text' | 'image' | 'api' | 'eval';

const BEACON_STAGES: Record<
  BeaconStageId,
  { label: string; summary: string }
> = {
  text: {
    label: 'Text Stream',
    summary: 'TF-IDF feature extraction feeding a LinearSVC text classifier.',
  },
  image: {
    label: 'Image Forensics',
    summary: 'Error Level Analysis (ELA) paired with noise-based image forensics.',
  },
  api: {
    label: 'Flask API',
    summary: '14 REST endpoints verified by 40 automated tests in a Docker container.',
  },
  eval: {
    label: 'Holdout Eval',
    summary: '100% holdout accuracy and 1.00 weighted F1 across 135 test samples.',
  },
};

const RISK_LAYER_BUTTONS: Array<{ id: ArgosRiskLayer; label: string }> = [
  { id: 'ice', label: 'Ice' },
  { id: 'iceberg', label: 'Iceberg' },
  { id: 'weather', label: 'Weather' },
  { id: 'ocean', label: 'Ocean' },
];

/**
 * Interactive technical architecture schematics grounded strictly in each
 * project's documented resume architecture.
 */
export function ProjectVisual({ type, interactive = true }: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  // Beacon-AI interactive stage inspection state
  const [beaconStage, setBeaconStage] = useState<BeaconStageId>('api');

  // ARGOS interactive time-dependent A* hex grid state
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
      <div className="relative w-full overflow-hidden border-b border-white/10 bg-[#0D0D11]">
        <div className="h-44 px-4 pt-3 pb-2">
          <svg
            viewBox="0 0 480 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Beacon-AI multimodal misinformation detection pipeline schematic"
            className="h-full w-full"
          >
            <defs>
              <pattern id="beacon-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.08)" />
              </pattern>
            </defs>
            <rect width="480" height="150" fill="url(#beacon-grid)" />

            {/* Base static rails */}
            <path
              d="M154 43 H184 V75 H206"
              stroke="rgba(96,165,250,0.22)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M154 105 H184 V75 H206"
              stroke="rgba(96,165,250,0.22)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M332 75 H360"
              stroke="rgba(96,165,250,0.22)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />

            {/* Live animated signal flow strokes */}
            <path
              d="M154 43 H184 V75 H206"
              stroke={isActive('text') || isActive('api') ? '#60A5FA' : 'rgba(96,165,250,0.45)'}
              strokeWidth={isActive('text') ? '2' : '1.4'}
              strokeLinecap="round"
              className="svg-flow-line"
            />
            <path
              d="M154 105 H184 V75 H206"
              stroke={isActive('image') || isActive('api') ? '#60A5FA' : 'rgba(96,165,250,0.45)'}
              strokeWidth={isActive('image') ? '2' : '1.4'}
              strokeLinecap="round"
              className="svg-flow-line"
            />
            <path
              d="M332 75 H360"
              stroke={isActive('eval') || isActive('api') ? '#60A5FA' : 'rgba(96,165,250,0.45)'}
              strokeWidth={isActive('eval') ? '2' : '1.4'}
              strokeLinecap="round"
              className="svg-flow-line"
            />

            {/* Text Stream Node */}
            <g
              onClick={interactive ? () => setBeaconStage('text') : undefined}
              className={interactive ? 'cursor-pointer' : undefined}
            >
              <rect
                x="10"
                y="22"
                width="144"
                height="42"
                rx="6"
                fill={isActive('text') ? '#131A2B' : '#141419'}
                stroke={isActive('text') ? '#60A5FA' : 'rgba(255,255,255,0.14)'}
                strokeWidth={isActive('text') ? '1.5' : '1'}
              />
              <text x="20" y="39" fill={isActive('text') ? '#93C5FD' : '#A1A1AA'} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                TEXT STREAM
              </text>
              <text x="20" y="54" fill="#F4F4F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                TF-IDF + LinearSVC
              </text>
            </g>

            {/* Image Forensics Node */}
            <g
              onClick={interactive ? () => setBeaconStage('image') : undefined}
              className={interactive ? 'cursor-pointer' : undefined}
            >
              <rect
                x="10"
                y="84"
                width="144"
                height="42"
                rx="6"
                fill={isActive('image') ? '#131A2B' : '#141419'}
                stroke={isActive('image') ? '#60A5FA' : 'rgba(255,255,255,0.14)'}
                strokeWidth={isActive('image') ? '1.5' : '1'}
              />
              <text x="20" y="101" fill={isActive('image') ? '#93C5FD' : '#A1A1AA'} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                IMAGE FORENSICS
              </text>
              <text x="20" y="116" fill="#F4F4F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                ELA + Noise Map
              </text>
            </g>

            {/* Fusion hub node */}
            <motion.circle
              cx="184"
              cy="75"
              r="3.2"
              fill="#60A5FA"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '184px 75px' }}
            />

            {/* Central Flask API node */}
            <g
              onClick={interactive ? () => setBeaconStage('api') : undefined}
              className={interactive ? 'cursor-pointer' : undefined}
            >
              <rect
                x="206"
                y="42"
                width="126"
                height="66"
                rx="8"
                fill={isActive('api') ? '#131D31' : '#121722'}
                stroke={isActive('api') ? '#60A5FA' : 'rgba(59,130,246,0.4)'}
                strokeWidth={isActive('api') ? '1.5' : '1'}
              />
              <text x="218" y="63" fill="#60A5FA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                FLASK REST API
              </text>
              <text x="218" y="80" fill="#F4F4F5" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                14 Endpoints
              </text>
              <text x="218" y="95" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
                40 Automated Tests
              </text>
            </g>

            <circle cx="360" cy="75" r="2.5" fill="#60A5FA" />

            {/* Evaluation output card */}
            <g
              onClick={interactive ? () => setBeaconStage('eval') : undefined}
              className={interactive ? 'cursor-pointer' : undefined}
            >
              <rect
                x="362"
                y="36"
                width="108"
                height="78"
                rx="6"
                fill={isActive('eval') ? '#131A2B' : '#141419'}
                stroke={isActive('eval') ? '#60A5FA' : 'rgba(255,255,255,0.14)'}
                strokeWidth={isActive('eval') ? '1.5' : '1'}
              />
              <text x="373" y="55" fill={isActive('eval') ? '#93C5FD' : '#A1A1AA'} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                HOLDOUT (n=135)
              </text>
              <text
                x="373"
                y="78"
                fill="#F4F4F5"
                fontSize="16"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                1.00 F1
              </text>
              <text x="373" y="97" fill="#60A5FA" fontSize="9" fontFamily="JetBrains Mono, monospace">
                100% Accuracy
              </text>
            </g>
          </svg>
        </div>

        {/* Interactive Stage Explorer Controls */}
        {interactive && (
          <div className="border-t border-white/10 bg-[#0A0A0E] px-4 py-2.5">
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
                    className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-400/40'
                        : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {BEACON_STAGES[stageId].label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-400">
              {BEACON_STAGES[beaconStage].summary}
            </p>
          </div>
        )}
      </div>
    );
  }

  // ARGOS Interactive Time-Dependent A* Hex Grid
  const dynamicPoints = argosResult.dynamicPath.map((c) => `${c.x},${c.y}`).join(' ');
  const staticPoints = argosResult.staticPath.map((c) => `${c.x},${c.y}`).join(' ');
  const dynamicPathCx = argosResult.dynamicPath.map((c) => c.x);
  const dynamicPathCy = argosResult.dynamicPath.map((c) => c.y);

  return (
    <div className="relative w-full overflow-hidden border-b border-white/10 bg-[#0D0D11]">
      <div className="h-36 px-3 pt-2">
        <svg
          viewBox="0 0 480 162"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="ARGOS interactive adaptive H3 hex grid and time-dependent A* polar route planner schematic"
          className="h-full w-full"
        >
          <defs>
            <pattern id="argos-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="480" height="162" fill="url(#argos-grid)" />

          {/* Adaptive H3-inspired Hex Cells shaded by real-time multi-factor hazard */}
          {argosResult.cells.map((cell) => {
            const fillOpacity = Math.max(0.03, cell.risk * 0.42);
            const isHighRisk = cell.risk >= 0.45;
            const strokeColor = isHighRisk
              ? 'rgba(96, 165, 250, 0.55)'
              : 'rgba(255, 255, 255, 0.11)';
            return (
              <polygon
                key={cell.id}
                points={buildHexPoints(cell.x, cell.y, 19.5)}
                fill={
                  cell.risk > 0.15
                    ? `rgba(59, 130, 246, ${fillOpacity.toFixed(2)})`
                    : 'rgba(255, 255, 255, 0.02)'
                }
                stroke={strokeColor}
                strokeWidth={isHighRisk ? '1.1' : '0.8'}
              />
            );
          })}

          {/* Static baseline route (dashed muted) */}
          {staticPoints && (
            <polyline
              points={staticPoints}
              fill="none"
              stroke="rgba(161, 161, 170, 0.48)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          )}

          {/* Time-Dependent A* dynamic optimal route */}
          {dynamicPoints && (
            <polyline
              points={dynamicPoints}
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Waypoint dots along dynamic route */}
          {argosResult.dynamicPath.map((cell, idx) => (
            <circle
              key={`wp-${cell.id}`}
              cx={cell.x}
              cy={cell.y}
              r={idx === 0 || idx === argosResult.dynamicPath.length - 1 ? 4 : 2.3}
              fill={idx === 0 ? '#F4F4F5' : '#60A5FA'}
            />
          ))}

          {/* Live animated vessel traveling along computed dynamic A* path */}
          {!prefersReducedMotion && dynamicPathCx.length > 1 && (
            <motion.circle
              key={`${forecastHours}-${activeLayers.ice}-${activeLayers.iceberg}-${activeLayers.weather}-${activeLayers.ocean}`}
              cx={dynamicPathCx[0]}
              cy={dynamicPathCy[0]}
              initial={{ cx: dynamicPathCx[0], cy: dynamicPathCy[0] }}
              r="4.5"
              fill="#F4F4F5"
              stroke="#3B82F6"
              strokeWidth="1.75"
              animate={{
                cx: dynamicPathCx,
                cy: dynamicPathCy,
              }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          )}
        </svg>
      </div>

      {/* Responsive Route Legend & Live Risk Readout */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 pb-2.5 font-mono text-[10px]">
        <span className="text-zinc-400">
          — Time-Dependent A* &nbsp;·&nbsp; --- Static Baseline
        </span>
        <span className="text-blue-300 tabular-nums">
          T+{forecastHours}h · Dynamic Risk {argosResult.dynamicRiskAvg}% vs Static{' '}
          {argosResult.staticRiskAvg}%
        </span>
      </div>

      {/* Playable Risk Layers & Forecast Horizon Scrubber */}
      {interactive && (
        <div className="border-t border-white/10 bg-[#0A0A0E] px-4 py-2.5">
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
                    className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors whitespace-nowrap cursor-pointer ${
                      enabled
                        ? 'border border-blue-400/45 bg-blue-500/20 text-blue-300'
                        : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200'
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
                className="font-mono text-[11px] text-zinc-400 tabular-nums whitespace-nowrap"
              >
                Forecast T+{forecastHours}h
              </label>
              <input
                id="argos-forecast-slider"
                type="range"
                min={0}
                max={48}
                step={6}
                value={forecastHours}
                onChange={(e) => setForecastHours(Number(e.target.value))}
                className="h-1.5 w-24 cursor-pointer accent-blue-500"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
