import { expect, test } from '@playwright/test';

test.describe('Form Page', () => {
  test('saves and restores the form', async ({ page }) => {
    await page.goto('/examples/form');

    const username = page.locator('#username');
    await username.fill('angular');
    await page.getByRole('button', { name: /save/i }).click();

    await page.reload();
    await expect(page.locator('#username')).toHaveValue('angular');
  });
});
