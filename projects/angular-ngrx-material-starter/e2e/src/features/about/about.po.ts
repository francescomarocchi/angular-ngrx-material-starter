import { Page } from '@playwright/test';

export class AboutPage {
  constructor(private page: Page) {}

  async navigateTo() {
    await this.page.goto('/about');
  }

  async getParagraphText() {
    return await this.page.textContent('h1');
  }

  async getGettingStarted() {
    return this.page.locator('.get-started');
  }

  async getActionButton(idx: number) {
    return this.page.locator('.actions a').nth(idx);
  }
}
