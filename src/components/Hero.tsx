import { ArrowDown } from 'lucide-react';
import { hero, site, whatsappHref } from '@/content';
import type { GithubStats } from '@/lib/github';
import ContourField from './ContourField';
import LimaClock from './LimaClock';
import { WhatsappIcon } from './icons';

export default function Hero({ stats }: { stats: GithubStats }) {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      <ContourField className="absolute inset-0 -z-10 size-full bg-ink" />
      {/* Delantal: funde el mapa con el fondo de la siguiente sección */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14">
        <p className="rise mb-8 inline-flex w-fit items-center gap-3 rounded-full border border-line bg-ink/50 py-2 pl-3 pr-4 text-sm text-paper-dim backdrop-blur-md" style={{ '--d': 0 } as React.CSSProperties}>
          <span className="status-dot" aria-hidden="true" />
          {hero.status}
        </p>

        <h1 id="hero-title" className="display text-[clamp(3rem,10.5vw,10rem)]">
          <span className="rise block" style={{ '--d': 80 } as React.CSSProperties}>
            {hero.titleA}
          </span>
          <span className="rise block" style={{ '--d': 180 } as React.CSSProperties}>
            {hero.titleB} <span className="serif-word text-accent">{hero.titleWord}</span>
            <span className="text-accent">.</span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <p className="rise max-w-xl text-[1.05rem] leading-relaxed text-paper-dim md:col-span-6 md:text-lg" style={{ '--d': 320 } as React.CSSProperties}>
            {hero.sub}
          </p>
          <div className="rise flex flex-wrap gap-3 md:col-span-6 md:justify-end" style={{ '--d': 420 } as React.CSSProperties}>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsappIcon className="size-[18px]" />
              {hero.ctaPrimary}
            </a>
            <a href="#proyectos" className="btn btn-ghost">
              {hero.ctaSecondary}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <dl className="hud mt-12 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 text-paper-faint md:mt-16 md:flex md:justify-between">
          <div className="flex gap-2">
            <dt>Base</dt>
            <dd className="text-paper-dim">{site.location.city}</dd>
          </div>
          <div className="hidden gap-2 md:flex">
            <dt className="sr-only">Coordenadas</dt>
            <dd>{site.location.coords}</dd>
          </div>
          <div className="flex gap-2">
            <dt>Hora local</dt>
            <dd className="text-paper-dim">
              <LimaClock />
            </dd>
          </div>
          <div className="flex gap-2">
            <dt>Repos públicos</dt>
            <dd className="tabular text-paper-dim">{stats.publicRepos}</dd>
          </div>
          <div className="flex gap-2">
            <dt>Demos en vivo</dt>
            <dd className="tabular text-paper-dim">{stats.withDemo}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
