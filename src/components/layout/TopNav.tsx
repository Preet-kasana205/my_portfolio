import { useState } from 'react';
import { Terminal, Sparkles, Menu, X } from 'lucide-react';
import { DEPTH_ZONES, ZoneId } from '../../data/depthZones';

interface TopNavProps {
  activeZoneId: ZoneId;
  lowFx: boolean;
  onToggleLowFx: () => void;
  onOpenTerminal: () => void;
  onJumpToZone: (id: ZoneId) => void;
  onJumpToContact: () => void;
}

export function TopNav({
  activeZoneId,
  lowFx,
  onToggleLowFx,
  onOpenTerminal,
  onJumpToZone,
  onJumpToContact,
}: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
      <div className="pointer-events-auto w-full max-w-4xl flex flex-col items-center gap-2">
        <nav
          aria-label="Primary section navigation"
          className="sub-panel rounded-full px-2.5 py-1.5 flex items-center justify-between md:justify-center gap-1.5 w-full md:w-auto"
        >
          {/* Identity mark */}
          <button
            type="button"
            onClick={() => onJumpToZone('surface')}
            className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-mono font-semibold text-amber-200 hover:text-white transition-colors shrink-0"
          >
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#FBBF24]" />
            <span>PK://0m</span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {DEPTH_ZONES.map((zone) => {
              const active = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onJumpToZone(zone.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'bg-amber-400/20 text-amber-200 border border-amber-300/40 shadow-[0_0_16px_rgba(251,191,36,0.16)]'
                      : 'text-stone-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {zone.navLabel}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onJumpToContact}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-stone-300 hover:text-white hover:bg-white/5 border border-transparent transition-all"
            >
              Contact
            </button>
          </div>

          {/* Utility controls */}
          <div className="flex items-center gap-1.5 pl-1 border-l border-amber-300/20">
            <button
              type="button"
              onClick={onOpenTerminal}
              title="Open interactive terminal (Ctrl+K)"
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-mono text-emerald-200 bg-emerald-500/12 hover:bg-emerald-500/22 border border-emerald-400/30 transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Terminal</span>
            </button>

            <button
              type="button"
              onClick={onToggleLowFx}
              aria-pressed={lowFx}
              title="Toggle Reduced Motion / Low-FX mode"
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-mono transition-colors border ${
                lowFx
                  ? 'bg-amber-500/20 text-amber-200 border-amber-400/45'
                  : 'text-stone-300 hover:text-white border-transparent hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{lowFx ? 'Low-FX On' : 'Low-FX'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="Toggle mobile navigation menu"
              className="md:hidden rounded-full p-1.5 text-stone-200 hover:bg-white/10"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="md:hidden sub-panel-solid rounded-2xl p-2 w-full flex flex-wrap gap-1.5 justify-center">
            {DEPTH_ZONES.map((zone) => {
              const active = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => {
                    onJumpToZone(zone.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                    active
                      ? 'bg-amber-400/20 text-amber-200 border border-amber-300/40'
                      : 'text-stone-300 hover:bg-white/5'
                  }`}
                >
                  {zone.navLabel} · {zone.depthMeters}m
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                onJumpToContact();
                setMobileOpen(false);
              }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-amber-200 border border-amber-300/30 hover:bg-white/5"
            >
              Contact
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
