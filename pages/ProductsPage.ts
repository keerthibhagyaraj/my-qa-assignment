import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {

    readonly page: Page;
    readonly productsTitle: Locator;
    readonly cartIcon: Locator;
    readonly sortDropdown: Locator;
    readonly productPrices: Locator;

    constructor(page: Page) {
        this.page = page;

        this.productsTitle = page.getByTestId('title');
        this.cartIcon = page.getByTestId('shopping-cart-link');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.productPrices = page.getByTestId('inventory-item-price');
        
    }

    async verifyProductsPage() {
        await expect(this.page).toHaveURL(/inventory.html/);
        await expect(this.productsTitle).toBeVisible();
        await expect(this.productsTitle).toHaveText('Products');
    }
    async addProducts(productIds: string[]) {
        for (const product of productIds) {
            await this.page.getByTestId(`add-to-cart-${product}`).click();
        }
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async sortProducts(sortOption: string) {
    await this.sortDropdown.selectOption(sortOption);
}

async verifyLowestPriceFirst() {
    const prices = await this.productPrices.allTextContents();
    const actualPrices = prices.map(price =>
        parseFloat(price.replace('$', ''))
    );

    const sortedPrices = actualPrices.slice();
    sortedPrices.sort((a, b) => a - b);
    await expect(actualPrices[0]).toBe(sortedPrices[0]);

}
}