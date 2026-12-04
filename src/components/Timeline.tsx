'use client';
// El momento de scroll de la página: un git-graph que se dibuja solo.
// Cada tramo de la rama principal se entinta en su propia ventana de progreso; un cursor (HEAD) lo recorre,
// las ramas de feature se abren y vuelven a fusionarse, y cada commit se enciende al llegar.
import { useEffect, useRef, useState } from 'react';
import { timeline } from '@/content';
import { clamp, drive, easeOutCubic, range } from '@/lib/scroll';

const N = timeline.steps.length;
const WINDOW: [number, number] = [0.08, 0.9]; // un poco de scroll para llegar y para irse
const YEARS = [2021, 2025, 2025, 2026, 2026, 2026];

type Geo = { nodes: { x: number; y: number }[]; legs: string[]; branches: (string | null)[]; branchDots: ({ x: number; y: number } | null)[] };

/** Geometría del grafo en horizontal (escritorio) o vertical (móvil). */
function geometry(vertical: boolean): Geo {
  const len = vertical ? 600 : 1100;
  const start = 50;
  const step = (len - 2 * start + 100) / (N - 1);
  const nodes = timeline.steps.map((_, i) => {
    const t = start + i * step;
    const wobble = i % 2 === 0 ? 0 : vertical ? 0 : 0;
    return vertical ? { x: 40, y: t + wobble } : { x: t, y: 150 + wobble };
  });
  const legs: string[] = [];
  const branches: (string | null)[] = [];
  const branchDots: ({ x: number; y: number } | null)[] = [];
  for (let i = 0; i < N - 1; i++) {
    const a = nodes[i];
    const b = nodes[i + 1];
    legs.push(`M${a.x} ${a.y} L${b.x} ${b.y}`);
    // Ramas de feature en tramos alternos: se separan, hacen un commit y vuelven a fusionarse.
    if (i === 0) {
      branches.push(null);
      branchDots.push(null);
      continue;
    }
    const off = (i % 2 === 0 ? -1 : 1) * (vertical ? 26 : 70);
    if (vertical) {
      const mid = { x: a.x + off * -1 + 0, y: (a.y + b.y) / 2 };
      const ox = a.x + Math.abs(off);
      branches.push(`M${a.x} ${a.y} C ${a.x} ${a.y + 30}, ${ox} ${a.y + 20}, ${ox} ${mid.y} S ${b.x} ${b.y - 30}, ${b.x} ${b.y}`);
      branchDots.push({ x: ox, y: mid.y });
    } else {
      const my = a.y + off;
      const mx = (a.x + b.x) / 2;
      branches.push(`M${a.x} ${a.y} C ${a.x + 50} ${a.y}, ${a.x + 40} ${my}, ${mx} ${my} S ${b.x - 50} ${b.y}, ${b.x} ${b.y}`);
      branchDots.push({ x: mx, y: my });
    }
  }
  return { nodes, legs, branches, branchDots };
}

function Graph({ vertical, className }: { vertical: boolean; className: string }) {
  const g = geometry(vertical);
  const vb = vertical ? '0 0 90 700' : '0 0 1200 300';
  return (
    <svg viewBox={vb} className={className} data-graph={vertical ? 'v' : 'h'} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {/* Fantasma punteado de todo el recorrido */}
      <g fill="none" stroke="#ece6dc" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="3 7">
        {g.legs.map((d, i) => (
          <path key={i} d={d} />
        ))}
        {g.branches.map((d, i) => d && <path key={`b${i}`} d={d} />)}
      </g>
      <g fill="none" strokeWidth="2" strokeLinecap="round">
        {g.branches.map((d, i) =>
          d ? <path key={i} data-branch={i} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset="1" stroke="#ece6dc" strokeOpacity="0.45" /> : <g key={i} />,
        )}
        {g.legs.map((d, i) => (
          <path key={i} data-leg={i} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset="1" stroke="var(--color-accent)" strokeWidth="2.5" />
        ))}
      </g>
      {g.branchDots.map((p, i) =>
        p ? <circle key={i} data-bdot={i} cx={p.x} cy={p.y} r={vertical ? 4 : 5} fill="#07080b" stroke="#ece6dc" strokeOpacity="0.6" strokeWidth="1.5" style={{ opacity: 0 }} /> : null,
      )}
      {g.nodes.map((n, i) => (
        <g key={i} data-node={i} transform={`translate(${n.x} ${n.y})`}>
          <circle r={vertical ? 13 : 16} fill="var(--color-accent)" opacity="0" data-halo />
          <circle r={vertical ? 6.5 : 8} fill="#07080b" stroke="#ece6dc" strokeOpacity="0.35" strokeWidth="2" data-core />
          {!vertical && (
            <text
              y={44}
              textAnchor="middle"
              className="fill-paper-faint"
              stroke="#07080b"
              strokeWidth={8}
              paintOrder="stroke"
              style={{ font: '500 13px var(--font-jetbrains)', letterSpacing: '0.12em' }}
            >
              {timeline.steps[i].date.toUpperCase()}
            </text>
          )}
        </g>
      ))}
      <g data-rider>
        <circle r={vertical ? 10 : 13} fill="var(--color-accent)" opacity="0.25" />
        <circle r={vertical ? 4 : 5} fill="#fff" />
      </g>
    </svg>
  );
}

export default function Timeline() {
  const section = useRef<HTMLElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const graphs = [...el.querySelectorAll<SVGSVGElement>('[data-graph]')].map((svg) => ({
      svg,
      legs: [...svg.querySelectorAll<SVGPathElement>('[data-leg]')],
      branches: new Map([...svg.querySelectorAll<SVGPathElement>('[data-branch]')].map((p) => [Number(p.dataset.branch), p])),
      bdots: new Map([...svg.querySelectorAll<SVGCircleElement>('[data-bdot]')].map((c) => [Number(c.dataset.bdot), c])),
      nodes: [...svg.querySelectorAll<SVGGElement>('[data-node]')].map((g) => ({
        halo: g.querySelector<SVGCircleElement>('[data-halo]')!,
        core: g.querySelector<SVGCircleElement>('[data-core]')!,
      })),
      rider: svg.querySelector<SVGGElement>('[data-rider]')!,
      lengths: [] as number[],
    }));
    graphs.forEach((g) => (g.lengths = g.legs.map((p) => p.getTotalLength())));
    const bars = barsRef.current ? [...barsRef.current.children].map((c) => c.firstElementChild as HTMLElement) : [];
    let current = -1;
    let lit = -1;

    return drive(el, (p) => {
      const u = range(p, ...WINDOW) * (N - 1); // 0 → N-1
      const leg = clamp(Math.floor(u), 0, N - 2);
      const k = easeOutCubic(clamp(u - leg));

      for (const g of graphs) {
        if (g.svg.clientWidth === 0) continue; // la versión oculta no se dibuja
        g.legs.forEach((path, i) => {
          const ki = easeOutCubic(clamp(u - i));
          path.style.strokeDashoffset = String(1 - ki);
          const br = g.branches.get(i);
          if (br) br.style.strokeDashoffset = String(1 - ki);
          const dot = g.bdots.get(i);
          if (dot) dot.style.opacity = ki > 0.5 ? '1' : '0';
        });
        const pt = g.legs[leg].getPointAtLength(g.lengths[leg] * k);
        g.rider.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
        const nowLit = Math.floor(u + 0.02);
        if (nowLit !== lit) {
          g.nodes.forEach((n, i) => {
            const on = i <= nowLit;
            n.core.setAttribute('fill', on ? 'var(--color-accent)' : '#07080b');
            n.core.setAttribute('stroke-opacity', on ? '0' : '0.35');
            n.halo.setAttribute('opacity', i === nowLit ? '0.18' : '0');
          });
        }
      }
      lit = Math.floor(u + 0.02);

      // Año que avanza con el cursor, de commit a commit.
      if (yearRef.current) {
        const y = Math.round(YEARS[leg] + (YEARS[leg + 1] - YEARS[leg]) * k);
        yearRef.current.textContent = String(y);
      }
      bars.forEach((b, i) => {
        if (b) b.style.transform = `scaleX(${clamp(u - i + 1)})`;
      });
      // El título se aparta un poco al empezar a dibujar.
      if (titleRef.current) {
        const t = easeOutCubic(range(p, 0, 0.1));
        titleRef.current.style.opacity = String(0.35 + 0.65 * t);
        titleRef.current.style.transform = `translate3d(0, ${(1 - t) * 24}px, 0)`;
      }

      const step = clamp(Math.round(u - 0.25), 0, N - 1);
      if (step !== current) {
        current = step;
        setActive(step);
      }
    });
  }, []);

  const s = timeline.steps[active];

  return (
    <section ref={section} id="trayectoria" className="stage" style={{ height: '460svh' }} aria-labelledby="timeline-title">
      <div className="stage__pin">
        <div className="mx-auto flex h-full max-w-[1440px] flex-col px-5 pb-8 pt-24 md:px-10 md:pb-12 md:pt-28">
          <div className="flex items-end justify-between gap-6">
            <div ref={titleRef}>
              <p className="eyebrow">{timeline.eyebrow}</p>
              <h2 id="timeline-title" className="section-title mt-4">
                {timeline.title} <span className="serif-word text-accent">{timeline.titleWord}</span>
              </h2>
            </div>
            <div className="hidden text-right md:block" aria-hidden="true">
              <p className="hud text-paper-faint">git log --graph</p>
              <p className="display mt-1 text-[clamp(3rem,6vw,5.5rem)] text-paper/90">
                <span ref={yearRef} className="tabular">
                  2021
                </span>
              </p>
            </div>
          </div>

          {/* Versión accesible: la lista completa, sin depender del scroll */}
          <ol className="sr-only">
            {timeline.steps.map((st) => (
              <li key={st.hash}>
                {st.date}: {st.title}. {st.body}
              </li>
            ))}
          </ol>

          <div className="relative mt-6 flex min-h-0 flex-1 gap-5 md:mt-4 md:flex-col md:gap-0">
            <Graph vertical={false} className="hidden h-auto max-h-[42svh] w-full md:block" />
            <Graph vertical className="h-full w-[62px] shrink-0 md:hidden" />

            <div className="flex min-w-0 flex-1 flex-col justify-center md:mt-2 md:flex-none md:justify-start" aria-hidden="true">
              <div key={active} className="max-w-2xl animate-[rise_0.6s_var(--ease-out-expo)_both]">
                <p className="hud flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-accent">{s.hash}</span>
                  <span className="text-paper-faint">{s.date}</span>
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-balance">
                  {s.title}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-paper-dim md:text-[1.05rem]">{s.body}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div ref={barsRef} className="mt-6 flex gap-1.5" aria-hidden="true">
            {timeline.steps.map((st) => (
              <span key={st.hash} className="h-[3px] flex-1 overflow-hidden rounded-full bg-paper/10">
                <span className="block h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
