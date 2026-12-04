'use client';
// Curvas de nivel animadas en WebGL2: un mapa topográfico que respira y se eleva bajo el puntero.
// Se pausa fuera de pantalla, dibuja un solo cuadro con movimiento reducido y sobrevive a la pérdida de contexto.
import { useEffect, useRef } from 'react';

const VERT = `#version 300 es
in vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerAmt;
uniform vec3 uInk;
uniform vec3 uLine;
uniform vec3 uAccent;
uniform float uDensity;
out vec4 o;

vec2 hash(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash(i), f), dot(hash(i + vec2(1,0)), f - vec2(1,0)), u.x),
             mix(dot(hash(i + vec2(0,1)), f - vec2(0,1)), dot(hash(i + vec2(1,1)), f - vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = r * p * 2.03; a *= 0.5; }
  return v;
}
float grain(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y) * 1.6;
  float t = uTime * 0.035;

  float h = fbm(p + vec2(t, -t * 0.6)) + 0.5 * fbm(p * 0.5 - vec2(t * 0.4, t));
  // El puntero levanta el terreno como un cerro.
  vec2 m = vec2(uPointer.x * aspect, uPointer.y) * 1.6;
  float d = length(p - m);
  float hill = exp(-d * d * 3.2) * 0.55 * uPointerAmt;
  h += hill;

  float k = h * uDensity;
  float f = fract(k);
  float w = fwidth(k);
  float line = 1.0 - smoothstep(0.0, w * 1.4, min(f, 1.0 - f));
  // Cada quinta curva es una curva maestra, más marcada.
  float kk = k / 5.0;
  float ff = fract(kk);
  float ww = fwidth(kk);
  float major = 1.0 - smoothstep(0.0, ww * 1.6, min(ff, 1.0 - ff));

  // Viñeta: las curvas se desvanecen hacia abajo y a la izquierda, donde va el texto.
  float vig = smoothstep(0.0, 0.85, uv.x * 0.7 + uv.y * 0.6);
  float near = exp(-d * d * 2.2) * uPointerAmt;

  vec3 col = uInk;
  col = mix(col, uLine, line * 0.12 * vig);
  col = mix(col, uLine, major * 0.16 * vig);
  col = mix(col, uAccent, (line * 0.55 + major * 0.35) * near);
  col += (grain(gl_FragCoord.xy + uTime) - 0.5) * 0.025;
  o = vec4(col, 1.0);
}`;

const hex = (h: string) => {
  const n = parseInt(h.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
};

type Props = { className?: string; ink?: string; line?: string; accent?: string; density?: number };

export default function ContourField({
  className,
  ink = '#07080b',
  line = '#ece6dc',
  accent = '#ff8a3d',
  density = 14,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = matchMedia('(hover: none)').matches;
    let gl: WebGL2RenderingContext | null = null;
    let prog: WebGLProgram | null = null;
    let raf = 0;
    let visible = true;
    let disposed = false;
    const start = performance.now();
    const pointer = { x: 0.72, y: 0.55, tx: 0.72, ty: 0.55, amt: coarse ? 0.6 : 0.35, tamt: coarse ? 0.6 : 0.35 };
    let uniforms: Record<string, WebGLUniformLocation | null> = {};

    const compile = (type: number, src: string) => {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) throw new Error(gl!.getShaderInfoLog(s) ?? 'shader');
      return s;
    };

    const init = () => {
      gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
      if (!gl) return false;
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'a');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      uniforms = Object.fromEntries(
        ['uRes', 'uTime', 'uPointer', 'uPointerAmt', 'uInk', 'uLine', 'uAccent', 'uDensity'].map((n) => [n, gl!.getUniformLocation(prog!, n)]),
      );
      gl.uniform3fv(uniforms.uInk, hex(ink));
      gl.uniform3fv(uniforms.uLine, hex(line));
      gl.uniform3fv(uniforms.uAccent, hex(accent));
      gl.uniform1f(uniforms.uDensity, density);
      resize();
      return true;
    };

    const resize = () => {
      if (!gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uniforms.uRes, w, h);
    };

    const draw = (now: number) => {
      if (!gl || gl.isContextLost()) return;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.amt += (pointer.tamt - pointer.amt) * 0.05;
      gl.uniform1f(uniforms.uTime, reduced ? 12 : (now - start) / 1000 + 12);
      gl.uniform2f(uniforms.uPointer, pointer.x, pointer.y);
      gl.uniform1f(uniforms.uPointerAmt, pointer.amt);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      draw(now);
      if (!reduced && visible && !disposed) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left) / r.width;
      pointer.ty = 1 - (e.clientY - r.top) / r.height;
      pointer.tamt = 1;
    };
    const onLeave = () => (pointer.tamt = 0.35);

    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
    };
    const onRestored = () => {
      if (init()) raf = requestAnimationFrame(loop);
    };

    try {
      if (!init()) return;
    } catch {
      return; // Sin WebGL2: el canvas queda con el color de fondo del CSS.
    }
    canvas.dataset.ready = 'true';

    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !reduced) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);
    if (!coarse) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
    }
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
    };
  }, [ink, line, accent, density]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
