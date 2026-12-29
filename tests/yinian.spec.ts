import { test as base, expect, type Page } from '@playwright/test';

const test = base.extend<{ errors: string[]; requests: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      await use(errors);
      expect(errors, 'browser console errors').toEqual([]);
    },
    { auto: true },
  ],
  requests: async ({ page }, use) => {
    const requests: string[] = [];
    page.on('request', (request) => requests.push(request.url()));
    await use(requests);
  },
});

async function openHall(page: Page, venue = 'temple'): Promise<void> {
  const names: Record<string, string> = { temple: '佛寺', tao: '道观', church: '教堂', quiet: '静心室' };
  await page.goto(`/#/hall/${venue}`);
  await expect(page.locator('#hall-title')).toContainText(names[venue] ?? '');
  await expect(page.locator('.hall-topbar-label')).toContainText(names[venue] ?? '');
}

async function closeDialogWithButton(page: Page): Promise<void> {
  await page.locator('#app-dialog [data-close]').first().click();
  await expect(page.locator('#app-dialog')).toBeHidden();
}

async function closeDialogWithEscape(page: Page): Promise<void> {
  await page.keyboard.press('Escape');
  await expect(page.locator('#app-dialog')).toBeHidden();
}

async function saveWish(page: Page, text: string): Promise<void> {
  await page.locator('[data-ritual="pray"]').click();
  await page.locator('[data-pray-input]').fill(text);
  await page.locator('[data-submit]').click();
  await expect(page.locator('[data-done-title]')).toBeVisible();
}

async function buyProp(page: Page, propId: string, openDialog = true): Promise<void> {
  if (openDialog) await page.locator('[data-action="open-props"]').click();
  await page.locator(`[data-prop="${propId}"]`).click();
  await expect(page.locator('[data-pay]')).toBeVisible();
  await page.locator('[data-pay]').click();
  await expect(page.locator('#app-dialog')).toBeHidden({ timeout: 5000 });
}

test('首页自由进入，四个场景可导航，无登录入口', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/一念/);
  await expect(page.locator('#hero-title')).toContainText('把心愿');
  await expect(page.locator('.venue-card')).toHaveCount(4);
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  await expect(page.getByText('无需登录').first()).toBeVisible();

  await page.locator('.venue-card--temple').click();
  await expect(page).toHaveURL(/#\/hall\/temple$/);
  await expect(page.locator('#hall-title')).toContainText('佛寺');
  await expect(page.locator('[data-ritual]')).toHaveCount(3);
  await expect(page.locator('.free-tag')).toHaveText('永久免费');

  await page.locator('.back-link').click();
  await expect(page.locator('#hero-title')).toBeVisible();
  await page.locator('.venue-card--quiet').click();
  await expect(page.locator('#hall-title')).toContainText('静心室');
});

test('无效场景地址回到首页，Esc 可关闭弹层', async ({ page }) => {
  await page.goto('/#/hall/not-a-venue');
  await expect(page.locator('#hero-title')).toBeVisible();
  await expect(page).toHaveURL(/#\/$/);
  await page.locator('[data-action="open-about"]').first().click();
  await expect(page.locator('#app-dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: '一座安静的小站' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#app-dialog')).toBeHidden();
});

test('祈愿、私密保存、撤销删除与本机持久化，全程无第三方请求', async ({ page, requests }) => {
  await openHall(page);
  await saveWish(page, '愿家人平安，愿自己从容。');
  await expect(page.locator('[data-save-state]')).toContainText('仅保存在这台设备');
  await closeDialogWithButton(page);

  await page.locator('.hall-top-actions [data-action="open-wishes"]').click();
  await expect(page.locator('.wish-item-text')).toHaveText('愿家人平安，愿自己从容。');
  await expect(page.locator('[data-wish-count]').first()).toHaveText('1');
  await closeDialogWithEscape(page);

  // 不勾选保存时，文字不得进入本机存储或心愿笺
  await page.locator('[data-ritual="pray"]').click();
  await page.locator('.wish-save').click();
  await expect(page.locator('[data-save-wish]')).not.toBeChecked();
  await page.locator('[data-pray-input]').fill('这句话不想被保存');
  await page.locator('[data-submit]').click();
  await expect(page.locator('[data-save-state]')).toHaveText('这句话没有被保存');
  await expect(page.locator('.ritual-phase[data-phase="done"] [data-open-wishes]')).toBeHidden();
  await closeDialogWithButton(page);

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('yinian:v1') ?? '{}'));
  expect(stored.wishes).toHaveLength(1);
  expect(stored.wishes[0].text).toBe('愿家人平安，愿自己从容。');

  // 删除后可以撤销
  await page.locator('.hall-top-actions [data-action="open-wishes"]').click();
  await page.locator('[data-delete-wish]').click();
  await expect(page.locator('.wishes-empty')).toBeVisible();
  await page.getByRole('button', { name: '撤销' }).click();
  await expect(page.locator('.wish-item-text')).toHaveText('愿家人平安，愿自己从容。');
  await closeDialogWithButton(page);

  // 刷新后仍在
  await page.reload();
  await expect(page.locator('[data-wish-count]').first()).toHaveText('1');
  await page.locator('.hall-top-actions [data-action="open-wishes"]').click();
  await expect(page.locator('.wish-item-text')).toHaveText('愿家人平安，愿自己从容。');

  // 没有任何网络上传或第三方请求
  const origin = new URL(page.url()).origin;
  for (const url of requests) {
    expect(new URL(url).origin, `unexpected external request: ${url}`).toBe(origin);
  }
});

test('静坐可以开始、中途结束、再来一次，三息可完成', async ({ page }) => {
  await openHall(page);
  await page.locator('[data-ritual="sit"]').click();
  await expect(page.locator('[data-start]')).toBeFocused();
  await expect(page.locator('.duration-chip.is-selected')).toHaveText('1 分钟');
  await page.locator('[data-start]').click();
  await expect(page.locator('[data-time]')).toHaveText(/00:5[89]/);
  await expect(page.locator('.ritual-phase[data-phase="running"] [data-breath-word]')).toHaveText(/吸气|呼气/);
  await page.waitForTimeout(1200);
  await page.locator('[data-finish]').click();
  await expect(page.locator('[data-done-title]')).toHaveText('这一坐，已安住。');
  await expect(page.locator('[data-done-meta]')).toContainText('静坐 ·');
  await page.locator('.ritual-view [data-again]').click();
  await expect(page.locator('[data-start]')).toBeVisible();
  await closeDialogWithButton(page);

  await page.goto('/#/hall/quiet');
  await page.locator('[data-ritual="breath"]').click();
  await page.locator('[data-start]').click();
  await page.waitForTimeout(700);
  await expect(page.locator('.ritual-phase[data-phase="running"] [data-cycle]')).toContainText('第 1 息');
  await expect(page.locator('.ritual-phase[data-phase="running"] [data-breath-word]')).toHaveText(/吸气|呼气/);
  await page.locator('[data-finish]').click();
  await expect(page.locator('[data-done-title]')).toHaveText('三息已毕');
  await expect(page.locator('[data-done-meta]')).toContainText('/ 3 息');
});

test('三拜需要按住或键盘整次完成，三次后礼毕', async ({ page }) => {
  await openHall(page);
  await page.locator('[data-ritual="bow"]').click();
  const hold = page.locator('[data-hold]');
  await expect(hold).toBeFocused();
  await expect(hold).toHaveText('按住 · 一拜');

  // 鼠标按住不足时长不会完成
  const box = await hold.boundingBox();
  expect(box).not.toBeNull();
  await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(500);
  await page.mouse.up();
  await expect(page.locator('[data-prompt]')).toHaveText('第一拜 · 放下杂念');
  await expect(hold).toHaveText('按住 · 一拜');

  // 完整按住约 2.8 秒完成第一拜
  await page.mouse.down();
  await page.waitForTimeout(3150);
  await page.mouse.up();
  await expect(page.locator('[data-prompt]')).toHaveText('第二拜 · 安顿此心', { timeout: 4000 });
  await expect(hold).toHaveText('按住 · 二拜');

  // 键盘/读屏轻点一次完成一礼
  await hold.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('[data-prompt]')).toHaveText('第三拜 · 起身向前', { timeout: 4000 });
  await hold.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('[data-done-title]')).toHaveText('三拜已毕');
  await expect(page.locator('[data-done-meta]')).toHaveText('三拜 · 礼毕');

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('yinian:v1') ?? '{}'));
  expect(stored.stats.bows).toBe(3);
});

test('免费清香与付费沉香点亮场景，演示支付明确不扣款，刷新后保留', async ({ page }) => {
  await openHall(page);
  await page.locator('[data-action="open-props"]').click();
  await expect(page.locator('.sheet-demo')).toContainText('不会真实扣款');
  await expect(page.locator('[data-prop="free-incense"]')).toContainText('免费');
  await page.locator('[data-prop="free-incense"]').click();
  await expect(page.locator('#app-dialog')).toBeHidden();
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-incense/);

  await page.locator('[data-action="open-props"]').click();
  await page.locator('[data-prop="premium-incense"]').click();
  await expect(page.locator('[data-pay]')).toContainText('（演示）');
  await expect(page.locator('.checkout-notice')).toContainText('不承诺任何现实功效');
  await expect(page.locator('.checkout-notice')).toContainText('不会真实扣款');
  await page.locator('[data-pay]').click();
  await expect(page.locator('.paying-sheet')).toBeVisible();
  await expect(page.locator('#app-dialog')).toBeHidden({ timeout: 5000 });
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-premium/);

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('yinian:v1') ?? '{}'));
  const paid = stored.offerings.find((item: { propId: string }) => item.propId === 'premium-incense');
  expect(paid).toMatchObject({ source: 'demo', amount: 1 });
  expect(stored.stats.prayers).toBe(0);

  await page.reload();
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-premium/);
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-incense/);
});

test('心愿符：写字、预览、确认、化烟、跳过动画、再收进心愿笺', async ({ page }) => {
  await openHall(page, 'tao');
  await page.locator('[data-action="open-props"]').click();
  await page.locator('[data-prop="wish-talisman"]').click();
  await expect(page.locator('[data-talisman-next]')).toBeDisabled();
  await page.locator('[data-talisman-input]').fill('愿此心清静，所念之人安稳。');
  await expect(page.locator('[data-talisman-count]')).toHaveText('13 / 24');
  await expect(page.locator('[data-preview-text]')).toHaveText('愿此心清静，所念之人安稳。');
  await page.locator('[data-talisman-next]').click();
  await expect(page.locator('.checkout-price')).toHaveText('¥2');
  await expect(page.locator('[data-pay]')).toContainText('（演示）');
  await page.locator('[data-pay]').click();
  await expect(page.locator('.burn-canvas')).toBeVisible({ timeout: 5000 });
  await expect(page.locator('[data-burn-actions]')).toBeHidden();
  await page.locator('[data-burn-skip]').click();
  await expect(page.locator('[data-burn-actions]')).toBeVisible({ timeout: 3000 });
  await expect(page.locator('.burn-stage')).toBeHidden();
  await expect(page.locator('[data-burn-saved]')).toBeHidden();
  await page.locator('[data-burn-save]').click();
  await expect(page.locator('[data-burn-saved]')).toContainText('已收进心愿笺');
  await expect(page.locator('[data-burn-save]')).toBeHidden();
  await page.locator('.burn-view [data-close]').last().click();
  await expect(page.locator('#app-dialog')).toBeHidden();

  await page.locator('.hall-top-actions [data-action="open-wishes"]').click();
  await expect(page.locator('.wish-item-text')).toHaveText('愿此心清静，所念之人安稳。');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('yinian:v1') ?? '{}'));
  expect(stored.offerings.some((item: { propId: string }) => item.propId === 'wish-talisman')).toBeFalsy();
});

test('道观长明灯、教堂烛与花、静心室河灯都能点亮并保留', async ({ page }) => {
  await openHall(page, 'tao');
  await buyProp(page, 'long-life-lamp');
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-lamp-1/);

  await openHall(page, 'church');
  await buyProp(page, 'prayer-candle');
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-candle/);
  await buyProp(page, 'lily');
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-lily/);
  await page.reload();
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-candle/);
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-lily/);

  await openHall(page, 'quiet');
  await buyProp(page, 'river-lantern');
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-river-1/);
  await page.reload();
  await expect(page.locator('.hall-backdrop .scene')).toHaveClass(/has-river-1/);

  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('yinian:v1') ?? '{}'));
  expect(stored.offerings.map((item: { propId: string }) => item.propId).sort()).toEqual(
    ['lily', 'long-life-lamp', 'prayer-candle', 'river-lantern'].sort(),
  );
});

test('同类灯烛已亮三件时不再提供付款按钮', async ({ page }) => {
  await page.addInitScript(() => {
    const now = Date.now();
    const offerings = [1, 2, 3].map((index) => ({
      id: `seed-${index}`,
      venueId: 'church',
      propId: 'prayer-candle',
      createdAt: now,
      expiresAt: now + 60 * 60 * 1000,
      source: 'demo',
      amount: 1,
    }));
    localStorage.setItem(
      'yinian:v1',
      JSON.stringify({
        version: 1,
        sound: false,
        wishes: [],
        offerings,
        stats: { calmSeconds: 0, sessions: 0, bows: 0, prayers: 0 },
      }),
    );
  });
  await openHall(page, 'church');
  await page.locator('[data-action="open-props"]').click();
  await page.locator('[data-prop="prayer-candle"]').click();
  await expect(page.locator('.checkout-sheet h2')).toHaveText('祈祷烛已满三件');
  await expect(page.locator('.checkout-notice--limit')).toContainText('不必重复购买');
  await expect(page.locator('[data-pay]')).toHaveCount(0);
  await expect(page.locator('.checkout-total')).toHaveCount(0);
  await page.locator('.checkout-sheet .modal-close').click();
  await expect(page.locator('#app-dialog')).toBeHidden();
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('yinian:v1') ?? '{}'));
  expect(stored.offerings).toHaveLength(3);
});

test('环境声音开关可切换并记住偏好', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('.sound-btn').first();
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(button).toHaveClass(/is-on/);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('yinian:v1') ?? '{}').sound)).toBe(true);

  await page.locator('.venue-card--temple').click();
  await expect(page.locator('.hall-top-actions .sound-btn')).toHaveClass(/is-on/);
  await page.locator('.hall-top-actions .sound-btn').click();
  await expect(page.locator('.hall-top-actions .sound-btn')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.hall-top-actions .sound-btn')).not.toHaveClass(/is-on/);
});

test('关于弹层可清空本机记录', async ({ page }) => {
  await openHall(page);
  await saveWish(page, '清空测试');
  await closeDialogWithButton(page);

  await page.goto('/');
  await page.locator('[data-action="open-about"]').first().click();
  await expect(page.locator('.about-sheet')).toContainText('无需注册或登录');
  page.once('dialog', (dialog) => dialog.accept());
  await page.locator('[data-clear-data]').click();
  await expect(page.locator('#app-dialog')).toBeHidden();
  await expect(page.locator('[data-wish-count]').first()).toHaveAttribute('data-zero', 'true');
  expect(await page.evaluate(() => localStorage.getItem('yinian:v1'))).toBeNull();
  await expect(page.locator('.toast')).toContainText('已清除');
});

test.describe('手机端 390 × 844', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('首页与场景页没有横向溢出，卡片完整可点', async ({ page, errors }) => {
    await page.goto('/');
    const metrics = await page.evaluate(() => ({
      width: window.innerWidth,
      doc: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(metrics.doc).toBeLessThanOrEqual(metrics.width);
    expect(metrics.body).toBeLessThanOrEqual(metrics.width);
    const cards = page.locator('.venue-card');
    await expect(cards).toHaveCount(4);
    for (let i = 0; i < 4; i += 1) {
      const box = await cards.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(390);
    }
    await page.locator('.venue-card--church').click();
    await expect(page.locator('#hall-title')).toBeVisible();
    const hallMetrics = await page.evaluate(() => ({
      width: window.innerWidth,
      doc: document.documentElement.scrollWidth,
    }));
    expect(hallMetrics.doc).toBeLessThanOrEqual(hallMetrics.width);
    await expect(page.locator('.hall-top-actions .sound-btn')).toBeVisible();
  });

  test('静坐弹层在手机视口内，可完成一次并回到场景', async ({ page, errors }) => {
    await openHall(page);
    await page.locator('[data-ritual="sit"]').click();
    const sheet = page.locator('#app-dialog .dialog-card');
    await expect(sheet).toBeVisible();
    await page.waitForTimeout(500);
    const box = await sheet.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(391);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(845);
    await page.locator('[data-start]').click();
    await page.waitForTimeout(900);
    await page.locator('[data-finish]').click();
    await expect(page.locator('[data-done-title]')).toHaveText('这一坐，已安住。');
    await page.locator('.ritual-phase[data-phase="done"] [data-close]').click();
    await expect(page.locator('#app-dialog')).toBeHidden();
    expect(errors).toEqual([]);
  });

  test('手机端可完成心愿符流程，心愿可保存', async ({ page }) => {
    await openHall(page, 'tao');
    await page.locator('[data-action="open-props"]').click();
    await page.locator('[data-prop="wish-talisman"]').click();
    await page.locator('[data-talisman-input]').fill('愿所念之人安稳。');
    await page.locator('[data-talisman-next]').scrollIntoViewIfNeeded();
    await page.locator('[data-talisman-next]').click();
    await page.locator('[data-pay]').click();
    await expect(page.locator('.burn-canvas')).toBeVisible({ timeout: 5000 });
    await page.locator('[data-burn-skip]').click();
    await expect(page.locator('[data-burn-save]')).toBeVisible({ timeout: 3000 });
    await page.locator('[data-burn-save]').click();
    await page.locator('.burn-view [data-close]').last().click();
    await expect(page.locator('#app-dialog')).toBeHidden();
    await page.locator('.hall-top-actions [data-action="open-wishes"]').click();
    await expect(page.locator('.wish-item-text')).toHaveText('愿所念之人安稳。');
    const sheet = page.locator('#app-dialog .dialog-card');
    await page.waitForTimeout(500);
    const box = await sheet.boundingBox();
    expect(box!.x + box!.width).toBeLessThanOrEqual(391);
    expect(box!.y + box!.height).toBeLessThanOrEqual(845);
  });
});
