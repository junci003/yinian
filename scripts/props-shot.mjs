import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const outDir = 'qa/screenshots';
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'zh-CN' });
const page = await context.newPage();
const errors = [];
page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
page.on('pageerror', (err) => errors.push(err.message));

async function buy(venue, propId) {
  await page.goto(`${base}#/hall/${venue}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.locator('[data-action="open-props"]').click();
  await page.waitForTimeout(300);
  await page.locator(`[data-prop="${propId}"]`).click();
  await page.locator('[data-pay]').click();
  await page.waitForFunction(() => !document.querySelector('#app-dialog')?.hasAttribute('open'), null, { timeout: 5000 });
  await page.waitForTimeout(1500);
}

await buy('church', 'prayer-candle');
await page.screenshot({ path: `${outDir}/hall-church-candle.png` });
await buy('church', 'lily');
await page.screenshot({ path: `${outDir}/hall-church-candle-lily.png` });
await buy('tao', 'long-life-lamp');
await page.screenshot({ path: `${outDir}/hall-tao-lamp.png` });
await buy('quiet', 'river-lantern');
await page.screenshot({ path: `${outDir}/hall-quiet-lantern.png` });

await browser.close();
console.log(errors.length ? errors.join('\n') : 'Props shots complete, no errors.');
