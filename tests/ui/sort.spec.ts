import { test } from '../../fixtures/authFixtures';
import { products } from '../../test-data/uiData';

test('Should sort products by price from low to high', async ({productsPage, login}) => {

    await productsPage.verifyProductsPage();
    await productsPage.sortProducts(products.priceLowToHigh);
    await productsPage.verifyLowestPriceFirst();

});