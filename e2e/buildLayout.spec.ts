import { expect, test, type Page } from '@playwright/test';
import { go, move, start, textContrast } from './helpers';

const SLAV_SAMPLE = '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 a6 *';

async function openBuild(page: Page) {
  await start(page, { name: 'Slav – Black', side: 'black', pgn: SLAV_SAMPLE });
  await go(page, 'Build');
  await expect(page.locator('.build cg-board')).toBeVisible();
}

/** How far the board pokes out of its card on each side, in pixels (0 when it sits inside). */
async function boardOverflow(page: Page) {
  const card = (await page.locator('.build .board-area').boundingBox())!;
  const board = (await page.locator('.build .board-wrap').boundingBox())!;
  return {
    left: Math.max(0, card.x - board.x),
    right: Math.max(0, board.x + board.width - (card.x + card.width)),
  };
}

/** Whether the side panel sits to the right of the board card, as it should on screens wider than 900 px. */
async function panelBesideBoard(page: Page) {
  const card = (await page.locator('.build .board-area').boundingBox())!;
  const panel = (await page.locator('.build .side-panel').boundingBox())!;
  return panel.x >= card.x + card.width && panel.y < card.y + card.height;
}

test('Build: the board, with its eval bar, stays inside its card on a wide screen', async ({ page }) => {
  await page.setViewportSize({ width: 2000, height: 1000 });
  await openBuild(page);
  await expect(page.locator('.build .eval-bar')).toBeVisible();
  expect(await boardOverflow(page)).toEqual({ left: 0, right: 0 });
  expect(await panelBesideBoard(page)).toBe(true);
});

test('Build: the board stays inside its card between 901 and 1100 px wide', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 800 });
  await openBuild(page);
  expect(await boardOverflow(page)).toEqual({ left: 0, right: 0 });
  expect(await panelBesideBoard(page)).toBe(true);
});

for (const theme of ['Light', 'Dark'] as const) {
  test(`Build: the current move in the line reads at 4.5:1 contrast or more in the ${theme.toLowerCase()} theme`, async ({ page }) => {
    await openBuild(page);
    await page.getByRole('button', { name: `${theme} theme` }).click();
    await move(page, 'd2', 'd4');
    await move(page, 'd7', 'd5');
    await expect(page.locator('.line-move.current')).toHaveText('d5');
    expect(await textContrast(page, '.line-move.current')).toBeGreaterThanOrEqual(4.5);
  });
}
