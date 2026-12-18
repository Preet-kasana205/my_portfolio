import { MutableRefObject, useEffect, useRef } from 'react';

interface UnderwaterCanvasProps {
  lowFx: boolean;
  progressRef: MutableRefObject<number>;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  kind: 'bubble' | 'snow' | 'spore';
  sporeRgb: string;
}

interface CursorBubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface FishPalette {
  bodyStart: string;
  bodyEnd: string;
  finColor: string;
  stripeColor: string;
  baseAlpha: number;
}

interface SchoolFish {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  palette: FishPalette;
}

interface Jellyfish {
  x: number;
  y: number;
  vy: number;
  scale: number;
  phase: number;
  hue: string;
}

const FISH_PALETTES: FishPalette[] = [
  {
    bodyStart: '#F97316',
    bodyEnd: '#FB923C',
    finColor: '#FDE047',
    stripeColor: '#FFF7ED',
    baseAlpha: 0.72,
  },
  {
    bodyStart: '#F59E0B',
    bodyEnd: '#FBBF24',
    finColor: '#FEF08A',
    stripeColor: '#FEF3C7',
    baseAlpha: 0.70,
  },
  {
    bodyStart: '#EC4899',
    bodyEnd: '#F472B6',
    finColor: '#FDA4AF',
    stripeColor: '#FCE7F3',
    baseAlpha: 0.68,
  },
  {
    bodyStart: '#10B981',
    bodyEnd: '#34D399',
    finColor: '#A7F3D0',
    stripeColor: '#ECFDF5',
    baseAlpha: 0.68,
  },
  {
    bodyStart: '#8B5CF6',
    bodyEnd: '#A78BFA',
    finColor: '#FBBF24',
    stripeColor: '#EDE9FE',
    baseAlpha: 0.68,
  },
  {
    bodyStart: '#F43F5E',
    bodyEnd: '#FB7185',
    finColor: '#FDBA74',
    stripeColor: '#FFE4E6',
    baseAlpha: 0.70,
  },
];

const SPORE_HUES = ['251, 191, 36', '52, 211, 153', '244, 114, 182'];

const JELLYFISH_HUES = ['244, 114, 182', '167, 139, 250', '52, 211, 153'];

export function UnderwaterCanvas({ lowFx, progressRef }: UnderwaterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (lowFx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particleCount = isMobile ? 38 : 78;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const kind: Particle['kind'] = i % 3 === 0 ? 'bubble' : i % 3 === 1 ? 'snow' : 'spore';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: kind === 'bubble' ? 1.2 + Math.random() * 2.2 : 0.9 + Math.random() * 1.6,
        vy: kind === 'bubble' ? -(0.22 + Math.random() * 0.45) : 0.08 + Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.14 + Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
        kind,
        sporeRgb: SPORE_HUES[i % SPORE_HUES.length],
      };
    });

    const fishCount = isMobile ? 11 : 22;
    const fishSchool: SchoolFish[] = Array.from({ length: fishCount }, (_, i) => ({
      x: Math.random() * width,
      y: height * (0.10 + Math.random() * 0.76),
      vx: (i % 2 === 0 ? 1 : -1) * (0.42 + Math.random() * 0.55),
      vy: (Math.random() - 0.5) * 0.12,
      size: 7 + Math.random() * 8,
      phase: Math.random() * Math.PI * 2,
      palette: FISH_PALETTES[i % FISH_PALETTES.length],
    }));

    const jellyfishes: Jellyfish[] = Array.from({ length: isMobile ? 2 : 3 }, (_, i) => ({
      x: width * (0.18 + i * 0.32),
      y: height * (0.25 + i * 0.22),
      vy: -(0.14 + Math.random() * 0.12),
      scale: 0.8 + i * 0.18,
      phase: i * 2.1,
      hue: JELLYFISH_HUES[i % JELLYFISH_HUES.length],
    }));

    const manta = {
      x: -140,
      y: height * 0.38,
      speed: 0.52,
      phase: 0,
    };

    const cursor = { x: -9999, y: -9999, lastSpawn: 0 };
    const cursorBubbles: CursorBubble[] = [];

    const onPointerMove = (e: PointerEvent) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
      const now = performance.now();
      if (!isMobile && now - cursor.lastSpawn > 55 && cursorBubbles.length < 28) {
        cursor.lastSpawn = now;
        cursorBubbles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          r: 1.4 + Math.random() * 2.2,
          vy: -(0.6 + Math.random() * 0.6),
          life: 0,
          maxLife: 48 + Math.random() * 24,
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;

    const drawFishSilhouette = (fish: SchoolFish, time: number, opacityScale: number) => {
      const dir = fish.vx >= 0 ? 1 : -1;
      const tailSwing = Math.sin(time * 0.008 + fish.phase) * fish.size * 0.36;
      const s = fish.size;
      const { bodyStart, bodyEnd, finColor, stripeColor, baseAlpha } = fish.palette;

      ctx.save();
      ctx.translate(fish.x, fish.y);
      ctx.scale(dir, 1);
      ctx.globalAlpha = opacityScale * baseAlpha;

      // Subtle dorsal fin
      ctx.fillStyle = finColor;
      ctx.beginPath();
      ctx.moveTo(s * 0.15, -s * 0.36);
      ctx.quadraticCurveTo(-s * 0.18, -s * 0.72, -s * 0.52, -s * 0.24);
      ctx.closePath();
      ctx.fill();

      // Animated forked tail fin
      ctx.beginPath();
      ctx.moveTo(-s * 0.72, 0);
      ctx.lineTo(-s * 1.4, -s * 0.44 + tailSwing * 0.6);
      ctx.lineTo(-s * 1.12, tailSwing * 0.2);
      ctx.lineTo(-s * 1.4, s * 0.44 + tailSwing * 0.6);
      ctx.closePath();
      ctx.fill();

      // Streamlined two-tone gradient body
      const bodyGrad = ctx.createLinearGradient(s, 0, -s * 0.8, 0);
      bodyGrad.addColorStop(0, bodyStart);
      bodyGrad.addColorStop(1, bodyEnd);
      ctx.fillStyle = bodyGrad;

      ctx.beginPath();
      ctx.moveTo(s, 0);
      ctx.quadraticCurveTo(s * 0.2, -s * 0.48, -s * 0.78, -s * 0.15);
      ctx.lineTo(-s * 0.78, s * 0.15);
      ctx.quadraticCurveTo(s * 0.2, s * 0.48, s, 0);
      ctx.closePath();
      ctx.fill();

      // Delicate tropical bands
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = stripeColor;
      ctx.globalAlpha = opacityScale * baseAlpha * 0.35;
      ctx.lineWidth = Math.max(1.1, s * 0.14);
      ctx.beginPath();
      ctx.arc(s * 0.28, 0, s * 0.52, -0.75, 0.75);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-s * 0.15, 0, s * 0.45, -0.75, 0.75);
      ctx.stroke();
      ctx.restore();

      // Subtle dark eye dot
      ctx.fillStyle = 'rgba(11, 15, 25, 0.45)';
      ctx.beginPath();
      ctx.arc(s * 0.56, -s * 0.08, Math.max(0.8, s * 0.09), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawMantaSilhouette = (time: number, opacityScale: number) => {
      const flap = Math.sin(time * 0.0028 + manta.phase) * 14;
      ctx.save();
      ctx.translate(manta.x, manta.y);
      ctx.globalAlpha = opacityScale * 0.24;
      ctx.fillStyle = '#14B8A6';

      ctx.beginPath();
      ctx.moveTo(56, 0);
      ctx.quadraticCurveTo(22, -16, -6, -66 + flap);
      ctx.quadraticCurveTo(-24, -22, -46, -12);
      ctx.lineTo(-96, -2 + flap * 0.25);
      ctx.lineTo(-46, 10);
      ctx.quadraticCurveTo(-24, 22, -6, 66 - flap);
      ctx.quadraticCurveTo(22, 16, 56, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawJellyfish = (jelly: Jellyfish, time: number, opacityScale: number) => {
      const pulse = Math.sin(time * 0.0032 + jelly.phase);
      const bellW = (18 + pulse * 2.5) * jelly.scale;
      const bellH = (13 - pulse * 1.8) * jelly.scale;

      ctx.save();
      ctx.translate(jelly.x, jelly.y);
      ctx.globalAlpha = opacityScale * 0.34;

      const grad = ctx.createRadialGradient(0, -bellH * 0.2, 2, 0, 0, bellW * 1.1);
      grad.addColorStop(0, `rgba(${jelly.hue}, 0.65)`);
      grad.addColorStop(1, `rgba(${jelly.hue}, 0.06)`);
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.arc(0, 0, bellW, Math.PI, 0, false);
      ctx.quadraticCurveTo(bellW * 0.6, bellH * 0.45, 0, bellH * 0.28);
      ctx.quadraticCurveTo(-bellW * 0.6, bellH * 0.45, -bellW, 0);
      ctx.fill();

      ctx.strokeStyle = `rgba(${jelly.hue}, 0.42)`;
      ctx.lineWidth = 1;
      for (let t = -2; t <= 2; t++) {
        const tx = t * (bellW * 0.32);
        ctx.beginPath();
        ctx.moveTo(tx, bellH * 0.22);
        const sway = Math.sin(time * 0.003 + jelly.phase + t) * 6;
        ctx.quadraticCurveTo(tx + sway, bellH * 1.4, tx - sway * 0.6, bellH * 2.4);
        ctx.stroke();
      }
      ctx.restore();
    };

    const frame = (time: number) => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        const p = progressRef.current;

        // 1. Stratified particles (bubbles near top, marine snow mid, warm/emerald/coral spores deep)
        for (const pt of particles) {
          pt.x += pt.vx + Math.sin(time * 0.001 + pt.phase) * 0.09;
          pt.y += pt.vy;

          if (pt.y < -12) pt.y = height + 12;
          if (pt.y > height + 12) pt.y = -12;
          if (pt.x < -12) pt.x = width + 12;
          if (pt.x > width + 12) pt.x = -12;

          if (pt.kind === 'bubble') {
            const visibility = Math.max(0.18, 1 - p * 0.78);
            ctx.strokeStyle = `rgba(254, 243, 199, ${pt.alpha * visibility})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
            ctx.stroke();
          } else if (pt.kind === 'spore') {
            const sporeVisibility = Math.min(1, Math.max(0.14, (p - 0.28) * 1.45));
            const pulse = 0.55 + 0.45 * Math.sin(time * 0.003 + pt.phase);
            ctx.fillStyle = `rgba(${pt.sporeRgb}, ${pt.alpha * sporeVisibility * pulse})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.r * 1.2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(214, 211, 209, ${pt.alpha * 0.48})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 2. Colorful reef & deep-water fish visible across the full descent (0m -> 3000m)
        const fishLayerOpacity = Math.max(0.45, 0.78 - p * 0.28);
        for (const fish of fishSchool) {
          const dx = fish.x - cursor.x;
          const dy = fish.y - cursor.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 16000 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            fish.x += (dx / dist) * 1.15;
            fish.y += (dy / dist) * 1.15;
          }
          fish.x += fish.vx;
          fish.y += fish.vy + Math.sin(time * 0.0018 + fish.phase) * 0.16;

          if (fish.x > width + 45) fish.x = -45;
          if (fish.x < -45) fish.x = width + 45;
          if (fish.y < 60) fish.y = height - 80;
          if (fish.y > height - 60) fish.y = 80;

          drawFishSilhouette(fish, time, fishLayerOpacity);
        }

        // 3. Mid-Ocean Manta Ray & Bioluminescent Jellyfish (0.18 -> 0.95 scroll progress)
        const midOpacity =
          p < 0.18 ? 0 : p < 0.32 ? (p - 0.18) / 0.14 : p > 0.82 ? Math.max(0, (0.95 - p) / 0.13) : 1;

        if (midOpacity > 0.02) {
          manta.x += manta.speed;
          manta.y += Math.sin(time * 0.001) * 0.18;
          if (manta.x > width + 180) {
            manta.x = -180;
            manta.y = height * (0.25 + Math.random() * 0.45);
          }
          drawMantaSilhouette(time, midOpacity);

          for (const jelly of jellyfishes) {
            jelly.y += jelly.vy;
            jelly.x += Math.sin(time * 0.0008 + jelly.phase) * 0.22;
            if (jelly.y < -80) {
              jelly.y = height + 80;
            }
            drawJellyfish(jelly, time, midOpacity);
          }
        }

        // 4. Cursor hydrodynamic micro-bubbles
        for (let i = cursorBubbles.length - 1; i >= 0; i--) {
          const b = cursorBubbles[i];
          b.life += 1;
          b.y += b.vy;
          b.x += Math.sin(b.life * 0.2) * 0.3;
          const alpha = (1 - b.life / b.maxLife) * 0.38;
          ctx.strokeStyle = `rgba(253, 230, 138, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.stroke();
          if (b.life >= b.maxLife) {
            cursorBubbles.splice(i, 1);
          }
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [lowFx, progressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
}
