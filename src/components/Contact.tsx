'use client';
// Contacto: canales directos y el nombre a todo el ancho como cierre.
import { useEffect, useRef } from 'react';
import { ArrowUp, ArrowUpRight, Copy, FileDown, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { closing, contact, nav, site, whatsappHref } from '@/content';
import ContourField from './ContourField';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './icons';

/** Ajusta el tamaño de fuente para que una línea ocupe todo el contenedor (medido, no adivinado con vw). */
function useFitText<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const PROBE = 100;
    const fit = () => {
      el.style.fontSize = `${PROBE}px`;
      const cs = getComputedStyle(parent);
      const available = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const natural = el.offsetWidth;
      if (natural > 0) el.style.fontSize = `${(PROBE * available) / natural}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);
  return ref;
}

export default function Contact({ year }: { year: number }) {
  const word = useFitText<HTMLSpanElement>();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      toast.success('Correo copiado', { description: contact.email });
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const channels = [
    { label: 'LinkedIn', value: contact.linkedinHandle, href: contact.linkedin, Icon: LinkedinIcon },
    { label: 'GitHub', value: contact.githubUser, href: contact.github, Icon: GithubIcon },
  ];

  return (
    <section id="contacto" className="relative isolate overflow-hidden border-t border-line" aria-labelledby="contact-title">
      <ContourField className="absolute inset-0 -z-10 size-full bg-ink" density={10} />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-28 md:px-10 md:pt-40">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 id="contact-title" className="display text-[clamp(3rem,8vw,7.5rem)]" data-reveal>
              {closing.title}
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper-dim" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
              {closing.sub}
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal style={{ '--i': 3 } as React.CSSProperties}>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-14 !px-6 text-base">
                <WhatsappIcon className="size-5" />
                WhatsApp · {contact.whatsappDisplay}
              </a>
              <a href={contact.cv} target="_blank" rel="noopener" className="btn btn-ghost !min-h-14 !px-6 text-base">
                <FileDown className="size-5" aria-hidden="true" />
                Descargar CV
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:pt-10">
            <ul className="card divide-y divide-line overflow-hidden !rounded-[24px] !bg-ink/70 backdrop-blur-md" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
              <li className="flex items-center gap-4 p-5">
                <Mail className="size-5 shrink-0 text-paper-faint" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-paper-faint">Correo</p>
                  <a href={`mailto:${contact.email}`} className="mt-1 block truncate text-paper hover:text-accent">
                    {contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copy}
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-paper-dim transition-colors hover:border-accent hover:text-paper active:scale-95"
                  aria-label="Copiar correo"
                >
                  <Copy className="size-4" aria-hidden="true" />
                </button>
              </li>
              {channels.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-5 transition-colors hover:bg-paper/[0.03]">
                    <Icon className="size-5 shrink-0 text-paper-faint group-hover:text-accent" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-paper-faint">{label}</p>
                      <p className="mt-1 truncate text-paper">{value}</p>
                    </div>
                    <ArrowUpRight className="size-5 shrink-0 text-paper-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="mt-24 border-t border-line pt-12 text-sm md:mt-32">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-display text-lg font-semibold tracking-[-0.02em] text-paper">Fabrizio León</p>
              <p className="mt-2 max-w-xs leading-relaxed text-paper-dim">
                {site.role} en {site.city}.
              </p>
            </div>
            <nav aria-label="Secciones" className="lg:col-span-2">
              <p className="text-paper-faint">Secciones</p>
              <ul className="mt-3 space-y-1">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} className="foot-link">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="lg:col-span-3">
              <p className="text-paper-faint">Contacto</p>
              <ul className="mt-3 space-y-1">
                <li>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="foot-link">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className="foot-link">
                    Correo
                  </a>
                </li>
                <li>
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="foot-link">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={contact.github} target="_blank" rel="noopener noreferrer" className="foot-link">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-2">
              <p className="text-paper-faint">Más</p>
              <ul className="mt-3 space-y-1">
                <li>
                  <a href={contact.cv} target="_blank" rel="noopener" className="foot-link">
                    Descargar CV
                  </a>
                </li>
                <li>
                  <a href="#top" className="foot-link">
                    Volver arriba <ArrowUp className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 md:mt-24" aria-hidden="true">
            <span ref={word} className="display inline-block whitespace-nowrap text-[12vw] leading-[0.8] tracking-[-0.045em] text-paper">
              {closing.wordmark}
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-paper-faint sm:flex-row sm:justify-between">
            <p>© {year} Fabrizio León. Todos los derechos reservados.</p>
            <p>{site.city}</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
