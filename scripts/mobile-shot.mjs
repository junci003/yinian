import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const outDir = 'qa/screenshots';
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const errors = [];

async function pageAt(viewport, name) {
  const context = await browser.newContext({ viewport, locale: 'zh-CN', deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`[${name}] ${msg.text()}`); });
  page.on('pageerror', (err) => errors.push(`[${name}] ${err.message}`));
  return { context, page };
}

{
  const { context, page } = await pageAt({ width: 390, height: 844 }, 'mobile-home');
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#venues').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/home-mobile-venues.png` });
  await page.locator('#venues').screenshot({ path: `${outDir}/home-mobile-venue-section.png` });
  await context.close();
}

{
  const { context, page } = await pageAt({ width: 390, height: 844 }, 'mobile-flow');
  await page.goto(`${base}#/hall/temple`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.locator('[data-ritual="sit"]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/mobile-sit-intro.png` });
  await page.locator('[data-start]').click();
  await page.waitForTimeout(1400);
  await page.screenshot({ path: `${outDir}/mobile-sit-running.png` });
  await page.locator('[data-finish]').click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${outDir}/mobile-sit-done.png` });
  await page.locator('.ritual-phase[data-phase="done"] [data-close]').click();
  await page.waitForTimeout(400);

  await page.locator('[data-ritual="pray"]').click();
  await page.waitForTimeout(400);
  await page.locator('[data-pray-input]').fill('愿家人平安。');
  await page.screenshot({ path: `${outDir}/mobile-pray.png` });
  await page.locator('.ritual-view [data-close]').first().click();
  await page.waitForTimeout(300);

  await page.locator('[data-action="open-props"]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/mobile-props.png` });
  await page.locator('[data-prop="lotus-lamp"]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/mobile-checkout.png` });
  await page.locator('[data-close]').last().click();
  await page.waitForTimeout(350);

  await page.locator('.hall-top-actions [data-action="open-wishes"]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/mobile-wishes-empty.png` });
  await page.locator('.wishes-view [data-close]').first().click();
  await context.close();
}

{
  const { context, page } = await pageAt({ width: 390, height: 844 }, 'mobile-talisman');
  await page.goto(`${base}#/hall/tao`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.locator('[data-action="open-props"]').click();
  await page.waitForTimeout(400);
  await page.locator('[data-prop="wish-talisman"]').click();
  await page.waitForTimeout(500);
  await page.locator('[data-talisman-input]').fill('愿所念之人安稳。');
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${outDir}/mobile-talisman-editor.png` });
  await page.locator('[data-talisman-next]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/mobile-talisman-checkout.png` });
  await page.locator('[data-pay]').click();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${outDir}/mobile-talisman-burning.png` });
  await page.locator('[data-burn-skip]').click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/mobile-talisman-done.png` });
  await page.locator('.burn-view [data-close]').last().click();
  await context.close();
}

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Mobile shots complete, no errors.');
}
