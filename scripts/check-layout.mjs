import { chromium } from 'playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function audit(viewport, name, hash = '') {
  const context = await browser.newContext({ viewport, locale: 'zh-CN', deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`${base}${hash}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  const info = await page.evaluate(() => {
    const width = window.innerWidth;
    const overflow = [];
    for (const el of document.querySelectorAll('body *')) {
      const style = getComputedStyle(el);
      if (style.position === 'fixed' || style.display === 'none' || style.visibility === 'hidden') continue;
      if (el.closest('.hall-backdrop, .hero-art, .venue-card-art, .app-dialog, .toast-region')) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > width + 1 || r.left < -1)) {
        overflow.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.getAttribute('class') || '').slice(0, 70),
          left: Math.round(r.left),
          right: Math.round(r.right),
          width: Math.round(r.width),
        });
      }
    }
    return {
      innerWidth: width,
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      overflow: overflow.slice(0, 14),
    };
  });
  console.log(name, JSON.stringify(info, null, 2));
  await context.close();
}

await audit({ width: 390, height: 844 }, 'home-390');
await audit({ width: 320, height: 568 }, 'home-320');
await audit({ width: 390, height: 844 }, 'hall-390', '#/hall/temple');
await audit({ width: 768, height: 1024 }, 'home-768');
await audit({ width: 1024, height: 768 }, 'hall-1024', '#/hall/church');
await audit({ width: 360, height: 740 }, 'hall-360', '#/hall/tao');

await browser.close();
