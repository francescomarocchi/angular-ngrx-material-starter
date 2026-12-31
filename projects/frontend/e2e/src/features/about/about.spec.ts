import { expect, test } from '@playwright/test';
import { AboutPage } from './about.po';

test.describe('About Page', () => {
  let page: AboutPage;

  test.beforeEach(async ({ page: browserPage }) => {
    page = new AboutPage(browserPage);
    await page.navigateTo();
  });

  test('should display the starter title', async () => {
    const text = await page.getParagraphText();
    expect(text?.trim()).toBe('Angular NgRx Material Starter');
  });

  test('should have a "Getting Started" section', async () => {
    const gettingStarted = await page.getGettingStarted();
    await expect(gettingStarted).toBeVisible();
  });

  test('should have action buttons', async () => {
    const actionButton = await page.getActionButton(0);
    await expect(actionButton).toBeVisible();
  });
});
