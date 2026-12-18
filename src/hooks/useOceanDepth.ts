import { useEffect, useRef, useState } from 'react';
import { DEPTH_ZONES, DepthZone, ZoneId } from '../data/depthZones';

export interface OceanDepthState {
  progress: number;
  depthMeters: number;
  pressureAtm: number;
  activeZone: DepthZone;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(c1: [number, number, number], c2: [number, number, number], t: number): string {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `rgb(${r}, ${g}, ${b})`;
}

const ZONE_STOPS = [0, 0.22, 0.48, 0.78, 1];

export function useOceanDepth() {
  const [depthState, setDepthState] = useState<OceanDepthState>({
    progress: 0,
    depthMeters: 0,
    pressureAtm: 1.0,
    activeZone: DEPTH_ZONES[0],
  });

  // Ref for canvas engine to read at 60fps without React re-renders
  const progressRef = useRef(0);
  const depthMetersRef = useRef(0);

  useEffect(() => {
    let rafId = 0;
    let lastUpdatedDepth = -1;
    let lastZoneId: ZoneId = 'surface';

    const updateFromScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, scrollY / maxScroll));
      progressRef.current = p;

      // Determine segment between zone stops for smooth depth & color interpolation
      let segIndex = 0;
      for (let i = 0; i < ZONE_STOPS.length - 1; i++) {
        if (p >= ZONE_STOPS[i]) segIndex = i;
      }
      const nextIndex = Math.min(DEPTH_ZONES.length - 1, segIndex + 1);
      const startStop = ZONE_STOPS[segIndex];
      const endStop = ZONE_STOPS[nextIndex];
      const localT = endStop === startStop ? 0 : Math.min(1, Math.max(0, (p - startStop) / (endStop - startStop)));

      const zA = DEPTH_ZONES[segIndex];
      const zB = DEPTH_ZONES[nextIndex];

      const meters = Math.round(lerp(zA.depthMeters, zB.depthMeters, localT));
      const pressure = Number((1 + meters / 10).toFixed(1));
      depthMetersRef.current = meters;

      // Write interpolated ocean palette directly to CSS custom properties
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--ocean-top', lerpRgb(zA.rgbTop, zB.rgbTop, localT));
      rootStyle.setProperty('--ocean-mid', lerpRgb(zA.rgbMid, zB.rgbMid, localT));
      rootStyle.setProperty('--ocean-bottom', lerpRgb(zA.rgbBottom, zB.rgbBottom, localT));
      rootStyle.setProperty('--ray-opacity', String(Math.max(0, 1 - p * 2.15).toFixed(3)));

      // Determine active zone by DOM section position so nav/HUD match visible sections
      const viewportMid = window.innerHeight * 0.36;
      let detectedZone = DEPTH_ZONES[0];
      for (const z of DEPTH_ZONES) {
        const el = document.getElementById(z.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMid) {
            detectedZone = z;
          }
        }
      }

      rootStyle.setProperty('--ocean-accent', detectedZone.accentHex);

      // Throttle React state updates to meaningful meter/zone changes
      if (Math.abs(meters - lastUpdatedDepth) >= 4 || detectedZone.id !== lastZoneId || p === 0 || p === 1) {
        lastUpdatedDepth = meters;
        lastZoneId = detectedZone.id;
        setDepthState({
          progress: p,
          depthMeters: meters,
          pressureAtm: pressure,
          activeZone: detectedZone,
        });
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return {
    ...depthState,
    progressRef,
    depthMetersRef,
  };
}
