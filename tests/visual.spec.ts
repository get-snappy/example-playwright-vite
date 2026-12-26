import { createSnap, snap } from '@get-snappy/playwright';
import { expect, test } from '@playwright/test';

test('overview dashboard across desktop and mobile viewports', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Visual Regression Overview' })).toBeVisible();

  await snap(page, 'Dashboard - Responsive', {
    full_page: true,
    mask: ['[data-testid="live-clock"]'],
    dimensions: [
      { width: 1280, height: 720 },
      { width: 375, height: 812 },
    ],
  });
});

test('overview dashboard in dark mode', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Visual Regression Overview' })).toBeVisible();

  await snap(page, 'Dashboard - Dark Mode', {
    full_page: true,
    dark_mode: true,
    mask: ['[data-testid="live-clock"]'],
    dimensions: [{ width: 1280, height: 720 }],
  });
});

test('interactive settings form preserves live input values', async ({ page }, testInfo) => {
  const takeSnap = createSnap(testInfo, {
    full_page: true,
    mask: ['[data-testid="live-clock"]'],
    dimensions: [{ width: 1280, height: 720 }],
  });

  await page.goto('/');
  await page.getByRole('button', { name: 'Settings' }).click();
  await expect(page.getByRole('heading', { name: 'Project Settings' })).toBeVisible();

  await page.getByLabel('Project Name').fill('Get Snappy Production');
  await page.getByLabel('Notification Webhook').fill('https://hooks.snappy.dev/builds');
  await page.getByLabel('Review Channel').selectOption('slack');
  await page.getByRole('button', { name: 'Save Settings' }).click();
  await expect(page.getByText('Settings saved')).toBeVisible();

  await takeSnap(page, 'filled');
});
