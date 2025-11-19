import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly cartItemNames: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.cartItemNames = page.locator('.inventory_item_name');
    }

    async isOnCartPage(): Promise<boolean> {
        const title = await this.pageTitle.textContent();
        return title === 'Your Cart';
    }

    async getCartItemsCount(): Promise<number> {
        return await this.cartItems.count();
    }

    async getCartItemNames(): Promise<string[]> {
        return await this.cartItemNames.allTextContents();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    async isProductInCart(productName: string): Promise<boolean> {
        const itemNames = await this.getCartItemNames();
        return itemNames.includes(productName);
    }
}
