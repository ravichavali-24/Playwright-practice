import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('Verify adding Sauce Labs Backpack to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.backpackTitle).toBeVisible();
    await expect(inventoryPage.addToCartButton).toBeVisible();
    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.removeButton).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
});