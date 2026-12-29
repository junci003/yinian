import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const outDir = 'qa/screenshots';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const errors = [];

async function makePage(viewport, name) {
  const context = await browser.newContext({ viewport, locale: 'zh-CN', deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`[${name}] console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`[${name}] pageerror: ${err.message}`));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  return { context, page };
}

{
  const { context, page } = await makePage({ width: 1440, height: 1000 }, 'desktop');
  await page.screenshot({ path: `${outDir}/home-top.png` });
  await page.screenshot({ path: `${outDir}/home-full.png`, fullPage: true });
  await page.locator('#venues').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/home-venues.png` });
  await page.locator('#offerings').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/home-offerings.png` });
  await context.close();
}

{
  const { context, page } = await makePage({ width: 390, height: 844 }, 'mobile');
  await page.screenshot({ path: `${outDir}/home-mobile-top.png` });
  await page.screenshot({ path: `${outDir}/home-mobile-full.png`, fullPage: true });
  await context.close();
}

for (const venue of ['temple', 'tao', 'church', 'quiet']) {
  const { context, page } = await makePage({ width: 1440, height: 1000 }, `hall-${venue}`);
  await page.goto(`${base}#/hall/${venue}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${outDir}/hall-${venue}.png` });
  await context.close();
}

{
  const { context, page } = await makePage({ width: 390, height: 844 }, 'hall-mobile');
  await page.goto(`${base}#/hall/temple`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${outDir}/hall-temple-mobile.png` });
  await context.close();
}

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('No browser errors.');
}
