import { FileDown } from 'lucide-react';
import { contact, hero, site, whatsappHref } from '@/content';
import ContourField from './ContourField';
import LimaClock from './LimaClock';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './icons';

const d = (ms: number) => ({ '--d': ms }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      <ContourField className="absolute inset-0 -z-10 size-full bg-ink" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14">
        <p className="fade-in mb-8 inline-flex w-fit items-center gap-3 rounded-full border border-line bg-ink/60 py-2 pl-3 pr-4 text-sm text-paper-dim backdrop-blur-md" style={d(0)}>
          <span className="status-dot" aria-hidden="true" />
          {hero.status}
        </p>

        {/* Cada línea del nombre sube desde detrás de su borde */}
        <h1 id="hero-title" className="display text-[clamp(3.4rem,12vw,11rem)]">
          <span className="mask-line">
            <span className="mask-in" style={d(60)}>
              Fabrizio
            </span>
          </span>
          <span className="mask-line">
            <span className="mask-in" style={d(160)}>
              León<span className="text-accent">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="fade-in font-display text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-[-0.02em] text-paper" style={d(320)}>
              {hero.role}
            </p>
            <p className="fade-in mt-3 max-w-xl text-[1.05rem] leading-relaxed text-paper-dim md:text-lg" style={d(380)}>
              {hero.sub}
            </p>
          </div>
          <div className="fade-in flex flex-wrap gap-3 md:col-span-5 md:justify-end" style={d(460)}>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsappIcon className="size-[18px]" />
              {hero.ctaPrimary}
            </a>
            <a href={contact.cv} target="_blank" rel="noopener" className="btn btn-ghost">
              <FileDown className="size-4" aria-hidden="true" />
              {hero.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="fade-in mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line pt-5 md:mt-16" style={d(560)}>
          <p className="text-sm text-paper-faint">
            {site.city} · <LimaClock /> hora local
          </p>
          <ul className="flex items-center gap-1">
            <li>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="LinkedIn de Fabrizio León">
                <LinkedinIcon className="size-[18px]" />
              </a>
            </li>
            <li>
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="GitHub de Fabrizio León">
                <GithubIcon className="size-[18px]" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
