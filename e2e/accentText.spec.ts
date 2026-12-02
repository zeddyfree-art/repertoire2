import { expect, test, type Page } from '@playwright/test';
import { go, start, textContrast } from './helpers';

// In the dark theme the accent is a light green, so text on an accent fill must be dark to stay readable.

async function darkTheme(page: Page) {
  await page.getByRole('button', { name: 'Dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
}

test('dark theme: a primary button reads at 4.5:1 contrast or more', async ({ page }) => {
  await start(page);
  await darkTheme(page);
  await page.locator('nav.nav button[title="Skills"]').click();
  await expect(page.locator('.btn.primary').first()).toBeVisible();
  expect(await textContrast(page, '.btn.primary')).toBeGreaterThanOrEqual(4.5);
});

test('dark theme: the selected theme button reads at 4.5:1 contrast or more', async ({ page }) => {
  await start(page);
  await darkTheme(page);
  expect(await textContrast(page, '.studio-appearance-toggle button.on')).toBeGreaterThanOrEqual(4.5);
});

test('dark theme: the active Skills tab reads at 4.5:1 contrast or more', async ({ page }) => {
  await start(page);
  await darkTheme(page);
  await page.locator('nav.nav button[title="Skills"]').click();
  await expect(page.locator('.tc-tab.active')).toBeVisible();
  expect(await textContrast(page, '.tc-tab.active')).toBeGreaterThanOrEqual(4.5);
});

test('dark theme: the count of drawings on Build reads at 4.5:1 contrast or more', async ({ page }) => {
  await start(page, { name: 'Slav – Black', side: 'black', pgn: '1. d4 d5 *' });
  await darkTheme(page);
  await go(page, 'Build');
  // Draw an arrow, as on Lichess: right-click on one square and drag to another.
  const box = (await page.locator('.build cg-board').boundingBox())!;
  const size = box.width / 8;
  await page.mouse.move(box.x + 0.5 * size, box.y + 0.5 * size);
  await page.mouse.down({ button: 'right' });
  await page.mouse.move(box.x + 0.5 * size, box.y + 3.5 * size, { steps: 5 });
  await page.mouse.up({ button: 'right' });
  await expect(page.locator('.build .pip')).toHaveText('1');
  expect(await textContrast(page, '.build .pip')).toBeGreaterThanOrEqual(4.5);
});
