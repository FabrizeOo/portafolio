// Captura las webs desplegadas de los proyectos para usarlas en el portafolio.
// Uso: node scripts/capture.mjs
import { chromium } from 'playwright';
const sites = {
  'utp-ia': 'https://utpbot-academic-assistant.vercel.app',
  puchismo: 'https://www.puchismo.com',
  conchuela: 'https://per-conchuela.vercel.app',
  centinela: 'https://centinela-sismico-spark.vercel.app',
  radar: 'https://radar-ofertas-juegos-frontend.vercel.app',
  cripto: 'https://monitor-cripto-foro.vercel.app',
  kajikobang: 'https://kajikobangdesigner.vercel.app',
  negocios: 'https://bd-negocios.vercel.app',
  amarillas: 'https://f-amarillas-ten.vercel.app',
};
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: 'dark' });
for (const [name, url] of Object.entries(sites)) {
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(3500);
    await page.screenshot({ path: `public/projects/${name}.png` });
    console.log('ok', name, await page.title());
  } catch (e) { console.log('fail', name, e.message); }
  await page.close();
}
await browser.close();
