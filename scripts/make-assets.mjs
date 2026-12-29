import { chromium } from 'playwright';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL || 'http://127.0.0.1:4173/';
const favicon = await readFile('public/favicon.svg', 'utf8');
await mkdir('public/icons', { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function makeIcon(size, path) {
  const context = await browser.newContext({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.setContent(
    `<!doctype html><html><head><style>html,body{margin:0;padding:0;background:#f2ecdf}svg{display:block;width:${size}px;height:${size}px}</style></head><body>${favicon}</body></html>`,
  );
  await page.locator('svg').screenshot({ path });
  await context.close();
}

await makeIcon(192, 'public/icons/icon-192.png');
await makeIcon(512, 'public/icons/icon-512.png');
await makeIcon(180, 'public/icons/apple-touch-icon.png');

const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, locale: 'zh-CN', deviceScaleFactor: 1 });
const page = await context.newPage();
await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({
  content: `
    body::before { display: none !important; }
    .site-header { display: none !important; }
    .hero { min-height: 630px !important; padding: 58px 70px 40px !important; align-items: center !important; }
    .hero-copy { padding-top: 0 !important; }
    .hero-kicker { margin-bottom: 16px !important; }
    .hero h1 { font-size: 76px !important; margin-bottom: 18px !important; }
    .hero-lead { font-size: 17px !important; margin-bottom: 24px !important; }
    .hero-art { width: 430px !important; }
    .hero-petals { display: none !important; }
    .hero-side-note, .hero-verse { display: none !important; }
    .hero-assurances { margin-top: 24px !important; }
    .venue-card { animation: none !important; }
  `,
});
await page.waitForTimeout(700);
await page.screenshot({ path: 'public/og-cover.png' });
await context.close();

const manifestPath = 'public/site.webmanifest';
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

await browser.close();
console.log('Generated icons and og-cover.png');
