'use client';
import { useEffect, useState } from 'react';
import { site } from '@/content';

const fmt = new Intl.DateTimeFormat('es-PE', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  timeZone: site.location.tz,
});

/** Hora local de Lima, en vivo. Textura, no contenido: el lector de pantalla lee la versión estática. */
export default function LimaClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="tabular">
      <span aria-hidden="true">{now ?? '--:--:--'}</span>
      <span className="sr-only">Zona horaria de Lima, UTC−5</span>
    </span>
  );
}
