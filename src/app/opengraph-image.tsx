import { ImageResponse } from 'next/og';

export const alt = 'Fabrizio León — Full-Stack Developer en Lima, Perú';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Tarjeta para compartir en LinkedIn y WhatsApp.
export default async function Image() {
  const lines = Array.from({ length: 9 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#07080b', color: '#ece6dc', padding: 72, position: 'relative' }}>
        {lines.map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              right: -260 + i * 18,
              top: -220 + i * 22,
              width: 760 - i * 60,
              height: 760 - i * 60,
              borderRadius: 9999,
              border: `1.5px solid ${i === 4 ? 'rgba(255,138,61,0.7)' : 'rgba(236,230,220,0.12)'}`,
            }}
          />
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, color: '#a9a49b', letterSpacing: 4 }}>
          <div style={{ width: 12, height: 12, borderRadius: 99, background: '#ff8a3d' }} />
          LIMA, PERÚ · FULL-STACK DEVELOPER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>Fabrizio León</div>
          <div style={{ fontSize: 40, color: '#a9a49b', marginTop: 24 }}>Next.js · FastAPI · Spring Boot · Spark</div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#ff8a3d' }}>Del dato crudo a la web en producción.</div>
      </div>
    ),
    size,
  );
}
