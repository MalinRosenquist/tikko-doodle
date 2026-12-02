import { test, expect } from '@playwright/test';
import { config } from '@/game/gameConfig';

test('shows currencies, plant, panel and buy button on load', async ({ page }) => {
  await page.goto('/');

  const coinDisplay = page.getByTestId('coin-display');
  const cloverDisplay = page.getByTestId('clover-display');
  const entityButton = page.getByTestId('entity-button');
  const progressPanel = page.getByTestId('progress-panel');
  const subStepButton = page.getByTestId('purchase-sub-step-button');

  await expect(coinDisplay).toBeVisible();
  await expect(cloverDisplay).toBeVisible();
  await expect(entityButton).toBeVisible();
  await expect(progressPanel).toBeVisible();
  await expect(subStepButton).toBeVisible();
});

test('clicking entity increases coins and progress bar', async ({ page }) => {
  await page.goto('/');

  const coinDisplay = page.getByTestId('coin-display');
  const entityButton = page.getByTestId('entity-button');
  const progressBar = page.getByTestId('progress-bar');
  const subStepButton = page.getByTestId('purchase-sub-step-button');

  await expect(coinDisplay).toHaveText('0');
  await expect(progressBar).toHaveAttribute('value', '0');
  await expect(subStepButton).toBeDisabled();

  while (await subStepButton.isDisabled()) {
    await entityButton.click();
  }

  await subStepButton.click();
  await expect(progressBar).toHaveAttribute('value', '1');
});
