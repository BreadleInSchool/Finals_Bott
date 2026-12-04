import { expect, test } from '@playwright/test';

test('shows the storefront and navigates to the menu', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Good bread\.\s*Good days\./ })).toBeVisible();

  await page.getByRole('link', { name: 'Explore Menu' }).click();
  await expect(page.getByRole('heading', { name: 'Something freshly baked?' })).toBeVisible();
});
