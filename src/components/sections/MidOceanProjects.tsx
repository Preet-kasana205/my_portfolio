import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  ExternalLink,
  Github,
  PlayCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { DEPTH_ZONES } from '../../data/depthZones';
import { PROJECTS, ProjectItem } from '../../data/projects';
import { ZoneSection } from '../layout/ZoneSection';
import { accentStyle } from '../../utils/accentStyle';

interface MidOceanProjectsProps {
  onOpenProject: (project: ProjectItem) => void;
  lowFx: boolean;
}

const MID_ZONE = DEPTH_ZONES[2];

export function MidOceanProjects({ onOpenProject, lowFx }: MidOceanProjectsProps) {
  const [showAllSecondary, setShowAllSecondary] = useState(true);
  const [beaconProgress, setBeaconProgress] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured), []);
  const secondaryProjects = useMemo(() => PROJECTS.filter((p) => !p.featured), []);

  useEffect(() => {
    if (lowFx) return;
    let rafId = 0;

    const updateBeacon = () => {
      rafId = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.5;
      const raw = (viewMid - rect.top) / Math.max(1, rect.height);
      setBeaconProgress(Math.min(0.95, Math.max(0.05, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateBeacon);
    };

    updateBeacon();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [lowFx]);

  const badgeToneClass = (tone: ProjectItem['statusTone']) => {
    switch (tone) {
      case 'live':
        return 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200';
      case 'video':
        return 'border-amber-400/40 bg-amber-500/15 text-amber-200';
      case 'private':
        return 'border-rose-400/40 bg-rose-500/15 text-rose-200';
      default:
        return 'border-orange-400/35 bg-orange-500/15 text-orange-200';
    }
  };

  return (
    <ZoneSection zone={MID_ZONE}>
      <div className="max-w-3xl">
        <div className="text-xs font-mono uppercase tracking-widest text-amber-300">
          Primary Research Stations · 200m–600m
        </div>
        <h2 id="mid-heading" className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Discoverable Engineering Systems
        </h2>
        <p className="mt-3 text-stone-200/90 leading-relaxed">
          Three core backend, AI, and security platforms arranged along the mesopelagic dive tether. Open any station dossier to inspect interactive architecture diagrams, engineering trade-offs, and honest limitations.
        </p>
      </div>

      {/* Staggered Primary Research Stations with Central Sonar Tether */}
      <div ref={trackRef} className="relative mt-12">
        {/* Vertical dive tether on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-px border-l border-dashed border-amber-300/35"
        >
          {/* Scroll-tracking submersible probe beacon */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-150"
            style={{ top: `${beaconProgress * 100}%` }}
          >
            <div className="h-4 w-4 rounded-full bg-amber-300/25 border border-amber-300 flex items-center justify-center shadow-[0_0_16px_rgba(251,191,36,0.55)]">
              <div className="h-1.5 w-1.5 rounded-full bg-amber-200" />
            </div>
          </div>
        </div>

        <div className="space-y-10 lg:space-y-14">
          {featuredProjects.map((project, index) => {
            const alignRight = index % 2 === 1;
            return (
              <div
                key={project.id}
                id={`project-${project.slug}`}
                className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6"
              >
                <div
                  className={
                    alignRight ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-6 lg:col-start-1'
                  }
                >
                  <article
                    style={accentStyle(project.accentColor, project.accentRgb)}
                    data-project={project.slug}
                    data-accent={project.accentColor}
                    className="sub-panel accent-card rounded-2xl p-6 sm:p-7 group"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="accent-icon text-xs font-mono text-amber-300">
                        {project.stationCode} · {project.depthLabel}
                      </span>
                      <span
                        className={`accent-badge rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${badgeToneClass(
                          project.statusTone
                        )}`}
                      >
                        {project.statusBadge}
                      </span>
                    </div>

                    <h3 className="accent-title mt-3 text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <div className="mt-1 text-xs font-mono text-stone-400">{project.contextBadge}</div>

                    <p className="mt-3 text-sm sm:text-base text-stone-200 leading-relaxed">
                      {project.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-stone-700/80 bg-stone-950/75 px-2 py-0.5 text-[11px] font-mono text-stone-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 6 && (
                        <span className="rounded-md px-2 py-0.5 text-[11px] font-mono text-amber-300">
                          +{project.stack.length - 6} more
                        </span>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-amber-300/15 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400/15 border border-amber-300/40 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400 hover:text-stone-950 transition-colors"
                      >
                        <span>Inspect Dossier & Architecture</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-3 text-xs">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-stone-300 hover:text-amber-200 transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Repo</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        )}
                        {project.demoVideoUrl && (
                          <a
                            href={project.demoVideoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 transition-colors"
                          >
                            <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Video</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Secondary Field Expeditions */}
      <div className="mt-16 pt-12 border-t border-amber-300/15">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-amber-300">
              Secondary Field Expeditions
            </div>
            <h3 className="mt-1 text-2xl font-bold text-white">
              Hackathons, Security Tools & Academic Builds
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setShowAllSecondary((v) => !v)}
            aria-expanded={showAllSecondary}
            className="sub-panel inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-mono text-amber-200 hover:border-amber-300/50"
          >
            <span>{showAllSecondary ? 'Collapse Ledger' : `Expand All (${secondaryProjects.length})`}</span>
            {showAllSecondary ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {showAllSecondary && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                id={`project-${project.slug}`}
                style={accentStyle(project.accentColor, project.accentRgb)}
                data-project={project.slug}
                data-accent={project.accentColor}
                className="sub-panel accent-card rounded-xl p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="accent-icon text-[11px] font-mono text-amber-300">
                      {project.stationCode}
                    </span>
                    <span
                      className={`accent-badge rounded-full border px-2 py-0.5 text-[10px] font-mono ${badgeToneClass(
                        project.statusTone
                      )}`}
                    >
                      {project.statusBadge}
                    </span>
                  </div>
                  <h4 className="accent-title mt-2.5 text-lg font-bold text-white">
                    {project.title}
                  </h4>
                  <div className="mt-0.5 text-[11px] font-mono text-stone-400">
                    {project.contextBadge}
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm text-stone-300 leading-relaxed">
                    {project.tagline}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-stone-700/70 bg-stone-950/70 px-2 py-0.5 text-[10px] font-mono text-stone-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-800 flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="font-medium text-amber-300 hover:text-amber-200 inline-flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-3">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-300 hover:text-white inline-flex items-center gap-1"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-300 hover:text-emerald-200 inline-flex items-center gap-1"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </ZoneSection>
  );
}
