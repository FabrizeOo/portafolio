'use client';
// Carrusel lateral fijado: el scroll vertical desliza las tarjetas. La más cercana a la línea de foco
// queda nítida; el resto se atenúa por distancia, y cada captura se desplaza dentro de su marco.
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, projectsIntro } from '@/content';
import { clamp, drive, pinProgress, range, scrollToTarget } from '@/lib/scroll';
import { GithubIcon } from './icons';

const WINDOW: [number, number] = [0.05, 0.95];

export default function ProjectsReel() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const now = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = section.current;
    const tr = track.current;
    if (!el || !tr) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = [...tr.querySelectorAll<HTMLElement>('[data-card]')];
    const imgs = cards.map((c) => c.querySelector<HTMLElement>('[data-img]'));
    let travel = 0;
    const measure = () => {
      const vw = innerWidth;
      travel = Math.max(0, tr.offsetLeft + tr.scrollWidth - vw * (vw < 768 ? 1 : 0.96));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(tr);
    let shown = -1;

    const stop = drive(el, (p) => {
      const vw = innerWidth;
      const focus = vw < 768 ? 0.5 : 0.6;
      const k = range(p, ...WINDOW);
      tr.style.transform = `translate3d(${-k * travel}px, 0, 0)`;
      let nearest = 0;
      let best = Infinity;
      const rects = cards.map((c) => c.getBoundingClientRect()); // leer todo, luego escribir
      rects.forEach((r, i) => {
        const off = (r.left + r.width / 2 - vw * focus) / vw;
        const a = clamp(Math.abs(off) * 1.5);
        cards[i].style.transform = `scale(${1 - a * 0.06})`;
        const img = imgs[i];
        if (img) {
          // Solo la captura se atenúa; el texto conserva su contraste.
          img.style.opacity = String(1 - a * 0.55);
          if (!reduced) img.style.transform = `translate3d(${off * -50}px, 0, 0) scale(1.12)`;
        }
        if (Math.abs(off) < best) {
          best = Math.abs(off);
          nearest = i;
        }
      });
      if (bar.current) bar.current.style.transform = `scaleX(${k})`;
      if (nearest !== shown && now.current) {
        shown = nearest;
        now.current.textContent = String(nearest + 1).padStart(2, '0');
      }
    });

    // Teclado: al enfocar un enlace de una tarjeta fuera de vista, llevar el scroll hasta ella.
    const onFocus = (e: FocusEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('[data-card]');
      if (!card) return;
      const i = cards.indexOf(card);
      const { rect, vh } = pinProgress(el);
      const top = window.scrollY + rect.top;
      const span = rect.height - vh;
      const vw = innerWidth;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2 + tr.offsetLeft;
      const wanted = clamp((cardCenter - vw * (vw < 768 ? 0.5 : 0.6)) / Math.max(1, travel));
      const p = WINDOW[0] + wanted * (WINDOW[1] - WINDOW[0]);
      if (i >= 0) scrollToTarget(top + p * span, { immediate: true });
    };
    tr.addEventListener('focusin', onFocus);

    return () => {
      stop();
      ro.disconnect();
      tr.removeEventListener('focusin', onFocus);
    };
  }, []);

  return (
    <section ref={section} id="proyectos" className="stage" style={{ height: `${120 + projects.length * 75}svh` }} aria-labelledby="projects-title">
      <div className="stage__pin flex flex-col justify-center md:flex-row md:items-center md:justify-start">
        <div className="relative z-10 shrink-0 px-5 pt-20 md:flex md:w-[34vw] md:max-w-[520px] md:flex-col md:justify-center md:self-stretch md:bg-ink md:pl-10 md:pr-10 md:pt-0 md:after:pointer-events-none md:after:absolute md:after:inset-y-0 md:after:left-full md:after:w-20 md:after:bg-gradient-to-r md:after:from-ink md:after:to-transparent md:after:content-[''] xl:pl-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
          <p className="eyebrow">{projectsIntro.eyebrow}</p>
          <h2 id="projects-title" className="section-title mt-4">
            {projectsIntro.title} <span className="serif-word text-accent">{projectsIntro.titleWord}</span>
          </h2>
          <p className="mt-5 hidden max-w-sm leading-relaxed text-paper-dim md:block">{projectsIntro.sub}</p>
          <p className="hud mt-6 flex items-center gap-3 text-paper-faint md:mt-10" aria-hidden="true">
            <span ref={now} className="text-paper">
              01
            </span>
            / {String(projects.length).padStart(2, '0')}
            <span className="relative inline-block h-px w-28 bg-paper/15">
              <span ref={bar} className="absolute inset-0 origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
            </span>
          </p>
        </div>

        <ol ref={track} className="mt-6 flex gap-5 pl-5 will-change-transform md:mt-0 md:gap-7 md:pl-0" aria-label="Proyectos destacados">
          {projects.map((p, i) => (
            <li key={p.slug} data-card className="w-[84vw] shrink-0 origin-bottom sm:w-[min(62vw,520px)] lg:w-[min(42vw,600px)]">
              <article className="card flex h-full flex-col overflow-hidden !rounded-[24px]">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink-3">
                  <div data-img className="absolute inset-0" style={{ transform: 'scale(1.12)' }}>
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(max-width: 768px) 84vw, (max-width: 1024px) 62vw, 600px"
                      className="object-cover object-top"
                      priority={i < 2}
                    />
                  </div>
                  <span className="hud absolute left-3 top-3 rounded-[4px] bg-ink/80 px-2 py-1 text-paper-dim backdrop-blur-sm">
                    {String(i + 1).padStart(2, '0')} · {p.year}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-7">
                  <p className="hud text-accent">{p.kind}</p>
                  <h3 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-none tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-paper-dim">{p.summary}</p>
                  <p className="mt-2 hidden text-[0.9rem] leading-relaxed text-paper-faint sm:block">{p.proof}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologías">
                    {p.stack.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-11 !px-4 text-sm">
                        Ver demo <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">de {p.title} (abre en otra pestaña)</span>
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-11 !px-4 text-sm">
                        <GithubIcon className="size-4" /> Código
                        <span className="sr-only">de {p.title} en GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
          <li className="w-5 shrink-0 md:w-10" aria-hidden="true" />
        </ol>
      </div>
    </section>
  );
}
