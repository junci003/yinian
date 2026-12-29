import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const outDir = 'qa/screenshots';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'zh-CN' });
const page = await context.newPage();
const errors = [];
page.on('console', (msg) => { if (msg.type() === 'error') errors.push(`console: ${msg.text()}`); });
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

await page.goto(`${base}#/hall/temple`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

// Sit ritual
await page.locator('[data-ritual="sit"]').click();
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/ritual-sit-intro.png` });
await page.locator('[data-start]').click();
await page.waitForTimeout(1600);
await page.screenshot({ path: `${outDir}/ritual-sit-running.png` });
await page.locator('[data-finish]').click();
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/ritual-sit-done.png` });
await page.locator('[data-done-title]').locator('xpath=ancestor::div[contains(@class,"dialog-card")]').locator('[data-close]').first().click();
await page.waitForTimeout(350);

// Bow ritual
await page.locator('[data-ritual="bow"]').click();
await page.waitForTimeout(300);
const hold = page.locator('[data-hold]');
for (let i = 0; i < 3; i += 1) {
  const box = await hold.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  if (i === 0) {
    await page.waitForTimeout(1400);
    await page.screenshot({ path: `${outDir}/ritual-bow-holding.png` });
    await page.waitForTimeout(1750);
  } else {
    await page.waitForTimeout(3200);
  }
  await page.mouse.up();
  await page.waitForTimeout(1050);
}
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/ritual-bow-done.png` });
await page.locator('.ritual-phase[data-phase="done"] [data-close]').click();
await page.waitForTimeout(350);

// Pray ritual
await page.locator('[data-ritual="pray"]').click();
await page.waitForTimeout(300);
await page.locator('[data-pray-input]').fill('愿家人平安，愿自己从容。');
await page.waitForTimeout(200);
await page.screenshot({ path: `${outDir}/ritual-pray-intro.png` });
await page.locator('[data-submit]').click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/ritual-pray-done.png` });
await page.locator('.ritual-phase[data-phase="done"] [data-close]').click();
await page.waitForTimeout(350);

// Wishes drawer
await page.locator('.hall-top-actions [data-action="open-wishes"]').click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/wishes-drawer.png` });
await page.locator('.wishes-view [data-close]').first().click();
await page.waitForTimeout(350);

// Props sheet
await page.locator('[data-action="open-props"]').click();
await page.waitForTimeout(450);
await page.screenshot({ path: `${outDir}/props-temple.png` });
// Free incense
await page.locator('[data-prop="free-incense"]').click();
await page.waitForTimeout(1400);
await page.screenshot({ path: `${outDir}/hall-temple-incense.png` });
// Paid premium incense
await page.locator('[data-action="open-props"]').click();
await page.waitForTimeout(350);
await page.locator('[data-prop="premium-incense"]').click();
await page.waitForTimeout(450);
await page.screenshot({ path: `${outDir}/checkout-premium.png` });
await page.locator('[data-pay]').click();
await page.waitForTimeout(1100);
await page.screenshot({ path: `${outDir}/hall-temple-premium.png` });

// Tao: talisman flow
await page.goto(`${base}#/hall/tao`, { waitUntil: 'networkidle' });
await page.waitForTimeout(450);
await page.locator('[data-action="open-props"]').click();
await page.waitForTimeout(350);
await page.screenshot({ path: `${outDir}/props-tao.png` });
await page.locator('[data-prop="wish-talisman"]').click();
await page.waitForTimeout(450);
await page.locator('[data-talisman-input]').fill('愿此心清静，所念之人安稳。');
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/talisman-editor.png` });
await page.locator('[data-talisman-next]').click();
await page.waitForTimeout(450);
await page.screenshot({ path: `${outDir}/checkout-talisman.png` });
await page.locator('[data-pay]').click();
await page.waitForTimeout(1700);
await page.screenshot({ path: `${outDir}/talisman-burning.png` });
await page.locator('[data-burn-skip]').click();
await page.waitForTimeout(700);
await page.screenshot({ path: `${outDir}/talisman-done.png` });
await page.locator('[data-burn-save]').click();
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/talisman-saved.png` });
await page.locator('.burn-view [data-close]').last().click();
await page.waitForTimeout(400);

// About
await page.locator('.hall-top-actions [data-action="open-wishes"]').click();
await page.waitForTimeout(350);
await page.locator('.wishes-list').screenshot({ path: `${outDir}/wishes-list.png` });
await page.locator('.wishes-view [data-close]').first().click();
await page.waitForTimeout(350);

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Flow completed with no browser errors.');
}
