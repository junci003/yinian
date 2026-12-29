import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const outDir = 'qa/screenshots';
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const errors = [];

async function shot(viewport, name, url, action) {
  const context = await browser.newContext({ viewport, locale: 'zh-CN', deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`[${name}] ${msg.text()}`); });
  page.on('pageerror', (err) => errors.push(`[${name}] ${err.message}`));
  await page.goto(`${base}${url}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  if (action) await action(page);
  await page.screenshot({ path: `${outDir}/${name}.png` });
  await context.close();
}

await shot({ width: 844, height: 390 }, 'hall-landscape-temple', '#/hall/temple');
await shot({ width: 844, height: 390 }, 'home-landscape-top', '');
await shot({ width: 768, height: 1024 }, 'home-tablet-top', '');
await shot({ width: 1440, height: 1000 }, 'church-kneel', '#/hall/church', async (page) => {
  await page.locator('[data-ritual="kneel"]').click();
  await page.waitForTimeout(500);
});
await shot({ width: 1440, height: 1000 }, 'about-modal', '', async (page) => {
  await page.locator('[data-action="open-about"]').first().click();
  await page.waitForTimeout(500);
});

await browser.close();
console.log(errors.length ? errors.join('\n') : 'Extra shots complete, no errors.');
