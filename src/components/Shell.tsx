'use client';
// Monta una sola vez: el bucle de scroll, los revelados, la navegación, la paleta de comandos y el botón de WhatsApp.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Command, Menu } from 'lucide-react';
import { nav, whatsappHref } from '@/content';
import { onFrame, scrollToTarget, startScroll, watchReveals } from '@/lib/scroll';
import CommandMenu from './CommandMenu';
import { WhatsappIcon } from './icons';

const noop = () => () => {};
const useIsMac = () =>
  useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
    () => true,
  );

export default function Shell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const isMac = useIsMac();

  useEffect(() => {
    const stop = startScroll();
    const unreveal = watchReveals();
    // Si algo falla, nunca dejar contenido escondido.
    const fallback = window.setTimeout(() => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight) el.classList.add('is-in');
      });
    }, 2500);

    const off = onFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    });

    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      stop();
      unreveal();
      off();
      clearTimeout(fallback);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToTarget(`#${id}`);
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 h-px bg-transparent" aria-hidden="true">
        <div ref={progress} className="h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
      </div>

      <header className="fixed inset-x-0 top-0 z-40">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink via-ink/70 to-transparent" aria-hidden="true" />
        <nav
          aria-label="Principal"
          className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 md:px-10 md:py-5"
        >
          <a
            href="#top"
            onClick={(e) => go(e, 'top')}
            className="group flex items-center gap-3 rounded-full py-1 pr-2"
            aria-label="Fabrizio León, ir al inicio"
          >
            <span className="grid size-9 place-items-center rounded-full border border-line bg-ink/60 font-display text-sm font-semibold backdrop-blur-md transition-colors group-hover:border-accent">
              FL
            </span>
            <span className="hidden font-display text-[0.95rem] font-medium tracking-tight sm:inline">Fabrizio León</span>
          </a>

          <div className="flex items-center gap-1 rounded-full border border-line bg-ink/60 p-1 backdrop-blur-md">
            <ul className="hidden items-center md:flex">
              {nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => go(e, n.id)}
                    className="flex h-10 items-center rounded-full px-4 text-sm text-paper-dim transition-colors hover:bg-paper/5 hover:text-paper"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-full px-3 text-sm text-paper-dim transition-colors hover:bg-paper/5 hover:text-paper"
              aria-label="Abrir paleta de comandos"
              aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
            >
              <Menu className="size-4 md:hidden" aria-hidden="true" />
              <Command className="hidden size-4 md:block" aria-hidden="true" />
              <span className="hud hidden lg:inline">{isMac ? '⌘K' : 'Ctrl K'}</span>
            </button>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-10 !px-4 text-sm">
              <WhatsappIcon className="size-4" />
              <span>Hablemos</span>
            </a>
          </div>
        </nav>
      </header>

      <main id="main">{children}</main>


      <CommandMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
