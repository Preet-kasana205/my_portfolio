import { useState } from 'react';
import { Compass, ChevronUp } from 'lucide-react';
import { DEPTH_ZONES, DepthZone, ZoneId } from '../../data/depthZones';

interface DepthHudProps {
  depthMeters: number;
  pressureAtm: number;
  activeZone: DepthZone;
  onJumpToZone: (id: ZoneId) => void;
}

export function DepthHud({
  depthMeters,
  pressureAtm,
  activeZone,
  onJumpToZone,
}: DepthHudProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop right-edge submersible altimeter */}
      <aside
        aria-label="Ocean depth navigation altimeter"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
      >
        <div className="sub-panel rounded-xl px-3.5 py-3 text-right min-w-[148px]">
          <div className="flex items-center justify-end gap-1.5 text-[10px] font-mono uppercase tracking-widest text-amber-300/90">
            <Compass className="w-3 h-3" aria-hidden="true" />
            <span>Altimeter</span>
          </div>
          <div className="mt-1 font-mono text-lg font-semibold text-stone-50 tabular-nums">
            {String(depthMeters).padStart(4, '0')}m
          </div>
          <div className="text-[11px] font-mono text-stone-400 tabular-nums">
            {pressureAtm.toFixed(1)} atm · {activeZone.zoneName}
          </div>
        </div>

        <nav aria-label="Depth zone waypoints" className="sub-panel rounded-xl px-3 py-3 flex flex-col gap-2">
          {DEPTH_ZONES.map((zone) => {
            const isActive = zone.id === activeZone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onJumpToZone(zone.id)}
                className={`group flex items-center justify-end gap-2.5 text-right transition-colors rounded px-1.5 py-0.5 ${
                  isActive ? 'text-amber-300' : 'text-stone-400 hover:text-stone-100'
                }`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="text-[11px] font-mono tabular-nums opacity-80 group-hover:opacity-100">
                  {zone.depthMeters}m
                </span>
                <span className="text-xs font-medium">{zone.navLabel}</span>
                <span
                  className={`h-2 w-2 rounded-full transition-all ${
                    isActive
                      ? 'bg-amber-300 shadow-[0_0_10px_#FBBF24] scale-125'
                      : 'bg-stone-600 group-hover:bg-amber-400/70'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile compact bottom-right depth pill */}
      <div className="lg:hidden fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
        {mobileMenuOpen && (
          <div className="sub-panel-solid rounded-xl p-2.5 flex flex-col gap-1 min-w-[180px]">
            {DEPTH_ZONES.map((zone) => {
              const isActive = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => {
                    onJumpToZone(zone.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-xs ${
                    isActive
                      ? 'bg-amber-400/15 text-amber-200 border border-amber-400/35'
                      : 'text-stone-300 hover:bg-stone-800/70'
                  }`}
                >
                  <span>{zone.navLabel}</span>
                  <span className="font-mono text-[11px] text-stone-400 tabular-nums">
                    {zone.depthMeters}m
                  </span>
                </button>
              );
            })}
          </div>
        )}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-label={`Current ocean depth ${depthMeters} meters in ${activeZone.zoneName}. Toggle quick depth navigation`}
          className="sub-panel-solid rounded-full px-3.5 py-2 flex items-center gap-2 text-xs font-mono text-amber-200 shadow-lg"
        >
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="tabular-nums">{depthMeters}m</span>
          <span className="text-stone-400">·</span>
          <span className="font-sans text-[11px] text-stone-200">{activeZone.navLabel}</span>
          <ChevronUp
            className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
              mobileMenuOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>
    </>
  );
}
