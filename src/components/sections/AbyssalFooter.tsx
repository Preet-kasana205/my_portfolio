import { useMemo, useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Code2,
  Mail,
  MapPin,
  AlertCircle,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';
import { DEPTH_ZONES, ZoneId } from '../../data/depthZones';
import { PROFILE } from '../../data/profile';
import { LEARNING_TRACKS, TIMELINE_ITEMS, TimelineStatus } from '../../data/timeline';
import { openVerifiedResume } from '../../utils/resumeAction';
import { ZoneSection } from '../layout/ZoneSection';
import { accentStyle } from '../../utils/accentStyle';

interface AbyssalFooterProps {
  onJumpToZone: (id: ZoneId) => void;
}

const FLOOR_ZONE = DEPTH_ZONES[4];

export function AbyssalFooter({ onJumpToZone }: AbyssalFooterProps) {
  const [timelineFilter, setTimelineFilter] = useState<'all' | 'experience' | 'event'>('all');
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>(TIMELINE_ITEMS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeStatus, setResumeStatus] = useState<string | null>(null);

  const filteredTimeline = useMemo(() => {
    if (timelineFilter === 'all') return TIMELINE_ITEMS;
    return TIMELINE_ITEMS.filter((item) => item.category === timelineFilter);
  }, [timelineFilter]);

  const selectedItem = useMemo(
    () =>
      filteredTimeline.find((item) => item.id === selectedTimelineId) || filteredTimeline[0],
    [filteredTimeline, selectedTimelineId]
  );

  const statusTone = (status: TimelineStatus) => {
    switch (status) {
      case 'Finalist':
      case 'Winner':
        return 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200';
      case 'Shortlisted':
        return 'border-amber-400/40 bg-amber-500/15 text-amber-200';
      case 'Completed':
        return 'border-teal-400/40 bg-teal-500/15 text-teal-200';
      case 'Participated':
        return 'border-orange-400/35 bg-orange-500/12 text-orange-200';
      default:
        return 'border-stone-500/40 bg-stone-800/70 text-stone-200';
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleResume = async () => {
    setResumeStatus(null);
    const result = await openVerifiedResume(PROFILE.resumePath);
    if (result === 'missing') {
      setResumeStatus(
        `Resume PDF is available on request — email ${PROFILE.email} for the latest copy.`
      );
    }
  };

  return (
    <ZoneSection zone={FLOOR_ZONE} className="pb-16">
      {/* Interactive Experience & Events Timeline */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-teal-300">
              Abyssal Ledger · 3000m
            </div>
            <h2 id="floor-heading" className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Experience, Hackathons & CTFs
            </h2>
            <p className="mt-2 text-sm text-stone-300 max-w-2xl">
              Every node explicitly distinguishes <span className="text-stone-100">Completed</span>,{' '}
              <span className="text-stone-100">Finalist</span>,{' '}
              <span className="text-stone-100">Shortlisted</span>,{' '}
              <span className="text-stone-100">Participated</span>, and{' '}
              <span className="text-stone-100">Attended</span>, backed by public repositories, certificates, and live links.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All Entries' },
                { id: 'experience', label: 'Experience & Internships' },
                { id: 'event', label: 'Hackathons & CTFs' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTimelineFilter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                  timelineFilter === tab.id
                    ? 'bg-teal-400/15 text-teal-200 border-teal-300/40'
                    : 'bg-[#0B0F19]/80 text-stone-300 border-stone-800 hover:border-stone-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Clickable Timeline Nodes */}
          <div className="lg:col-span-7 space-y-2.5">
            {filteredTimeline.map((item) => {
              const active = selectedItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedTimelineId(item.id)}
                  style={accentStyle(item.accentColor, item.accentRgb)}
                  data-accent={item.accentColor}
                  className={`accent-card w-full text-left rounded-xl border p-4 ${
                    active
                      ? 'sub-panel-solid border-teal-300/55 shadow-[0_0_24px_rgba(45,212,191,0.12)]'
                      : 'bg-[#0B0F19]/80 border-stone-800/90'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-stone-400">{item.dateLabel}</span>
                    <span
                      className={`accent-badge rounded-full border px-2.5 py-0.5 text-[10px] font-mono ${statusTone(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <div className="accent-title mt-1.5 text-base font-semibold text-white">
                    {item.roleOrTitle}
                  </div>
                  <div className="text-xs text-teal-200/85">{item.organization}</div>
                </button>
              );
            })}
          </div>

          {/* Selected Timeline Evidence Inspector */}
          {selectedItem && (
            <div className="lg:col-span-5 sub-panel-solid rounded-2xl p-6 sticky top-28">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${statusTone(
                    selectedItem.status
                  )}`}
                >
                  {selectedItem.status}
                </span>
                <span className="text-xs font-mono text-stone-400">{selectedItem.dateLabel}</span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">{selectedItem.roleOrTitle}</h3>
              <div className="mt-1 text-sm text-teal-200">{selectedItem.organization}</div>

              <p className="mt-4 text-sm text-stone-200 leading-relaxed">
                {selectedItem.summary}
              </p>

              {selectedItem.honestNote && (
                <div className="mt-4 rounded-xl border border-amber-400/25 bg-amber-950/20 p-3 text-xs text-amber-200 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{selectedItem.honestNote}</span>
                </div>
              )}

              {selectedItem.evidenceUrl && (
                <a
                  href={selectedItem.evidenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-teal-300/35 bg-teal-500/10 px-4 py-2 text-xs font-semibold text-teal-200 hover:bg-teal-400 hover:text-stone-950 transition-colors"
                >
                  <span>{selectedItem.evidenceLabel || 'View Evidence'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Course Completions & Active Learning Tracks */}
      <div className="mt-16 pt-12 border-t border-stone-800">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-teal-300">
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Verified Certificates &amp; Active Learning Tracks</span>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {LEARNING_TRACKS.map((track) => (
            <div
              key={track.id}
              style={accentStyle(track.accentColor, track.accentRgb)}
              data-accent={track.accentColor}
              className="accent-card rounded-xl border border-stone-800 bg-[#0B0F19]/85 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="accent-badge inline-block rounded px-1.5 py-0.5 border border-transparent text-[10px] font-mono text-amber-300 uppercase">
                  {track.kind}
                </div>
                <h3 className="accent-title mt-2 text-sm font-semibold text-white">
                  {track.title}
                </h3>
                <div className="mt-0.5 text-xs text-stone-400">{track.provider}</div>
                <p className="mt-2 text-xs text-stone-300 leading-relaxed">{track.detail}</p>
                {track.credentialId && (
                  <div className="mt-2 font-mono text-[10px] text-teal-300/90 break-all">
                    ID: {track.credentialId}
                  </div>
                )}
              </div>
              <div className="mt-3 pt-2 border-t border-stone-800/90 flex items-center justify-between gap-2 text-[11px] font-mono text-stone-400">
                <span>{track.dateLabel}</span>
                {track.evidenceUrl && (
                  <a
                    href={track.evidenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-icon inline-flex items-center gap-1 text-teal-300 shrink-0"
                    title={track.evidenceLabel || 'View link'}
                  >
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Abyssal Contact & Resume Station */}
      <div
        id="contact"
        className="mt-16 scroll-mt-28 sub-panel-solid rounded-2xl p-6 sm:p-10 relative overflow-hidden"
      >
        {/* Subtle benthic contour SVG */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-15"
          viewBox="0 0 800 300"
          preserveAspectRatio="none"
        >
          <path
            d="M0,220 Q180,170 360,210 T720,190 L800,200"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="1"
          />
          <path
            d="M0,250 Q220,210 440,245 T800,230"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="text-xs font-mono uppercase tracking-widest text-teal-300">
              Ocean Floor Station · 3000m
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Connect With {PROFILE.displayName}
            </h2>
            <p className="mt-2.5 text-sm text-stone-300 leading-relaxed">
              Open to backend software engineering internships (Python/FastAPI, C++ DSA, part-time remote during term or full-time in internship breaks / July 2027 onward).
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-stone-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-teal-300" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                {PROFILE.email}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 min-w-[260px]">
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-semibold text-stone-950 hover:bg-amber-300 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-700 bg-stone-900/80 px-3.5 py-2.5 text-xs font-mono text-stone-200 hover:border-amber-300/45 transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResume}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-3.5 py-2.5 text-xs font-medium text-emerald-200 hover:bg-emerald-400/20 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </button>
            </div>

            {resumeStatus && (
              <div className="text-[11px] font-mono text-amber-200 bg-amber-950/30 border border-amber-400/25 rounded-lg px-3 py-2">
                {resumeStatus}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-stone-300 hover:text-white"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-stone-300 hover:text-white"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-stone-300 hover:text-white"
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>LeetCode</span>
              </a>
              <a
                href={PROFILE.links.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-stone-300 hover:text-teal-200"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>TryHackMe</span>
              </a>
              <button
                type="button"
                onClick={() => onJumpToZone('surface')}
                className="ml-auto inline-flex items-center gap-1 text-xs font-mono text-amber-300 hover:text-amber-200"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Return to Surface (0m)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-10 text-center text-xs font-mono text-stone-500">
        {PROFILE.fullName} · Built from scratch with React, TypeScript, Tailwind CSS &amp; custom ocean shaders
      </footer>
    </ZoneSection>
  );
}
