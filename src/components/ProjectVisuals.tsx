import { memo, useMemo, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  buildHexPoints,
  computeArgosRoute,
  type ArgosRiskLayer,
} from '../utils/argosGrid';

export type ProjectVisualType = 'argos' | 'rag' | 'terraspectra' | 'beacon' | 'rift';

interface ProjectVisualProps {
  type: ProjectVisualType;
  interactive?: boolean;
}

type RagStageId = 'ingest' | 'embed' | 'chroma' | 'llm';
type SpectralBandId = 'nir' | 'rededge' | 'dml';
type BeaconStageId = 'text' | 'image' | 'api' | 'eval';

const RAG_STAGES: Record<RagStageId, { label: string; detail: string }> = {
  ingest: {
    label: 'FastAPI Ingest',
    detail: 'Async PDF & document upload endpoints with recursive semantic chunking via LangChain.',
  },
  embed: {
    label: 'HF Embeddings',
    detail: 'Dense vector encoding through Hugging Face sentence transformers for semantic indexing.',
  },
  chroma: {
    label: 'ChromaDB',
    detail: 'Persistent ChromaDB vector store serving top-k cosine similarity context retrieval.',
  },
  llm: {
    label: 'Grounded LLM',
    detail: 'OpenAI LLM synthesis constrained strictly to retrieved passages with source attribution.',
  },
};

const SPECTRAL_BANDS: Record<
  SpectralBandId,
  { label: string; metric: string; detail: string }
> = {
  nir: {
    label: 'NIR Band',
    metric: 'NDVI Stress Map',
    detail: 'Near-infrared canopy reflectance highlights early cellular stress before visible blight.',
  },
  rededge: {
    label: 'Red-Edge',
    metric: 'Early Forecast',
    detail: 'Multi-spectral Red-Edge chlorophyll gradient feeds early-stage crop disease classification.',
  },
  dml: {
    label: 'DoubleML',
    metric: 'Causal Pricing',
    detail: 'EconoCausal Double Machine Learning isolates true price elasticity for dynamic budget optimization.',
  },
};

const BEACON_STAGES: Record<BeaconStageId, { label: string; summary: string }> = {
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
 * High-contrast, GPU-composited live interactive architectural visuals for the
 * Sticky Stacking Project Deck and Architecture Lightbox modals.
 */
export const ProjectVisual = memo(function ProjectVisual({
  type,
  interactive = true,
}: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = !prefersReducedMotion;

  const [ragStage, setRagStage] = useState<RagStageId>('chroma');
  const [spectralMode, setSpectralMode] = useState<SpectralBandId>('nir');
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

  /* ── 02: RAG-Document-Q-A Interactive Vector Retrieval Pipeline ── */
  if (type === 'rag') {
    const isActive = (stage: RagStageId) => ragStage === stage;
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#101014]">
        <div className="relative flex flex-1 items-center justify-center overflow-hidden p-5 sm:p-6">
          {shouldAnimate && (
            <div
              aria-hidden="true"
              className="animate-schematic-scan pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-transparent via-amber-400/[0.06] to-transparent"
            />
          )}

          <div className="relative aspect-[480/220] w-full max-w-[520px] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <svg
              viewBox="0 0 480 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="RAG-Document-Q-A FastAPI, Hugging Face embeddings, ChromaDB vector search, and LLM pipeline diagram"
              className="h-full w-full"
            >
              <defs>
                <pattern id="rag-dot-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.08)" />
                </pattern>
              </defs>
              <rect width="480" height="220" rx="12" fill="url(#rag-dot-grid)" />

              {/* Header bar */}
              <text x="16" y="24" fill="#8E8E93" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                POST /api/v1/query · GROUNDED RETRIEVAL PIPELINE
              </text>
              <text x="382" y="24" fill="#F59E0B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                TOP-K = 4
              </text>
              <line x1="16" y1="34" x2="464" y2="34" stroke="rgba(255,255,255,0.09)" />

              {/* Flow connectors */}
              <path d="M116 112 H144" stroke="rgba(245,158,11,0.4)" strokeWidth="1.4" strokeDasharray="4 4" />
              <path d="M238 112 H266" stroke="rgba(245,158,11,0.45)" strokeWidth="1.4" strokeDasharray="4 4" />
              <path d="M362 112 H388" stroke="rgba(245,158,11,0.5)" strokeWidth="1.4" strokeDasharray="4 4" />

              {/* Stage 1: FastAPI Ingest */}
              <g onClick={interactive ? () => setRagStage('ingest') : undefined} className={interactive ? 'cursor-pointer' : undefined}>
                <rect
                  x="16"
                  y="68"
                  width="100"
                  height="88"
                  rx="10"
                  fill={isActive('ingest') ? '#1F1B14' : '#16161B'}
                  stroke={isActive('ingest') ? '#F59E0B' : 'rgba(255,255,255,0.14)'}
                  strokeWidth={isActive('ingest') ? '1.4' : '1'}
                />
                <text x="26" y="88" fill="#8E8E93" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  01 / API
                </text>
                <text x="26" y="108" fill="#F4F4F5" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  FastAPI
                </text>
                <text x="26" y="125" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  PDF Chunks
                </text>
                <text x="26" y="140" fill="#FCD34D" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  LangChain
                </text>
              </g>

              {/* Stage 2: HF Embeddings */}
              <g onClick={interactive ? () => setRagStage('embed') : undefined} className={interactive ? 'cursor-pointer' : undefined}>
                <rect
                  x="144"
                  y="68"
                  width="94"
                  height="88"
                  rx="10"
                  fill={isActive('embed') ? '#1F1B14' : '#16161B'}
                  stroke={isActive('embed') ? '#F59E0B' : 'rgba(255,255,255,0.14)'}
                  strokeWidth={isActive('embed') ? '1.4' : '1'}
                />
                <text x="154" y="88" fill="#8E8E93" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  02 / ENCODE
                </text>
                <text x="154" y="108" fill="#F4F4F5" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  HF Vector
                </text>
                <text x="154" y="125" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  Dense 768d
                </text>
                <text x="154" y="140" fill="#FCD34D" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  Embeddings
                </text>
              </g>

              {/* Stage 3: ChromaDB */}
              <g onClick={interactive ? () => setRagStage('chroma') : undefined} className={interactive ? 'cursor-pointer' : undefined}>
                <rect
                  x="266"
                  y="62"
                  width="96"
                  height="100"
                  rx="12"
                  fill={isActive('chroma') ? '#221C13' : '#18181E'}
                  stroke={isActive('chroma') ? '#F59E0B' : 'rgba(245,158,11,0.38)'}
                  strokeWidth={isActive('chroma') ? '1.6' : '1.1'}
                />
                <text x="276" y="82" fill="#F59E0B" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  03 / INDEX
                </text>
                <text x="276" y="104" fill="#F4F4F5" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  ChromaDB
                </text>
                <text x="276" y="122" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  Cosine ANN
                </text>
                <rect x="276" y="134" width="76" height="16" rx="4" fill="rgba(245,158,11,0.14)" />
                <text x="284" y="145" fill="#FCD34D" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  VECTOR STORE
                </text>
              </g>

              {/* Stage 4: OpenAI LLM */}
              <g onClick={interactive ? () => setRagStage('llm') : undefined} className={interactive ? 'cursor-pointer' : undefined}>
                <rect
                  x="388"
                  y="68"
                  width="76"
                  height="88"
                  rx="10"
                  fill={isActive('llm') ? '#1F1B14' : '#16161B'}
                  stroke={isActive('llm') ? '#F59E0B' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={isActive('llm') ? '1.4' : '1'}
                />
                <text x="396" y="88" fill="#8E8E93" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  04 / GEN
                </text>
                <text x="396" y="108" fill="#F4F4F5" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  LLM Q&amp;A
                </text>
                <text x="396" y="125" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  Cited
                </text>
                <text x="396" y="140" fill="#FCD34D" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  Answer
                </text>
              </g>

              {/* Bottom vector similarity readout strip */}
              <rect x="16" y="178" width="448" height="28" rx="6" fill="#141418" stroke="rgba(255,255,255,0.08)" />
              <text x="28" y="196" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
                SIMILARITY MATCH: [0.94, 0.91, 0.88, 0.85] · CONTEXT GROUNDING ACTIVE
              </text>
            </svg>

            {shouldAnimate && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute top-[50.9%] left-[24.2%] h-1.5 w-[5.8%] -translate-y-1/2 overflow-visible">
                  <span
                    style={{ '--packet-dur': '1.9s', '--packet-delay': '0s' } as CSSProperties}
                    className="animate-packet-x block h-1.5 w-full"
                  >
                    <span className="block h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.95)]" />
                  </span>
                </div>
                <div className="absolute top-[50.9%] left-[49.6%] h-1.5 w-[5.8%] -translate-y-1/2 overflow-visible">
                  <span
                    style={{ '--packet-dur': '1.9s', '--packet-delay': '0.6s' } as CSSProperties}
                    className="animate-packet-x block h-1.5 w-full"
                  >
                    <span className="block h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.95)]" />
                  </span>
                </div>
                <div className="absolute top-[50.9%] left-[75.4%] h-1.5 w-[5.4%] -translate-y-1/2 overflow-visible">
                  <span
                    style={{ '--packet-dur': '1.9s', '--packet-delay': '1.2s' } as CSSProperties}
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
          <div className="border-t border-white/10 bg-[#0D0D0F]/85 px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="RAG pipeline stages">
              {(Object.keys(RAG_STAGES) as RagStageId[]).map((id) => {
                const selected = ragStage === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setRagStage(id)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#F4F4F5] font-semibold text-[#111114]'
                        : 'border border-white/10 bg-[#141417] text-[#8E8E93] hover:border-white/25 hover:text-[#F4F4F5]'
                    }`}
                  >
                    {RAG_STAGES[id].label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#A1A1AA]">
              {RAG_STAGES[ragStage].detail}
            </p>
          </div>
        )}
      </div>
    );
  }

  /* ── 03: TerraSpectra & EconoCausal Multi-Spectral + DoubleML Visual ── */
  if (type === 'terraspectra') {
    const activeInfo = SPECTRAL_BANDS[spectralMode];
    const barHeights =
      spectralMode === 'nir'
        ? [34, 48, 72, 86, 64, 78, 92, 58]
        : spectralMode === 'rededge'
          ? [28, 62, 84, 70, 88, 66, 52, 44]
          : [42, 54, 62, 74, 81, 88, 91, 95];

    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#101014]">
        <div className="relative flex flex-1 items-center justify-center overflow-hidden p-5 sm:p-6">
          {shouldAnimate && (
            <div
              aria-hidden="true"
              style={{ animationDelay: '0.8s' }}
              className="animate-schematic-scan pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-transparent via-amber-400/[0.06] to-transparent"
            />
          )}

          <div className="relative aspect-[480/220] w-full max-w-[520px] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <svg
              viewBox="0 0 480 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="TerraSpectra hyperspectral crop disease forecasting and EconoCausal DoubleML pricing visual"
              className="h-full w-full"
            >
              <defs>
                <pattern id="terra-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" stroke="rgba(255,255,255,0.045)" strokeWidth="0.75" />
                </pattern>
              </defs>
              <rect width="480" height="220" rx="12" fill="url(#terra-grid)" />

              <text x="16" y="24" fill="#8E8E93" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                INFOTACT ML PIPELINE // {activeInfo.metric.toUpperCase()}
              </text>
              <text x="356" y="24" fill="#F59E0B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                PYTORCH · DML
              </text>
              <line x1="16" y1="34" x2="464" y2="34" stroke="rgba(255,255,255,0.09)" />

              {/* Left Panel: Spectral Canopy Matrix */}
              <rect x="16" y="48" width="212" height="154" rx="10" fill="#15151A" stroke="rgba(255,255,255,0.1)" />
              <text x="28" y="68" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
                TERRASPECTRA · MULTI-SPECTRAL
              </text>
              {barHeights.map((h, i) => {
                const isStress = i === 3 || i === 6;
                return (
                  <g key={`band-${i}`}>
                    <rect
                      x={30 + i * 23}
                      y={182 - h}
                      width="14"
                      height={h}
                      rx="3"
                      fill={isStress ? '#F59E0B' : 'rgba(244,244,245,0.22)'}
                    />
                    <text
                      x={31 + i * 23}
                      y="194"
                      fill="#71717A"
                      fontSize="6.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      B{i + 1}
                    </text>
                  </g>
                );
              })}

              {/* Right Panel: EconoCausal DoubleML Curve */}
              <rect x="244" y="48" width="220" height="154" rx="10" fill="#15151A" stroke="rgba(245,158,11,0.3)" />
              <text x="256" y="68" fill="#F59E0B" fontSize="8" fontFamily="JetBrains Mono, monospace">
                ECONOCAUSAL · DOUBLE ML
              </text>
              <path
                d="M260 166 C294 156, 318 118, 354 106 C386 96, 412 86, 446 78"
                stroke="#F59E0B"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M260 174 C296 168, 326 146, 362 138 C392 130, 418 124, 446 118"
                stroke="rgba(161,161,170,0.45)"
                strokeWidth="1.3"
                strokeDasharray="4 4"
                fill="none"
              />
              <circle cx="354" cy="106" r="4" fill="#F4F4F5" stroke="#F59E0B" strokeWidth="1.5" />
              <circle cx="446" cy="78" r="3.5" fill="#F59E0B" />
              <text x="256" y="190" fill="#A1A1AA" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                CAUSAL ELASTICITY · CROP + PRICING
              </text>
            </svg>

            {shouldAnimate && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <span
                  style={{
                    left: `${(354 / 480) * 100}%`,
                    top: `${(106 / 220) * 100}%`,
                    '--sonar-dur': '2.4s',
                  } as CSSProperties}
                  className="animate-sonar-ring absolute -mt-2.5 -ml-2.5 h-5 w-5 rounded-full border border-amber-400/85"
                />
              </div>
            )}
          </div>
        </div>

        {interactive && (
          <div className="border-t border-white/10 bg-[#0D0D0F]/85 px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="TerraSpectra and EconoCausal modes">
              {(Object.keys(SPECTRAL_BANDS) as SpectralBandId[]).map((id) => {
                const selected = spectralMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSpectralMode(id)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#F4F4F5] font-semibold text-[#111114]'
                        : 'border border-white/10 bg-[#141417] text-[#8E8E93] hover:border-white/25 hover:text-[#F4F4F5]'
                    }`}
                  >
                    {SPECTRAL_BANDS[id].label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#A1A1AA]">
              {activeInfo.detail}
            </p>
          </div>
        )}
      </div>
    );
  }

  /* ── Beacon-AI Forensics (preserved for modal/detail inspection) ── */
  if (type === 'beacon') {
    const isActive = (stage: BeaconStageId) => beaconStage === stage;
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#101014]">
        <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4">
          <div className="relative aspect-[480/150] w-full max-w-[500px]">
            <svg
              viewBox="0 0 480 150"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Beacon-AI multimodal misinformation detection pipeline schematic"
              className="h-full w-full"
            >
              <path d="M154 43 H184 V75 H206" stroke="rgba(245,158,11,0.35)" strokeWidth="1.35" strokeDasharray="4 4" />
              <path d="M154 105 H184 V75 H206" stroke="rgba(245,158,11,0.35)" strokeWidth="1.35" strokeDasharray="4 4" />
              <path d="M332 75 H362" stroke="rgba(245,158,11,0.4)" strokeWidth="1.4" strokeDasharray="4 4" />
              <rect x="10" y="22" width="144" height="42" rx="8" fill={isActive('text') ? '#201B14' : '#16161A'} stroke={isActive('text') ? '#F59E0B' : 'rgba(255,255,255,0.16)'} />
              <text x="20" y="47" fill="#F4F4F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">TEXT · 0.73 ms</text>
              <rect x="10" y="84" width="144" height="42" rx="8" fill={isActive('image') ? '#201B14' : '#16161A'} stroke={isActive('image') ? '#F59E0B' : 'rgba(255,255,255,0.16)'} />
              <text x="20" y="109" fill="#F4F4F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ELA · PRNU · C2PA</text>
              <rect x="206" y="42" width="126" height="66" rx="10" fill="#17171C" stroke="rgba(245,158,11,0.45)" />
              <text x="218" y="79" fill="#F4F4F5" fontSize="10" fontFamily="JetBrains Mono, monospace">5-MODALITY ENGINE</text>
              <rect x="362" y="36" width="108" height="78" rx="8" fill="#16161A" stroke="rgba(255,255,255,0.16)" />
              <text x="376" y="80" fill="#F4F4F5" fontSize="16" fontWeight="600" fontFamily="JetBrains Mono, monospace">93.4%</text>
            </svg>
          </div>
        </div>
        {interactive && (
          <div className="border-t border-white/10 bg-[#0D0D0F]/85 px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(BEACON_STAGES) as BeaconStageId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBeaconStage(id)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer ${
                    beaconStage === id ? 'bg-[#F4F4F5] font-semibold text-[#111114]' : 'border border-white/10 text-[#8E8E93]'
                  }`}
                >
                  {BEACON_STAGES[id].label}
                </button>
              ))}
            </div>
            <p className="mt-2 font-mono text-[11px] text-[#A1A1AA]">{BEACON_STAGES[beaconStage].summary}</p>
          </div>
        )}
      </div>
    );
  }

  /* ── RiftMart Schematic ── */
  if (type === 'rift') {
    return (
      <div className="flex h-full min-h-[190px] w-full items-center justify-center bg-[#101014] p-5">
        <div className="relative aspect-[420/156] w-full max-w-[420px]">
          <svg viewBox="0 0 420 156" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
            <rect x="14" y="14" width="178" height="128" rx="8" fill="#16161A" stroke="rgba(255,255,255,0.16)" />
            <text x="28" y="32" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">RIFT-MART // AGENTOS</text>
            <rect x="26" y="48" width="154" height="32" rx="4" fill="#1E1E24" stroke="rgba(245,158,11,0.35)" />
            <text x="36" y="67" fill="#F4F4F5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">RETRO Y2K INTERFACE</text>
            <path d="M192 78 H234" stroke="rgba(245,158,11,0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
            <rect x="234" y="28" width="172" height="100" rx="10" fill="#1E1A13" stroke="rgba(245,158,11,0.55)" />
            <text x="248" y="54" fill="#F59E0B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">FASTAPI + AGENT FLOW</text>
            <text x="248" y="80" fill="#F4F4F5" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">AI Payment Flow</text>
          </svg>
        </div>
      </div>
    );
  }

  /* ── 01: ARGOS Interactive Time-Dependent A* / Theta* Hex Grid ── */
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
    <div className="flex h-full w-full flex-col justify-between bg-[#101014]">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pt-5 pb-2 sm:px-6">
        {shouldAnimate && (
          <div
            aria-hidden="true"
            style={{ animationDelay: '0.5s' }}
            className="animate-schematic-scan pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-transparent via-amber-400/[0.07] to-transparent"
          />
        )}

        <div className="relative aspect-[480/182] w-full max-w-[520px] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <svg
            viewBox="0 0 480 182"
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
            <rect width="480" height="182" rx="10" fill="url(#argos-editorial-grid)" />

            <text x="14" y="18" fill="#8E8E93" fontSize="8" fontFamily="JetBrains Mono, monospace">
              ANTARCTIC CORRIDOR · 72H SEA-ICE + SAR DRIFT
            </text>
            <text x="382" y="18" fill="#F59E0B" fontSize="8" fontFamily="JetBrains Mono, monospace">
              14 MS REPLAN
            </text>

            <g transform="translate(0, 14)">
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
            </g>
          </svg>

          {shouldAnimate && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {argosResult.dynamicPath.map((cell, idx) => (
                <span
                  key={`pulse-${cell.id}`}
                  style={{
                    left: `${(cell.x / 480) * 100}%`,
                    top: `${((cell.y + 14) / 182) * 100}%`,
                    animationDelay: `${(idx * 0.28).toFixed(2)}s`,
                  }}
                  className="animate-waypoint-cascade absolute -mt-1.5 -ml-1.5 h-3 w-3 rounded-full bg-amber-400/55"
                />
              ))}

              {vesselWaypoint && (
                <span
                  style={{
                    left: `${(vesselWaypoint.x / 480) * 100}%`,
                    top: `${((vesselWaypoint.y + 14) / 182) * 100}%`,
                    '--sonar-dur': '2.3s',
                  } as CSSProperties}
                  className="animate-sonar-ring absolute -mt-2.5 -ml-2.5 h-5 w-5 rounded-full border border-amber-300/90"
                />
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 pb-2.5 font-mono text-[10px]">
        <span className="text-[#8E8E93]">
          — 4D A* / Theta* &nbsp;·&nbsp; --- Static Baseline
        </span>
        <span className="text-amber-300 tabular-nums">
          T+{forecastHours}h · Dynamic {argosResult.dynamicRiskAvg}% vs Static{' '}
          {argosResult.staticRiskAvg}%
        </span>
      </div>

      {interactive && (
        <div className="border-t border-white/10 bg-[#0D0D0F]/85 px-4 py-3">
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
                        ? 'bg-[#F4F4F5] font-semibold text-[#111114]'
                        : 'border border-white/10 bg-[#141417] text-[#8E8E93] hover:border-white/25 hover:text-[#F4F4F5]'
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
                className="font-mono text-[10px] tracking-wider text-[#8E8E93] uppercase tabular-nums whitespace-nowrap"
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
