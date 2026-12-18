import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ZoneId } from './data/depthZones';
import { PROJECTS, ProjectItem } from './data/projects';
import { useOceanDepth } from './hooks/useOceanDepth';
import { usePreferences } from './hooks/usePreferences';
import { OceanBackdrop } from './components/atmosphere/OceanBackdrop';
import { UnderwaterCanvas } from './components/atmosphere/UnderwaterCanvas';
import { DepthHud } from './components/atmosphere/DepthHud';
import { TopNav } from './components/layout/TopNav';
import { SurfaceHero } from './components/sections/SurfaceHero';
import { ShallowAboutSkills } from './components/sections/ShallowAboutSkills';
import { MidOceanProjects } from './components/sections/MidOceanProjects';
import { ProjectDossierModal } from './components/sections/ProjectDossierModal';
import { DeepSecurityLab } from './components/sections/DeepSecurityLab';
import { EngineeringLab } from './components/sections/EngineeringLab';
import { TerminalSection } from './components/sections/TerminalSection';
import { InteractiveTerminal } from './components/terminal/InteractiveTerminal';
import { AbyssalFooter } from './components/sections/AbyssalFooter';

export function App() {
  const { lowFx, toggleLowFx } = usePreferences();
  const { depthMeters, pressureAtm, activeZone, progressRef } = useOceanDepth();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [terminalModalOpen, setTerminalModalOpen] = useState(false);

  const scrollToElement = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const navOffset = 96;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetTop = Math.min(
        maxScroll,
        Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - navOffset))
      );
      window.scrollTo({ top: targetTop, behavior: lowFx ? 'auto' : 'smooth' });
    },
    [lowFx]
  );

  const jumpToZone = useCallback(
    (id: ZoneId) => {
      scrollToElement(id);
    },
    [scrollToElement]
  );

  const jumpToContact = useCallback(() => {
    scrollToElement('contact');
  }, [scrollToElement]);

  const openProjectBySlug = useCallback((slug: string) => {
    const found = PROJECTS.find((p) => p.slug === slug || p.id === slug);
    if (found) {
      setTerminalModalOpen(false);
      setSelectedProject(found);
      const card = document.getElementById(`project-${found.slug}`);
      if (card) {
        card.scrollIntoView({ behavior: lowFx ? 'auto' : 'smooth', block: 'center' });
      }
    }
  }, [lowFx]);

  // Ctrl+K / Cmd+K shortcut for floating terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalModalOpen((v) => !v);
      } else if (e.key === 'Escape' && terminalModalOpen) {
        setTerminalModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [terminalModalOpen]);

  return (
    <div className="relative min-h-screen text-stone-100">
      <a
        href="#surface"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-amber-400 focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-stone-950"
      >
        Skip to content
      </a>

      {/* Atmospheric Depth Backdrop + Procedural Marine Silhouettes */}
      <OceanBackdrop lowFx={lowFx} />
      <UnderwaterCanvas lowFx={lowFx} progressRef={progressRef} />

      {/* Persistent Chrome */}
      <TopNav
        activeZoneId={activeZone.id}
        lowFx={lowFx}
        onToggleLowFx={toggleLowFx}
        onOpenTerminal={() => setTerminalModalOpen(true)}
        onJumpToZone={jumpToZone}
        onJumpToContact={jumpToContact}
      />

      <DepthHud
        depthMeters={depthMeters}
        pressureAtm={pressureAtm}
        activeZone={activeZone}
        onJumpToZone={jumpToZone}
      />

      {/* Continuous Ocean Descent (0m -> 3000m) */}
      <main>
        <SurfaceHero
          lowFx={lowFx}
          onJumpToZone={jumpToZone}
          onJumpToContact={jumpToContact}
          onOpenTerminal={() => setTerminalModalOpen(true)}
        />

        <ShallowAboutSkills onSelectProject={openProjectBySlug} />

        <MidOceanProjects
          onOpenProject={(proj) => setSelectedProject(proj)}
          lowFx={lowFx}
        />

        <DeepSecurityLab />

        <EngineeringLab />

        <TerminalSection
          depthMeters={depthMeters}
          activeZoneId={activeZone.id}
          onNavigateZone={jumpToZone}
          onOpenProjectSlug={openProjectBySlug}
        />

        <AbyssalFooter onJumpToZone={jumpToZone} />
      </main>

      {/* Project Technical Dossier Modal */}
      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Floating Terminal Overlay (Ctrl+K / TopNav >_) */}
      {terminalModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Floating interactive command terminal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setTerminalModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setTerminalModalOpen(false)}
                aria-label="Close floating terminal"
                className="sub-panel-solid rounded-full px-3 py-1.5 text-xs font-mono text-stone-300 hover:text-white inline-flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ESC to close</span>
              </button>
            </div>
            <InteractiveTerminal
              depthMeters={depthMeters}
              activeZoneId={activeZone.id}
              onNavigateZone={(zoneId) => {
                setTerminalModalOpen(false);
                jumpToZone(zoneId);
              }}
              onOpenProjectSlug={openProjectBySlug}
              autoFocus
              compact
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
