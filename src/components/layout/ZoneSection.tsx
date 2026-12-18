import { ReactNode } from 'react';
import { DepthZone } from '../../data/depthZones';

interface ZoneSectionProps {
  zone: DepthZone;
  children: ReactNode;
  className?: string;
}

export function ZoneSection({ zone, children, className = '' }: ZoneSectionProps) {
  return (
    <section
      id={zone.id}
      aria-labelledby={`${zone.id}-heading`}
      className={`relative z-10 scroll-mt-24 pt-28 md:pt-36 pb-20 md:pb-28 px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Subtle depth zone delimiter */}
        <div className="mb-8 flex flex-wrap items-center gap-3 text-xs font-mono text-amber-200/90">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-[#0B0F19]/80 px-3 py-1 tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            <span>{zone.depthMeters}m</span>
            <span className="text-stone-500">/</span>
            <span>{zone.pressureAtm.toFixed(1)} atm</span>
          </span>
          <span className="uppercase tracking-widest text-stone-200">{zone.zoneName}</span>
          <span className="hidden sm:inline text-stone-400">· {zone.scientificName}</span>
          <div className="hidden md:block flex-1 h-px bg-gradient-to-r from-amber-300/30 to-transparent" />
        </div>
        {children}
      </div>
    </section>
  );
}
