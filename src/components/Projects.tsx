'use client';
// Proyectos como casos breves: qué es, qué hice yo, con qué y dónde verlo.
// La captura se abre como una ventana al entrar en pantalla: el recorte se expande con el scroll
// y la imagen se asienta dentro del marco. Con movimiento reducido, todo queda visible desde el inicio.
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, projectsIntro, type Project } from '@/content';
import { clamp, easeOutCubic, onFrame, range } from '@/lib/scroll';
import { GithubIcon } from './icons';

const host = (url: string) => new URL(url).host.replace(/^www\./, '');

function Case({ p, i }: { p: Project; i: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const flip = i % 2 === 1;

  useEffect(() => {
    const f = frame.current;
    const im = img.current;
    if (!f || !im || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let last = -1;
    return onFrame(() => {
      const r = f.getBoundingClientRect();
      const vh = innerHeight;
      if (r.bottom < -100 || r.top > vh + 100) return;
      // 0 cuando el marco asoma por abajo, 1 cuando su centro llega a 60 % de la pantalla.
      const t = easeOutCubic(range(vh - r.top, 0, vh * 0.4 + r.height * 0.5));
      if (Math.abs(t - last) < 0.0005) return;
      last = t;
      const side = (1 - t) * 7;
      const v = (1 - t) * 14;
      f.style.clipPath = `inset(${v}% ${side}% ${v}% ${side}% round ${28 - t * 8}px)`;
      im.style.transform = `scale(${1 + (1 - t) * 0.12}) translate3d(0, ${clamp((r.top + r.height / 2 - vh / 2) / vh) * -18}px, 0)`;
    });
  }, []);

  return (
    <article className="grid items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-14" aria-labelledby={`p-${p.slug}`}>
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div ref={frame} className="overflow-hidden rounded-[20px] border border-line bg-ink-2 will-change-[clip-path]">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-paper/15" />
              <span className="size-2.5 rounded-full bg-paper/15" />
              <span className="size-2.5 rounded-full bg-paper/15" />
            </span>
            <span className="truncate rounded-md bg-paper/[0.05] px-3 py-1 font-mono text-xs text-paper-faint">{p.live ? host(p.live) : p.title}</span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <div ref={img} className="absolute inset-0 origin-center">
              <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover object-top" />
            </div>
          </div>
        </div>
      </div>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="text-sm text-paper-faint" data-reveal>
          {p.kind} · {p.year}
        </p>
        <h3 id={`p-${p.slug}`} className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-none tracking-[-0.035em]" data-reveal>
          {p.title}
        </h3>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-paper" data-reveal>
          {p.summary}
        </p>
        <h4 className="mt-7 text-sm font-medium text-paper-faint" data-reveal>
          Qué hice
        </h4>
        <ul className="mt-3 space-y-2.5" data-reveal>
          {p.did.map((d) => (
            <li key={d} className="flex gap-3 text-[0.98rem] leading-relaxed text-paper-dim">
              <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tecnologías" data-reveal>
          {p.stack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2" data-reveal>
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-11 !px-5 text-sm">
              Ver el sitio <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">de {p.title} (abre en otra pestaña)</span>
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-11 !px-5 text-sm">
              <GithubIcon className="size-4" /> Código
              <span className="sr-only">de {p.title} en GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="proyectos" className="border-t border-line" aria-labelledby="projects-title">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="projects-title" className="section-title" data-reveal>
            {projectsIntro.title}
          </h2>
          <p className="max-w-sm text-paper-dim" data-reveal>
            {projectsIntro.sub}
          </p>
        </div>
        <div className="mt-16 space-y-28 md:mt-24 md:space-y-40">
          {projects.map((p, i) => (
            <Case key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
