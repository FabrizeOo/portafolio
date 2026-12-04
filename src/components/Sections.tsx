// Habilidades y certificados (componentes de servidor).
import { certificates, skills } from '@/content';

export function Skills() {
  return (
    <section id="habilidades" className="border-t border-line bg-ink-2/40" aria-labelledby="skills-title">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36">
        <h2 id="skills-title" className="section-title" data-reveal>
          {skills.title}
        </h2>
        <dl className="mt-14 border-t border-line">
          {skills.groups.map((g) => (
            <div key={g.name} className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8" data-reveal>
              <dt className="font-display text-xl font-semibold tracking-[-0.02em] md:col-span-3">{g.name}</dt>
              <dd className="md:col-span-6">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[1.05rem] text-paper">
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </dd>
              <dd className="text-sm text-paper-faint md:col-span-3 md:text-right">
                <span className="sr-only">Usado en: </span>
                {g.where}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section id="certificados" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36" aria-labelledby="certs-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="certs-title" className="section-title lg:sticky lg:top-32" data-reveal>
            {certificates.title}
          </h2>
        </div>
        <ul className="border-t border-line lg:col-span-8">
          {certificates.items.map((c) => (
            <li key={c.name} className="cert group relative border-b border-line" data-reveal>
              <div className="relative flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <p className="font-display text-lg font-medium tracking-[-0.02em] transition-colors duration-200 group-hover:text-accent">{c.name}</p>
                  {c.note && <p className="mt-1 text-sm text-paper-dim">{c.note}</p>}
                </div>
                <p className="shrink-0 text-sm text-paper-faint">{c.org}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
