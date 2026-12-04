'use client';
// Una terminal de verdad: escribe comandos o tócalos. Arranca sola escribiendo dos comandos cuando entra en pantalla.
import { useCallback, useEffect, useRef, useState } from 'react';
import { terminal } from '@/content';

type Line = { kind: 'in' | 'out' | 'err'; text: string };

const quick = ['whoami', 'stack', 'proyectos', 'seguridad', 'contacto'];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState('');
  const [typing, setTyping] = useState('');
  const history = useRef<string[]>([]);
  const hIndex = useRef(-1);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const booted = useRef(false);

  const exec = useCallback((raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.current.unshift(cmd);
    hIndex.current = -1;
    if (cmd === 'clear') {
      setLines([]);
      return;
    }
    const out = terminal.commands[cmd];
    setLines((l) => [
      ...l,
      { kind: 'in', text: cmd },
      ...(out
        ? out.map((text) => ({ kind: 'out' as const, text }))
        : [{ kind: 'err' as const, text: `comando no encontrado: ${cmd}. Prueba "ayuda".` }]),
    ]);
  }, []);

  // Autoescritura al entrar en pantalla (una sola vez).
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || booted.current) return;
        booted.current = true;
        io.disconnect();
        if (reduced) {
          terminal.boot.forEach(exec);
          return;
        }
        let t = 300;
        terminal.boot.forEach((cmd) => {
          for (let i = 1; i <= cmd.length; i++) {
            timers.push(window.setTimeout(() => setTyping(cmd.slice(0, i)), t));
            t += 70;
          }
          timers.push(
            window.setTimeout(() => {
              setTyping('');
              exec(cmd);
            }, t + 250),
          );
          t += 900;
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [exec]);

  useEffect(() => {
    const log = box.current?.querySelector('[data-log]');
    if (log) log.scrollTop = log.scrollHeight;
  }, [lines, typing]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      exec(value);
      setValue('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(hIndex.current + 1, history.current.length - 1);
      if (next >= 0) {
        hIndex.current = next;
        setValue(history.current[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = hIndex.current - 1;
      hIndex.current = Math.max(next, -1);
      setValue(next >= 0 ? history.current[next] : '');
    } else if (e.key === 'Tab' && value) {
      const match = Object.keys(terminal.commands).find((c) => c.startsWith(value.toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    }
  };

  return (
    <div ref={box} className="card flex h-[440px] flex-col overflow-hidden !rounded-[20px] font-mono text-[0.8rem] md:text-[0.85rem]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-paper/15" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-paper/15" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-accent/80" aria-hidden="true" />
        <span className="hud ml-3 text-paper-faint">zsh — fabrizio</span>
      </div>

      <div
        data-log
        className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 leading-relaxed"
        onClick={() => input.current?.focus({ preventScroll: true })}
        role="log"
        aria-live="polite"
        aria-label="Salida de la terminal"
        data-lenis-prevent
      >
        <p className="text-paper-faint">{terminal.hint}</p>
        {lines.map((l, i) =>
          l.kind === 'in' ? (
            <p key={i} className="mt-3 break-words">
              <span className="text-accent">{terminal.prompt}</span> <span className="text-paper">{l.text}</span>
            </p>
          ) : (
            <p key={i} className={`whitespace-pre-wrap break-words ${l.kind === 'err' ? 'text-[#ff9d8a]' : 'text-paper-dim'}`}>
              {l.text}
            </p>
          ),
        )}
        <div className="mt-3 flex items-center">
          <label htmlFor="term-input" className="shrink-0 text-accent">
            {terminal.prompt}
          </label>
          <input
            id="term-input"
            ref={input}
            value={typing || value}
            readOnly={!!typing}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="send"
            aria-describedby="term-help"
            className="ml-2 min-w-0 flex-1 bg-transparent text-paper caret-accent outline-none"
            style={{ fontSize: 'max(16px, 1em)' }}
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto border-t border-line px-3 py-3" data-lenis-prevent>
        <span id="term-help" className="sr-only">
          Escribe un comando y pulsa Enter. Comandos: {quick.join(', ')}, ayuda, clear.
        </span>
        {quick.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => exec(c)}
            className="chip shrink-0 cursor-pointer !h-9 !rounded-full !px-3 transition-colors hover:border-accent hover:text-paper"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
