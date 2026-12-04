// Secciones estáticas (componentes de servidor): más proyectos, stack con datos reales de GitHub y formación.
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { contact, education, moreProjects, stack } from '@/content';
import type { GithubStats } from '@/lib/github';
import { GithubIcon } from './icons';

const i = (n: number) => ({ '--i': n }) as React.CSSProperties;

export function MoreProjects() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36" aria-labelledby="more-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow" data-reveal>
            Más en GitHub
          </p>
          <h2 id="more-title" className="section-title mt-4" data-reveal style={i(1)}>
            Back-end, datos y <span className="serif-word text-accent">escritorio</span>
          </h2>
        </div>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" data-reveal style={i(2)}>
          <GithubIcon className="size-4" /> github.com/{contact.githubUser}
        </a>
      </div>

      <ul className="mt-12 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p, n) => (
          <li key={p.title} className="group relative flex flex-col bg-ink p-6 transition-colors hover:bg-ink-2 md:p-8" data-reveal style={i(n)}>
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:content-['']">
                  {p.title}
                  <span className="sr-only"> (repositorio en GitHub)</span>
                </a>
              </h3>
              <ArrowUpRight
                className="size-5 shrink-0 text-paper-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-paper-dim">{p.body}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
              {p.stack.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

const LANG_COLORS = ['#ff8a3d', '#ece6dc', '#c9b8a3', '#a9a49b', '#857f77', '#5f5b56', '#3e3c39'];

export function Stack({ stats }: { stats: GithubStats }) {
  return (
    <section id="stack" className="border-y border-line bg-ink-2/40" aria-labelledby="stack-title">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
        <p className="eyebrow" data-reveal>
          {stack.eyebrow}
        </p>
        <h2 id="stack-title" className="section-title mt-4 max-w-3xl" data-reveal style={i(1)}>
          {stack.title} <span className="serif-word text-accent">{stack.titleWord}</span>
        </h2>

        {/* Números con unidad, sacados del CV y de los repos */}
        <dl className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {stack.numbers.map((n, k) => (
            <div key={n.label} className="bg-ink p-6 md:p-8" data-reveal style={i(k)}>
              <dt className="sr-only">{n.label}</dt>
              <dd className="display tabular text-[clamp(2rem,3.6vw,3.25rem)] text-paper">{n.value}</dd>
              <dd className="mt-3 text-sm leading-snug text-paper-dim">{n.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {stack.groups.map((g, k) => (
                <div key={g.name} data-reveal style={i(k)}>
                  <h3 className="hud border-b border-line pb-3 text-paper-faint">{g.name}</h3>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[1.02rem] text-paper">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card p-6 md:p-8" data-reveal style={i(2)}>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">Lo que dice mi GitHub</h3>
                <span className="hud flex items-center gap-2 text-paper-faint">
                  <span className={`size-1.5 rounded-full ${stats.source === 'live' ? 'bg-accent' : 'bg-paper-faint'}`} aria-hidden="true" />
                  {stats.source === 'live' ? 'En vivo' : 'Instantánea'}
                </span>
              </div>
              <p className="mt-2 text-sm text-paper-dim">
                Código por lenguaje en mis {stats.publicRepos} repositorios públicos, leído de la API de GitHub.
              </p>

              <div className="lang-bar mt-6 flex h-3 overflow-hidden rounded-full bg-paper/5" data-reveal role="img" aria-label={stats.languages.map((l) => `${l.name} ${l.share}%`).join(', ')}>
                {stats.languages.map((l, k) => (
                  <span key={l.name} className="lang-seg h-full" style={{ width: `${l.share}%`, background: LANG_COLORS[k % LANG_COLORS.length], ...i(k) }} />
                ))}
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {stats.languages.map((l, k) => (
                  <li key={l.name} className="flex items-center gap-2.5">
                    <span className="size-2.5 shrink-0 rounded-[3px]" style={{ background: LANG_COLORS[k % LANG_COLORS.length] }} aria-hidden="true" />
                    <span className="text-paper">{l.name}</span>
                    <span className="tabular ml-auto text-paper-faint">{l.share}%</span>
                  </li>
                ))}
              </ul>

              <h4 className="hud mt-8 border-t border-line pt-5 text-paper-faint">Último push</h4>
              <ul className="mt-3 space-y-1">
                {stats.latest.map((r) => (
                  <li key={r.name}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-10 items-center gap-3 rounded-lg text-sm text-paper-dim transition-colors hover:text-paper"
                    >
                      <span className="truncate font-mono">{r.name}</span>
                      <span className="hud ml-auto shrink-0 text-paper-faint">
                        {new Date(`${r.updated}T12:00:00`).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}
                      </span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-paper-faint group-hover:text-accent" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="formacion" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36" aria-labelledby="edu-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow" data-reveal>
            {education.eyebrow}
          </p>
          <div className="card mt-6 p-7 md:p-9" data-reveal style={i(1)}>
            <GraduationCap className="size-7 text-accent" aria-hidden="true" />
            <h2 id="edu-title" className="mt-6 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {education.degree}
            </h2>
            <p className="mt-3 text-paper-dim">{education.school}</p>
            <p className="hud mt-6 text-paper-faint">{education.period}</p>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-14">
          <h3 className="hud text-paper-faint" data-reveal>
            Certificaciones
          </h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {education.certs.map((c, k) => (
              <li key={c.name} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6" data-reveal style={i(k)}>
                <span className="font-display text-lg font-medium tracking-[-0.02em]">{c.name}</span>
                <span className="text-sm text-paper-faint">{c.org}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
