import { about, education } from '@/content';

export default function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-36" aria-labelledby="about-title">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <h2 id="about-title" className="section-title lg:col-span-4" data-reveal>
          {about.title}
        </h2>
        <div className="lg:col-span-8">
          <div className="max-w-[62ch] space-y-5 text-[1.1rem] leading-relaxed text-paper-dim md:text-[1.2rem]">
            {about.body.map((p, i) => (
              <p key={i} data-reveal className={i === 0 ? 'text-paper' : undefined}>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div data-reveal>
              <h3 className="text-sm font-medium text-paper-faint">Puestos que busco</h3>
              <ol className="mt-4 divide-y divide-line border-y border-line">
                {about.looking.map((l, i) => (
                  <li key={l.role} className="flex items-baseline justify-between gap-4 py-4">
                    <span className={`font-display text-lg font-semibold tracking-[-0.02em] ${i === 0 ? 'text-accent' : 'text-paper'}`}>{l.role}</span>
                    <span className="text-right text-sm text-paper-faint">{l.note}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div data-reveal>
              <h3 className="text-sm font-medium text-paper-faint">Estudios</h3>
              <div className="mt-4 border-y border-line py-4">
                <p className="font-display text-lg font-semibold tracking-[-0.02em]">{education.degree}</p>
                <p className="mt-1 text-paper-dim">{education.school}</p>
                <p className="mt-3 text-sm text-paper-faint">{education.period}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
