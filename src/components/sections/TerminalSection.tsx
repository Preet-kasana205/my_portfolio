import { ZoneId } from '../../data/depthZones';
import { InteractiveTerminal } from '../terminal/InteractiveTerminal';
import { accentStyle } from '../../utils/accentStyle';

interface TerminalSectionProps {
  depthMeters: number;
  activeZoneId: ZoneId;
  onNavigateZone: (zoneId: ZoneId) => void;
  onOpenProjectSlug: (slug: string) => void;
}

export function TerminalSection({
  depthMeters,
  activeZoneId,
  onNavigateZone,
  onOpenProjectSlug,
}: TerminalSectionProps) {
  return (
    <section
      aria-labelledby="terminal-section-heading"
      style={accentStyle('#4ADE80', '74, 222, 128')}
      className="accent-section relative z-10 py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-amber-300">
              Deep Command Interface · 1900m
            </div>
            <h2
              id="terminal-section-heading"
              className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
            >
              Interactive Engineering Terminal
            </h2>
            <div className="accent-section-line mt-3 h-px w-48" />
            <p className="mt-2 text-sm text-stone-300 max-w-2xl">
              Query verified skills, inspect project stations, check UEBA scoring, or dive between ocean zones using keyboard commands (also accessible anywhere via{' '}
              <kbd className="rounded border border-stone-700 bg-stone-900 px-1.5 py-0.5 text-[11px] font-mono text-amber-200">
                Ctrl+K
              </kbd>
              ).
            </p>
          </div>
        </div>

        <InteractiveTerminal
          depthMeters={depthMeters}
          activeZoneId={activeZoneId}
          onNavigateZone={onNavigateZone}
          onOpenProjectSlug={onOpenProjectSlug}
        />
      </div>
    </section>
  );
}
