import { useEffect, useRef, useState } from 'react';

interface OceanBackdropProps {
  lowFx: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Lightweight procedural surface caustic interference shader
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;

  float causticPattern(vec2 uv, float t) {
    vec2 p = mod(uv * 6.2831853, 6.2831853) - 250.0;
    vec2 i = vec2(p);
    float c = 1.0;
    float inten = 0.005;
    for (int n = 0; n < 4; n++) {
      float time = t * (1.0 - (3.5 / float(n + 1)));
      i = p + vec2(
        cos(time - i.x) + sin(time + i.y),
        sin(time - i.y) + cos(time + i.x)
      );
      c += 1.0 / length(vec2(
        p.x / (sin(i.x + time) / inten),
        p.y / (cos(i.y + time) / inten)
      ));
    }
    c /= 4.0;
    c = 1.17 - pow(c, 1.4);
    return pow(abs(c), 7.0);
  }

  void main() {
    vec2 uv = v_uv;
    uv.x *= u_resolution.x / max(u_resolution.y, 1.0);
    float c = causticPattern(uv * 0.72, u_time * 0.35);
    float fadeY = smoothstep(0.0, 0.85, v_uv.y);
    float intensity = clamp(c, 0.0, 1.0) * fadeY * 0.22;
    vec3 col = vec3(0.45, 0.86, 1.0) * intensity;
    gl_FragColor = vec4(col, intensity);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function OceanBackdrop({ lowFx }: OceanBackdropProps) {
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    if (lowFx) {
      setWebglReady(false);
      return;
    }

    const canvas = glCanvasRef.current;
    if (!canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
      gl = null;
    }

    if (!gl) {
      setWebglReady(false);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglReady(false);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');

    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resize = () => {
      if (!canvas || !gl) return;
      const scale = 0.5;
      canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * 0.65 * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    setWebglReady(true);

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      if (!gl) return;
      if (!document.hidden) {
        gl.useProgram(program);
        gl.uniform1f(timeLoc, (now - start) / 1000);
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl?.deleteBuffer(buffer);
      gl?.deleteProgram(program);
      gl?.deleteShader(vs);
      gl?.deleteShader(fs);
    };
  }, [lowFx]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, var(--ocean-top) 0%, var(--ocean-mid) 52%, var(--ocean-bottom) 100%)',
      }}
    >
      {/* WebGL surface caustics (fades automatically via --ray-opacity as user dives) */}
      <canvas
        ref={glCanvasRef}
        className="absolute inset-x-0 top-0 h-[65vh] w-full mix-blend-screen transition-opacity duration-300"
        style={{
          opacity: lowFx || !webglReady ? 0 : 'calc(var(--ray-opacity) * 0.85)',
        }}
      />

      {/* CSS/SVG fallback caustics & volumetric sun shafts */}
      <div
        className="absolute inset-x-0 top-0 h-[85vh] overflow-hidden"
        style={{ opacity: 'var(--ray-opacity)' }}
      >
        {!webglReady && (
          <div
            className="absolute inset-x-0 top-0 h-[50vh]"
            style={{
              background:
                'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(125, 211, 252, 0.24), transparent 72%)',
            }}
          />
        )}
        <div
          className="absolute -top-24 left-[8%] h-[110%] w-40 -rotate-12 blur-2xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(186, 230, 253, 0.16) 0%, rgba(56, 189, 248, 0.04) 55%, transparent 100%)',
          }}
        />
        <div
          className="absolute -top-24 left-[36%] h-[115%] w-56 -rotate-[8deg] blur-3xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(125, 211, 252, 0.13) 0%, rgba(34, 211, 238, 0.03) 60%, transparent 100%)',
          }}
        />
        <div
          className="hidden md:block absolute -top-20 right-[16%] h-[105%] w-44 -rotate-[14deg] blur-2xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(186, 230, 253, 0.12) 0%, rgba(56, 189, 248, 0.02) 52%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle sonar vignette in deep ocean */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 45%, rgba(1, 5, 12, 0.48) 100%)',
        }}
      />
    </div>
  );
}
