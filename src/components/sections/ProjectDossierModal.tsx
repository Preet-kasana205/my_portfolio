import { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  Github,
  PlayCircle,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Lock,
} from 'lucide-react';
import { ProjectItem } from '../../data/projects';

interface ProjectDossierModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDossierModal({ project, onClose }: ProjectDossierModalProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>('');

  useEffect(() => {
    if (project && project.architectureNodes.length > 0) {
      setActiveNodeId(project.architectureNodes[0].id);
    } else {
      setActiveNodeId('');
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const activeNode =
    project.architectureNodes.find((n) => n.id === activeNodeId) || project.architectureNodes[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="sub-panel-solid rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-5 sm:p-8 text-stone-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-amber-300/15">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-amber-300">{project.stationCode}</span>
              <span className="text-stone-500">·</span>
              <span className="text-stone-400">{project.depthLabel}</span>
              <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 text-[11px] text-amber-200">
                {project.statusBadge}
              </span>
            </div>
            <h3 id="dossier-title" className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-mono text-stone-400">{project.contextBadge}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="rounded-xl p-2 text-stone-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Verified Action Links */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-stone-600/50 bg-stone-900/80 px-3.5 py-2 text-xs font-medium text-stone-100 hover:border-amber-300/50 hover:text-amber-200 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>Source Repository</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>
          )}
          {project.privateRepo && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-stone-600/50 bg-stone-900/70 px-3.5 py-2 text-xs text-stone-300">
              <Lock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>Private GitHub Repository</span>
            </span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-semibold text-stone-950 hover:bg-amber-300 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open Live Endpoint / App</span>
            </a>
          )}
          {project.demoVideoUrl && (
            <a
              href={project.demoVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400/15 border border-emerald-400/35 px-3.5 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-400/25 transition-colors"
            >
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
              <span>Watch Demo Video (Local Run)</span>
            </a>
          )}
        </div>

        {/* Problem & Solution */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-stone-800 bg-stone-950/75 p-4">
            <div className="text-xs font-mono uppercase tracking-wider text-amber-300">Problem</div>
            <p className="mt-2 text-sm text-stone-200 leading-relaxed">{project.problem}</p>
          </div>
          <div className="rounded-xl border border-stone-800 bg-stone-950/75 p-4">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-300">Solution</div>
            <p className="mt-2 text-sm text-stone-200 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Interactive SVG Architecture Flow (when defined) */}
        {project.architectureNodes.length > 0 && (
          <div className="mt-6 rounded-xl border border-amber-300/20 bg-stone-950/85 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span>Interactive System Architecture</span>
              </div>
              <span className="text-[11px] font-mono text-stone-400">
                Click any stage to inspect implementation
              </span>
            </div>

            <div className="relative">
              <svg
                aria-hidden="true"
                className="hidden md:block absolute top-1/2 left-0 w-full h-6 -translate-y-1/2 pointer-events-none"
                viewBox="0 0 1000 24"
                preserveAspectRatio="none"
              >
                <line
                  x1="60"
                  y1="12"
                  x2="940"
                  y2="12"
                  stroke="rgba(251, 191, 36, 0.35)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5">
                {project.architectureNodes.map((node, index) => {
                  const active = activeNode?.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      className={`rounded-xl p-3 text-left border transition-all ${
                        active
                          ? 'bg-amber-500/18 border-amber-300/70 text-white shadow-[0_0_20px_rgba(251,191,36,0.18)]'
                          : 'bg-stone-900/90 border-stone-700/70 text-stone-300 hover:border-amber-300/40'
                      }`}
                    >
                      <div className="text-[10px] font-mono text-amber-300/90">
                        STAGE 0{index + 1}
                      </div>
                      <div className="mt-1 text-xs font-semibold leading-snug">{node.label}</div>
                      <div className="mt-1 text-[10px] font-mono text-stone-400 truncate">
                        {node.sublabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeNode && (
              <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-950/20 p-3.5">
                <div className="text-xs font-mono text-amber-200">
                  {activeNode.label} — {activeNode.sublabel}
                </div>
                <p className="mt-1 text-sm text-stone-200 leading-relaxed">{activeNode.detail}</p>
              </div>
            )}
          </div>
        )}

        {/* Verified Stack */}
        <div className="mt-6">
          <div className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-2.5">
            Verified Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-amber-300/20 bg-stone-900/80 px-2.5 py-1 text-xs font-mono text-amber-100"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Engineering Decisions & Transparent Limitations */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/20 p-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Key Engineering Decisions</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-stone-200">
              {project.engineeringDecisions.map((dec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-1">•</span>
                  <span>{dec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-400/25 bg-amber-950/20 p-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              <span>Documented Limitations & Scope</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-stone-200">
              {project.limitations.map((lim, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-300 mt-1">•</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
