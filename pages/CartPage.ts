import { Page, Locator, expect } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    readonly cartTitle: Locator;
     readonly itemName: Locator;
     readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartTitle = page.getByTestId('title');
        this.itemName = page.getByTestId('inventory-item-name');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
    }

    async verifyCartPage() {
        await expect(this.page).toHaveURL(/cart.html/);
        await expect(this.cartTitle).toBeVisible();
    }

    async verifyProduct(productName: string) {
        await expect(this.itemName.filter({ hasText: productName })).toBeVisible();
    }
    async verifyCartCount(count: number) {
        await expect(this.cartBadge).toHaveText(count.toString());
    }
}