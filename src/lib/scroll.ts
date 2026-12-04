'use client';
// Un solo bucle requestAnimationFrame para toda la página.
// Lenis avanza primero; luego cada sección lee su progreso y escribe estilos directo al DOM.
import Lenis from 'lenis';

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Dónde cae v entre a y b, de 0 a 1. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const smoothstep = (t: number) => t * t * (3 - 2 * t);
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/** Progreso de una sección alta con hijo sticky: 0 al fijarse, 1 al soltarse. */
export function pinProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect, vh };
}

type Frame = (time: number) => void;
const subscribers = new Set<Frame>();
let lenis: Lenis | null = null;
let running = false;

export function startScroll() {
  if (running) return () => {};
  running = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9, anchors: { duration: 1.4 } });

  let raf = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    subscribers.forEach((fn) => fn(time));
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
    running = false;
  };
}

export function onFrame(fn: Frame) {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

/** Ejecuta render(p) para una sección fijada, solo si está en pantalla y su progreso cambió. */
export function drive(section: HTMLElement, render: (p: number, rect: DOMRect, vh: number) => void) {
  let last = -1;
  let lastW = 0;
  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) return;
    const w = window.innerWidth;
    if (Math.abs(p - last) < 0.00005 && w === lastW) return;
    last = p;
    lastW = w;
    render(p, rect, vh);
  });
}

/** Lleva el scroll a una posición o elemento, con Lenis si está activo. */
export function scrollToTarget(target: string | number | HTMLElement, opts: { immediate?: boolean } = {}) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (el == null) return;
  if (lenis) {
    lenis.scrollTo(el, { duration: opts.immediate ? 0 : 1.4, immediate: opts.immediate, offset: 0 });
    return;
  }
  if (typeof el === 'number') window.scrollTo({ top: el });
  else el.scrollIntoView();
}

/** Muestra [data-reveal] la primera vez que entran en pantalla. */
export function watchReveals(root: ParentNode & Node = document) {
  const all = () => root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (!('IntersectionObserver' in window)) {
    all().forEach((el) => el.classList.add('is-in'));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  const watch = () => all().forEach((el) => io.observe(el));
  watch();
  const mo = new MutationObserver(watch);
  mo.observe(root === document ? document.body : root, { childList: true, subtree: true });
  return () => {
    mo.disconnect();
    io.disconnect();
  };
}
