import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  FileText,
  Mail,
  Terminal,
  MapPin,
  GraduationCap,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { ZoneId } from '../../data/depthZones';
import { useLeetCodeStats } from '../../hooks/useLeetCodeStats';
import { openVerifiedResume } from '../../utils/resumeAction';
import { accentStyle } from '../../utils/accentStyle';

interface SurfaceHeroProps {
  lowFx: boolean;
  onJumpToZone: (id: ZoneId) => void;
  onJumpToContact: () => void;
  onOpenTerminal: () => void;
}

export function SurfaceHero({
  lowFx,
  onJumpToZone,
  onJumpToContact,
  onOpenTerminal,
}: SurfaceHeroProps) {
  const [resumeNote, setResumeNote] = useState<string | null>(null);
  const [checkingResume, setCheckingResume] = useState(false);
  const { stats: leetcode } = useLeetCodeStats();

  const handleResumeClick = async () => {
    setCheckingResume(true);
    setResumeNote(null);
    const result = await openVerifiedResume(PROFILE.resumePath);
    setCheckingResume(false);
    if (result === 'missing') {
      setResumeNote(
        `Resume PDF is currently available on request — please email ${PROFILE.email} for the latest copy.`
      );
    }
  };

  const telemetryItems = PROFILE.surfaceTelemetry.map((item) =>
    item.label === 'LeetCode'
      ? {
          ...item,
          value: `${leetcode.totalSolved} solved · Rank ${leetcode.rank.toLocaleString('en-US')}`,
        }
      : item
  );

  return (
    <section
      id="surface"
      aria-labelledby="surface-heading"
      style={accentStyle('#FBBF24', '251, 191, 36')}
      className="accent-section relative z-10 min-h-[92vh] flex flex-col justify-between pt-28 md:pt-36 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Animated ocean surface meniscus */}
      <div aria-hidden="true" className="pointer-events-none absolute top-0 inset-x-0 h-20 overflow-hidden opacity-45">
        <svg
          className={`w-[120%] h-full ${lowFx ? '' : 'animate-meniscus'}`}
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C240,72 480,10 720,42 C960,74 1200,14 1440,42 L1440,0 L0,0 Z"
            fill="rgba(254, 243, 199, 0.12)"
          />
          <path
            d="M0,26 C320,56 640,4 960,34 C1180,52 1320,20 1440,28"
            fill="none"
            stroke="rgba(253, 230, 138, 0.32)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-6xl my-auto">
        <motion.div
          initial={lowFx ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          {/* Depth badge + honest student status */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-amber-200 mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-[#0B0F19]/80 px-3 py-1 tabular-nums">
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              0000m · SUNLIGHT ZONE · 1.0 ATM
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-400/20 bg-[#0B0F19]/75 px-3 py-1 text-stone-200">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
              {PROFILE.education.currentStatus}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-400/20 bg-[#0B0F19]/75 px-3 py-1 text-stone-200">
              <MapPin className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <h1
            id="surface-heading"
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.06]"
          >
            {PROFILE.displayName}
          </h1>

          <p className="mt-4 text-lg sm:text-2xl font-display font-medium text-amber-200">
            {PROFILE.headline}
          </p>

          <p className="mt-5 text-base sm:text-lg text-stone-100/90 leading-relaxed max-w-2xl">
            {PROFILE.subtitle}
          </p>

          <p className="mt-3 text-sm font-mono text-stone-200/85">
            {PROFILE.education.degree} · {PROFILE.education.institution} ({PROFILE.education.timeline})
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onJumpToZone('shallow')}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-stone-950 hover:bg-amber-300 transition-colors shadow-[0_0_24px_rgba(251,191,36,0.28)]"
            >
              <span>Begin Descent</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleResumeClick}
              disabled={checkingResume}
              className="sub-panel inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-stone-100 hover:border-amber-300/50 hover:text-amber-200 transition-colors"
            >
              <FileText className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>{checkingResume ? 'Checking PDF...' : 'Resume'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="sub-panel inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-mono text-emerald-200 hover:border-emerald-300/50 transition-colors"
            >
              <Terminal className="w-4 h-4 text-emerald-300" aria-hidden="true" />
              <span>Open Terminal</span>
            </button>

            <button
              type="button"
              onClick={onJumpToContact}
              className="sub-panel inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-stone-200 hover:border-amber-300/45 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>Contact</span>
            </button>
          </div>

          {resumeNote && (
            <div
              role="status"
              className="mt-4 sub-panel-solid rounded-xl px-4 py-3 text-xs sm:text-sm text-amber-200 flex items-start gap-2.5 max-w-xl"
            >
              <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{resumeNote}</span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Verified surface telemetry strip */}
      <div className="mx-auto w-full max-w-6xl mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {telemetryItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              style={accentStyle(item.accentColor, item.accentRgb)}
              data-accent={item.accentColor}
              className="sub-panel accent-card rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 group"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400">
                  {item.label}
                </div>
                <div className="accent-title mt-0.5 text-sm font-medium text-stone-100">
                  {item.value}
                </div>
              </div>
              <ExternalLink
                className="accent-icon w-4 h-4 text-stone-400 shrink-0"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
