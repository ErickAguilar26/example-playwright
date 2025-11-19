import { Page, Locator } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async isOnCheckoutCompletePage(): Promise<boolean> {
    const title = await this.pageTitle.textContent();
    return title === 'Checkout: Complete!';
  }

  async getCompleteHeader(): Promise<string> {
    return await this.completeHeader.textContent() || '';
  }

  async getCompleteText(): Promise<string> {
    return await this.completeText.textContent() || '';
  }

  async isOrderComplete(): Promise<boolean> {
    const header = await this.getCompleteHeader();
    return header.includes('Thank you for your order');
  }

  async backToHome() {
    await this.backHomeButton.click();
  }
}
