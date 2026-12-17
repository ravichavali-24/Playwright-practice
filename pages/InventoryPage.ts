import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly backpackTitle: Locator;
    readonly addToCartButton: Locator;
    readonly removeButton: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.backpackTitle = page.locator('.inventory_item_name', { hasText: 'Sauce Labs Backpack' });
        this.addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async addBackpackToCart() {
        await this.addToCartButton.click();
    }
}
