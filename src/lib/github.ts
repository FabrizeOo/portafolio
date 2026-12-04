// Datos reales de GitHub, leídos al compilar y revalidados una vez al día.
// Si la API falla o alcanza su límite, se usa la última instantánea conocida.
import { cacheLife } from 'next/cache';
import { contact } from '@/content';

export type GithubStats = {
  publicRepos: number;
  withDemo: number;
  languages: { name: string; bytes: number; share: number }[];
  latest: { name: string; url: string; updated: string; language: string | null }[];
  source: 'live' | 'snapshot';
  year: number;
};

// Instantánea del 4 dic 2026.
const SNAPSHOT: GithubStats = {
  publicRepos: 22,
  withDemo: 11,
  languages: [
    { name: 'TypeScript', bytes: 842250, share: 0 },
    { name: 'Java', bytes: 454808, share: 0 },
    { name: 'JavaScript', bytes: 339027, share: 0 },
    { name: 'CSS', bytes: 307939, share: 0 },
    { name: 'HTML', bytes: 248075, share: 0 },
    { name: 'Python', bytes: 178827, share: 0 },
    { name: 'C#', bytes: 67727, share: 0 },
    { name: 'PLpgSQL', bytes: 19777, share: 0 },
    { name: 'PHP', bytes: 9004, share: 0 },
  ],
  latest: [
    { name: 'centinela-sismico-spark', url: `${contact.github}/centinela-sismico-spark`, updated: '2026-11-27', language: 'Java' },
    { name: 'kajikobangdesigner', url: `${contact.github}/kajikobangdesigner`, updated: '2026-11-17', language: 'TypeScript' },
    { name: 'radar-ofertas-juegos', url: `${contact.github}/radar-ofertas-juegos`, updated: '2026-11-15', language: 'Java' },
    { name: 'monitor-cripto-foro', url: `${contact.github}/monitor-cripto-foro`, updated: '2026-11-15', language: 'Java' },
  ],
  source: 'snapshot',
  year: 2026,
};

type Repo = {
  name: string;
  html_url: string;
  fork: boolean;
  homepage: string | null;
  pushed_at: string;
  language: string | null;
  languages_url: string;
};

function withShares(langs: { name: string; bytes: number }[]) {
  const sorted = [...langs].sort((a, b) => b.bytes - a.bytes);
  const top = sorted.slice(0, 6);
  const rest = sorted.slice(6).reduce((s, l) => s + l.bytes, 0);
  if (rest > 0) top.push({ name: 'Otros', bytes: rest });
  const total = top.reduce((s, l) => s + l.bytes, 0) || 1;
  // Repartir porcentajes enteros que sumen exactamente 100.
  const raw = top.map((l) => (l.bytes / total) * 100);
  const floors = raw.map(Math.floor);
  let left = 100 - floors.reduce((s, v) => s + v, 0);
  raw
    .map((v, i) => ({ i, frac: v - Math.floor(v) }))
    .sort((a, b) => b.frac - a.frac)
    .forEach(({ i }) => {
      if (left > 0) {
        floors[i] += 1;
        left -= 1;
      }
    });
  return top.map((l, i) => ({ ...l, share: floors[i] }));
}

export async function getGithubStats(): Promise<GithubStats> {
  'use cache';
  cacheLife('days');
  // En desarrollo no gastamos el límite de 60 peticiones/hora de la API pública.
  if (process.env.NODE_ENV === 'development' && !process.env.GITHUB_LIVE) {
    return { ...SNAPSHOT, languages: withShares(SNAPSHOT.languages) };
  }
  const headers: HeadersInit = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const opts = { headers };

  try {
    const res = await fetch(`https://api.github.com/users/${contact.githubUser}/repos?per_page=100&sort=pushed`, opts);
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const repos = ((await res.json()) as Repo[]).filter((r) => !r.fork);

    const langTotals = new Map<string, number>();
    const results = await Promise.all(
      repos.map((r) =>
        fetch(r.languages_url, opts)
          .then((x) => (x.ok ? (x.json() as Promise<Record<string, number>>) : null))
          .catch(() => null),
      ),
    );
    if (results.some((r) => r === null)) throw new Error('GitHub languages incompletos');
    for (const langs of results) {
      for (const [name, bytes] of Object.entries(langs ?? {})) {
        // Lenguajes de configuración no cuentan como stack.
        if (['Dockerfile', 'Procfile', 'Shell', 'Batchfile', 'PowerShell', 'Jupyter Notebook'].includes(name)) continue;
        langTotals.set(name, (langTotals.get(name) ?? 0) + bytes);
      }
    }

    return {
      publicRepos: repos.length,
      withDemo: repos.filter((r) => r.homepage && r.homepage.startsWith('http')).length,
      languages: withShares([...langTotals].map(([name, bytes]) => ({ name, bytes }))),
      latest: repos.slice(0, 4).map((r) => ({
        name: r.name,
        url: r.html_url,
        updated: r.pushed_at.slice(0, 10),
        language: r.language,
      })),
      source: 'live',
      year: new Date().getFullYear(),
    };
  } catch {
    return { ...SNAPSHOT, languages: withShares(SNAPSHOT.languages) };
  }
}
