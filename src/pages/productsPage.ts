import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly inventoryItems: Locator;
    readonly shoppingCartLink: Locator;
    readonly shoppingCartBadge: Locator;
    readonly productImages: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('.title');
        this.inventoryItems = page.locator('.inventory_item');
        this.shoppingCartLink = page.locator('.shopping_cart_link');
        this.shoppingCartBadge = page.locator('.shopping_cart_badge');
        this.productImages = page.locator('.inventory_item img');
    }

    async isOnProductsPage(): Promise<boolean> {
        const title = await this.pageTitle.textContent();
        return title === 'Products';
    }

    async addProductToCart(productName: string) {
        const product = this.page.locator('.inventory_item').filter({ hasText: productName });
        const addToCartButton = product.locator('button[id^="add-to-cart"]');
        await addToCartButton.click();
    }

    async addProductToCartByIndex(index: number) {
        const addToCartButtons = this.page.locator('button[id^="add-to-cart"]');
        await addToCartButtons.nth(index).click();
    }

    async getCartItemCount(): Promise<string> {
        if (await this.shoppingCartBadge.isVisible()) {
            return await this.shoppingCartBadge.textContent() || '0';
        }
        return '0';
    }

    async goToCart() {
        await this.shoppingCartLink.click();
    }

    async getProductNames(): Promise<string[]> {
        const productNames = await this.page.locator('.inventory_item_name').allTextContents();
        return productNames;
    }

    async getProductImageSrcs(): Promise<string[]> {
        const count = await this.productImages.count();
        const srcs: string[] = [];

        for (let i = 0; i < count; i++) {
            const src = await this.productImages.nth(i).getAttribute('src');
            if (src) {
                srcs.push(src);
            }
        }

        return srcs;
    }

}
