import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Geist, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import { contact, site } from '@/content';
import './globals.css';

const bricolage = Bricolage_Grotesque({ variable: '--font-bricolage', subsets: ['latin'], display: 'swap' });
const geist = Geist({ variable: '--font-geist', subsets: ['latin'], display: 'swap' });
const jetbrains = JetBrains_Mono({ variable: '--font-jetbrains', subsets: ['latin'], display: 'swap' });
const instrument = Instrument_Serif({
  variable: '--font-instrument',
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.role}`,
  description: site.description,
  authors: [{ name: site.name, url: contact.github }],
  keywords: ['Fabrizio León', 'full-stack', 'Next.js', 'FastAPI', 'Spring Boot', 'Spark', 'Lima', 'Perú', 'portafolio'],
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
  },
  twitter: { card: 'summary_large_image', title: `${site.name} — ${site.role}`, description: site.description },
};

export const viewport: Viewport = {
  themeColor: '#07080b',
  colorScheme: 'dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${contact.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Lima', addressCountry: 'PE' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Tecnológica del Perú' },
  sameAs: [contact.linkedin, contact.github],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${geist.variable} ${jetbrains.variable} ${instrument.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Oculta los revelados solo cuando hay JavaScript; sin él, todo se ve. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Saltar al contenido
        </a>
        {children}
        <Toaster
          theme="dark"
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#14171e',
              border: '1px solid rgb(236 230 220 / 0.12)',
              color: '#ece6dc',
              fontFamily: 'var(--font-geist)',
            },
          }}
        />
      </body>
    </html>
  );
}
