import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const [prefix, title, categoryNav] of [['', '观测手记', '博客分类'], ['/en', 'Field Notes', 'Blog categories']] as const) {
  test(`${title}: archive and three categories work without JavaScript`, async ({ browser, isMobile }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: isMobile ? 390 : 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${test.info().project.use.baseURL}${prefix}/`);
    await expect(page.locator('h1')).toHaveText(title);
    if (await page.locator('.archive').count()) {
      const first = await page.locator('.archive .row').first().getAttribute('href');
      await expect(page.locator('.actions .btn-primary')).toHaveAttribute('href', first!);
    } else {
      await expect(page.locator('.shelf a[rel="external"]')).toHaveCount(3);
      await expect(page.locator('.seg-n')).toHaveCount(0);
    }
    const nav = page.getByRole('navigation', { name: categoryNav });
    await expect(nav.locator('a')).toHaveCount(4);
    for (const category of ['tech', 'study', 'research']) {
      await nav.locator(`a[href="${prefix}/category/${category}/"]`).click();
      await expect(page).toHaveURL(new RegExp(`${prefix}/category/${category}/$`));
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
      await expect(page.locator('.actions a[href$="rss.xml"]')).toHaveAttribute('href', `${prefix}/category/${category}/rss.xml`);
      const size = await page.evaluate(() => ({ body: document.body.scrollWidth, viewport: innerWidth }));
      expect(size.body).toBeLessThanOrEqual(size.viewport);
    }
    await context.close();
  });

  test(`${title}: overall and category feeds are valid even with no posts`, async ({ request, page }) => {
    for (const path of [`${prefix}/rss.xml`, ...['tech', 'study', 'research'].map((c) => `${prefix}/category/${c}/rss.xml`)]) {
      const response = await request.get(path);
      expect(response.ok()).toBe(true);
      expect(response.headers()['content-type']).toContain('xml');
      const xml = await response.text();
      const feed = await page.evaluate((source) => {
        const doc = new DOMParser().parseFromString(source, 'text/xml');
        return { valid: !doc.querySelector('parsererror'), root: doc.documentElement.tagName, channel: doc.querySelectorAll('channel').length };
      }, xml);
      expect(feed).toEqual({ valid: true, root: 'rss', channel: 1 });
    }
  });
}

test('blog archive meets contrast and navigation checks in both themes', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => { document.documentElement.dataset.marks = 'off'; });
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual([]);
  }
});
