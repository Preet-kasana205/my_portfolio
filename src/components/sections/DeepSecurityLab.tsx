import { useMemo, useState } from 'react';
import { ShieldAlert, Radar, GlobeLock, CheckCircle2, AlertTriangle, RotateCcw, ExternalLink } from 'lucide-react';
import { DEPTH_ZONES } from '../../data/depthZones';
import { TRYHACKME_PROFILE } from '../../data/engineeringLab';
import {
  SENTINELPY_PIPELINE,
  STEP_UP_THRESHOLD,
  UEBA_SCENARIO_SIGNALS,
  WEBRECON_MODULES,
  calculateUebaRisk,
} from '../../data/securityLab';
import { ZoneSection } from '../layout/ZoneSection';
import { accentStyle } from '../../utils/accentStyle';

const DEEP_ZONE = DEPTH_ZONES[3];

type LabTab = 'ueba' | 'sentinelpy' | 'webrecon';

export function DeepSecurityLab() {
  const [activeTab, setActiveTab] = useState<LabTab>('ueba');

  const [selectedSignalIds, setSelectedSignalIds] = useState<string[]>(() =>
    UEBA_SCENARIO_SIGNALS.filter((s) => s.defaultActive).map((s) => s.id)
  );

  const [sentinelStageIndex, setSentinelStageIndex] = useState(0);
  const [selectedReconId, setSelectedReconId] = useState(WEBRECON_MODULES[0].id);

  const activeSignals = useMemo(
    () => UEBA_SCENARIO_SIGNALS.filter((s) => selectedSignalIds.includes(s.id)),
    [selectedSignalIds]
  );

  const uebaResult = useMemo(() => calculateUebaRisk(activeSignals), [activeSignals]);

  const toggleSignal = (id: string) => {
    setSelectedSignalIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetUeba = () => {
    setSelectedSignalIds(UEBA_SCENARIO_SIGNALS.filter((s) => s.defaultActive).map((s) => s.id));
  };

  const selectedRecon = useMemo(
    () => WEBRECON_MODULES.find((m) => m.id === selectedReconId) || WEBRECON_MODULES[0],
    [selectedReconId]
  );

  return (
    <ZoneSection zone={DEEP_ZONE}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <div className="inline-flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-950/60 px-3 py-1 text-[11px] font-mono text-emerald-200">
              ACTIVE LEARNING &amp; SECURITY PROJECT ENGINEERING · NOT PROFESSIONAL SOC EMPLOYMENT
            </span>
            <a
              href={TRYHACKME_PROFILE.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={accentStyle('#FB7185', '251, 113, 133')}
              data-accent="#FB7185"
              className="accent-card inline-flex items-center gap-1.5 rounded-full border border-teal-400/35 bg-[#0B0F19]/85 px-3 py-1 text-[11px] font-mono text-teal-200"
            >
              <span className="accent-title">TryHackMe: {TRYHACKME_PROFILE.roomsCompleted} rooms</span>
              <ExternalLink className="accent-icon w-3 h-3" aria-hidden="true" />
            </a>
          </div>
          <h2 id="deep-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Cybersecurity Deep Dive
          </h2>
          <p className="mt-3 text-stone-200/90 leading-relaxed">
            Interactive SOC-inspired console backed directly by the scoring formulas, scan pipelines, and concurrent reconnaissance modules implemented across{' '}
            <span className="font-mono text-amber-200">ueba-project</span>,{' '}
            <span className="font-mono text-amber-200">SentinelPy</span>, and{' '}
            <span className="font-mono text-amber-200">WebRecon</span>.
          </p>
        </div>
      </div>

      {/* Console Tabs */}
      <div
        role="tablist"
        aria-label="Cybersecurity project modules"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ueba'}
          onClick={() => setActiveTab('ueba')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors ${
            activeTab === 'ueba'
              ? 'bg-amber-400/18 text-amber-100 border-amber-300/50'
              : 'bg-[#0B0F19]/85 text-stone-300 border-stone-700/70 hover:border-amber-300/35'
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-amber-300" aria-hidden="true" />
          <span>UEBA Threat Triage</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'sentinelpy'}
          onClick={() => setActiveTab('sentinelpy')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors ${
            activeTab === 'sentinelpy'
              ? 'bg-amber-400/18 text-amber-100 border-amber-300/50'
              : 'bg-[#0B0F19]/85 text-stone-300 border-stone-700/70 hover:border-amber-300/35'
          }`}
        >
          <Radar className="w-4 h-4 text-emerald-300" aria-hidden="true" />
          <span>SentinelPy Scan Pipeline</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'webrecon'}
          onClick={() => setActiveTab('webrecon')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors ${
            activeTab === 'webrecon'
              ? 'bg-amber-400/18 text-amber-100 border-amber-300/50'
              : 'bg-[#0B0F19]/85 text-stone-300 border-stone-700/70 hover:border-amber-300/35'
          }`}
        >
          <GlobeLock className="w-4 h-4 text-orange-300" aria-hidden="true" />
          <span>WebRecon Concurrent Modules</span>
        </button>
      </div>

      {/* Panel 1: UEBA Simulator */}
      {activeTab === 'ueba' && (
        <div className="mt-5 sub-panel-solid rounded-2xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-800">
            <div>
              <div className="text-xs font-mono text-amber-300">
                SIMULATED SYNTHETIC SCENARIO · john.smith (Finance) · app/scoring/risk_scorer.py
              </div>
              <p className="mt-1 text-xs text-stone-400">
                Toggle behavioural anomaly signals below to inspect worst-per-type weighted scoring (`base × weight × confidence`, capped at 100).
              </p>
            </div>
            <button
              type="button"
              onClick={resetUeba}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 px-3 py-1.5 text-xs font-mono text-stone-300 hover:text-white hover:border-amber-300/45"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Demo Scenario</span>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-2.5">
              {UEBA_SCENARIO_SIGNALS.map((sig) => {
                const active = selectedSignalIds.includes(sig.id);
                return (
                  <button
                    key={sig.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSignal(sig.id)}
                    style={accentStyle('#FB7185', '251, 113, 133')}
                    data-accent="#FB7185"
                    className={`accent-card w-full rounded-xl border p-3.5 text-left ${
                      active
                        ? 'bg-amber-500/12 border-amber-300/50'
                        : 'bg-stone-950/70 border-stone-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-3 w-3 rounded-sm border flex items-center justify-center ${
                            active
                              ? 'bg-amber-400 border-amber-300'
                              : 'border-stone-500 bg-transparent'
                          }`}
                        />
                        <span className="text-sm font-medium text-stone-100">{sig.label}</span>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                          sig.severity === 'critical'
                            ? 'text-rose-200 border-rose-400/40 bg-rose-500/15'
                            : 'text-amber-200 border-amber-400/40 bg-amber-500/15'
                        }`}
                      >
                        {sig.severity} · conf {sig.confidence}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-stone-400">
                      <span>Observed: {sig.observedDetail}</span>
                      <span>Baseline: {sig.baselineDetail}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 rounded-xl border border-amber-300/20 bg-stone-950/90 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-stone-400">
                    Computed Entity Risk
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-mono font-semibold ${
                      uebaResult.stepUpRequired
                        ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                        : 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30'
                    }`}
                  >
                    {uebaResult.riskTier}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl font-mono font-bold text-white tabular-nums">
                    {uebaResult.score.toFixed(1)}
                  </span>
                  <span className="text-sm font-mono text-stone-400">/ 100.0</span>
                </div>

                <div className="mt-3 relative h-3 rounded-full bg-stone-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      uebaResult.stepUpRequired
                        ? 'bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-400'
                        : 'bg-gradient-to-r from-emerald-400 to-amber-300'
                    }`}
                    style={{ width: `${uebaResult.score}%` }}
                  />
                  <div
                    title={`Step-up verification threshold (${STEP_UP_THRESHOLD})`}
                    className="absolute top-0 bottom-0 w-0.5 bg-white/85"
                    style={{ left: `${STEP_UP_THRESHOLD}%` }}
                  />
                </div>
                <div className="mt-1.5 flex justify-between text-[10px] font-mono text-stone-400">
                  <span>0</span>
                  <span>Step-Up Trigger &gt; {STEP_UP_THRESHOLD}</span>
                  <span>100</span>
                </div>

                <div
                  className={`mt-4 rounded-xl border p-3 text-xs flex items-start gap-2 ${
                    uebaResult.stepUpRequired
                      ? 'border-amber-400/35 bg-amber-500/10 text-amber-100'
                      : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100'
                  }`}
                >
                  {uebaResult.stepUpRequired ? (
                    <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>
                    {uebaResult.stepUpRequired
                      ? `Score exceeds ${STEP_UP_THRESHOLD}: Automatic step-up verification alert triggered.`
                      : `Score at or below ${STEP_UP_THRESHOLD}: Logged for monitoring without step-up lock.`}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-800">
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-2">
                  Explainable Component Breakdown
                </div>
                {uebaResult.breakdown.length > 0 ? (
                  <div className="space-y-1.5">
                    {uebaResult.breakdown.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between text-xs font-mono text-stone-300"
                      >
                        <span className="truncate pr-2">
                          {item.anomalyType} ({item.baseWeight}×{item.typeMultiplier}×{item.confidence})
                        </span>
                        <span className="text-amber-200 tabular-nums">+{item.contribution}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs font-mono text-stone-500">No active anomaly signals selected.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Panel 2: SentinelPy Pipeline */}
      {activeTab === 'sentinelpy' && (
        <div className="mt-5 sub-panel-solid rounded-2xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-800">
            <div>
              <div className="text-xs font-mono text-emerald-300">
                SENTINELPY · AUTHORIZED-TARGET SCAN PIPELINE
              </div>
              <p className="mt-1 text-xs text-stone-400">
                Backend engineering view (`priyansh019/network-scanner`): JWT auth, `slowapi` rate limiting, SQLAlchemy scan queue, and local `poller.py` worker.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-4 gap-3">
            {SENTINELPY_PIPELINE.map((stage, idx) => {
              const active = sentinelStageIndex === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setSentinelStageIndex(idx)}
                  style={accentStyle('#34D399', '52, 211, 153')}
                  data-accent="#34D399"
                  className={`accent-card rounded-xl border p-4 text-left ${
                    active
                      ? 'bg-emerald-500/12 border-emerald-400/50 text-white'
                      : 'bg-stone-950/70 border-stone-800 text-stone-300'
                  }`}
                >
                  <div className="text-[11px] font-mono text-emerald-300">STEP {stage.step}</div>
                  <div className="mt-1 text-sm font-semibold">{stage.title}</div>
                  <div className="mt-1 text-[11px] font-mono text-stone-400 truncate">
                    {stage.endpointOrFile}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-stone-800 bg-stone-950/90 p-4">
            <div className="text-xs font-mono text-emerald-300">
              {SENTINELPY_PIPELINE[sentinelStageIndex].endpointOrFile}
            </div>
            <p className="mt-1.5 text-sm text-stone-200 leading-relaxed">
              {SENTINELPY_PIPELINE[sentinelStageIndex].summary}
            </p>
            <pre className="mt-3 rounded-lg bg-black/60 border border-stone-800 p-3 text-xs font-mono text-amber-200 overflow-x-auto">
              {SENTINELPY_PIPELINE[sentinelStageIndex].sampleOutput}
            </pre>
          </div>
        </div>
      )}

      {/* Panel 3: WebRecon Concurrent Flow */}
      {activeTab === 'webrecon' && (
        <div className="mt-5 sub-panel-solid rounded-2xl p-5 sm:p-7">
          <div className="pb-4 border-b border-stone-800">
            <div className="text-xs font-mono text-orange-300">
              WEBRECON · THREADPOOLEXECUTOR CONCURRENT RECONNAISSANCE
            </div>
            <p className="mt-1 text-xs text-stone-400">
              Six independent scanner modules execute concurrently and compile structured `Observation → Risk → Recommendation` findings into Jinja2 HTML reports.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {WEBRECON_MODULES.map((mod) => {
                const active = mod.id === selectedRecon.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedReconId(mod.id)}
                    style={accentStyle('#A78BFA', '167, 139, 250')}
                    data-accent="#A78BFA"
                    className={`accent-card rounded-xl border px-3.5 py-2.5 text-left flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-orange-500/15 border-orange-400/50 text-white'
                        : 'bg-stone-950/70 border-stone-800 text-stone-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{mod.moduleName}</div>
                      <div className="text-[11px] font-mono text-stone-400 truncate">{mod.file}</div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-stone-600/60 text-stone-300">
                      {mod.severity}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-xl border border-stone-800 bg-stone-950/90 p-5 space-y-4">
              <div>
                <div className="text-[11px] font-mono text-orange-300">{selectedRecon.file}</div>
                <h3 className="mt-1 text-lg font-bold text-white">{selectedRecon.moduleName}</h3>
                <p className="mt-1 text-xs font-mono text-stone-400">
                  Scope: {selectedRecon.checkScope}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="rounded-lg border border-stone-800 bg-stone-900/70 p-3">
                  <div className="text-[11px] font-mono uppercase text-stone-400">Observation</div>
                  <p className="mt-1 text-stone-200">{selectedRecon.observation}</p>
                </div>
                <div className="rounded-lg border border-amber-400/20 bg-amber-950/20 p-3">
                  <div className="text-[11px] font-mono uppercase text-amber-300">Risk</div>
                  <p className="mt-1 text-stone-200">{selectedRecon.risk}</p>
                </div>
                <div className="rounded-lg border border-emerald-400/20 bg-emerald-950/20 p-3">
                  <div className="text-[11px] font-mono uppercase text-emerald-300">Recommendation</div>
                  <p className="mt-1 text-stone-200">{selectedRecon.recommendation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </ZoneSection>
  );
}
