import { about } from '@/content';
import Terminal from './Terminal';

export default function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40" aria-labelledby="about-title">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="eyebrow" data-reveal>
            {about.eyebrow}
          </p>
          <h2 id="about-title" className="section-title mt-5" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {about.title} <span className="serif-word text-accent">{about.titleWord}</span>
          </h2>
          <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-paper-dim">
            {about.body.map((p, i) => (
              <p key={i} data-reveal style={{ '--i': i + 2 } as React.CSSProperties}>
                {p}
              </p>
            ))}
          </div>
          <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2">
            {about.facts.map((f, i) => (
              <div key={f.k} className="bg-ink px-5 py-4" data-reveal style={{ '--i': i + 3 } as React.CSSProperties}>
                <dt className="hud text-paper-faint">{f.k}</dt>
                <dd className="mt-1 text-paper">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6 lg:pt-12" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          <Terminal />
        </div>
      </div>
    </section>
  );
}
