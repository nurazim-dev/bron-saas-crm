import { test, expect } from '@playwright/test';

test('Design tokens keep both themes readable and preserve keyboard navigation', async ({
  page,
  request,
}) => {
  expect((await request.get('/dev/components')).status()).toBe(404);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await expect(page.locator('.skip-link')).toBeInViewport();
  for (const theme of ['light', 'dark']) {
    await page.evaluate((t) => {
      document.documentElement.classList.toggle('dark', t === 'dark');
    }, theme);
    const scores = await page.evaluate(() => {
      const css = getComputedStyle(document.documentElement);
      function luminance(key: string) {
        const color = css.getPropertyValue('--' + key).trim();
        const hex =
          color.length === 4 ? '#' + [...color.slice(1)].map((c) => c + c).join('') : color;
        if (!/^#[0-9a-f]{6}$/i.test(hex)) throw Error('Expected 6-digit color for ' + key);
        return [0.2126, 0.7152, 0.0722].reduce((sum, k, i) => {
          const c = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
          return sum + k * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        }, 0);
      }
      const ratio = (a: string, b: string) => {
        const x = luminance(a),
          y = luminance(b);
        return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      };
      return {
        text: ratio('foreground', 'background'),
        muted: ratio('muted-foreground', 'background'),
        primary: ratio('primary-foreground', 'primary'),
        link: ratio('primary', 'card'),
        nav: ratio('sidebar-accent-foreground', 'sidebar-accent'),
        success: ratio('success', 'card'),
        warning: ratio('warning', 'card'),
        error: ratio('danger', 'card'),
        info: ratio('info', 'card'),
        focus: ratio('ring', 'card'),
        input: ratio('input', 'card'),
      };
    });
    for (const [key, value] of Object.entries(scores))
      expect(value, theme + ' ' + key).toBeGreaterThanOrEqual(
        ['focus', 'input'].includes(key) ? 3 : 4.5,
      );
    for (const width of [360, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 820 });
      await expect(page.locator('header .zapis-logo')).toBeVisible();
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBe(width);
    }
  }
});
