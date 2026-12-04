// Auditoría de accesibilidad con axe-core. Uso: node scripts/a11y.mjs http://localhost:3000
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
const url = process.argv[2] ?? 'http://localhost:3000';
const browser = await chromium.launch();
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  // Recorrer la página para que todos los revelados se activen.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.waitForTimeout(600);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  console.log(`\n${vp.width}px: ${r.violations.length} violaciones, ${r.passes.length} reglas pasadas`);
  for (const v of r.violations) {
    console.log(`- [${v.impact}] ${v.id}: ${v.help}`);
    v.nodes.slice(0, 4).forEach((n) => console.log('    ', n.target.join(' '), '|', (n.failureSummary || '').split('\n')[1]?.trim()));
  }
  await ctx.close();
}
await browser.close();
