import { test } from '../../fixtures/authFixtures';
import { users, products } from '../../test-data/uiData';


test('add two products and cart badge should display 2', async ({productsPage, cartPage, login}) => {
    
    await productsPage.verifyProductsPage();

    await productsPage.addProducts([
        products.backpackLinkText,
        products.bikeLightLinkText
    ]);
    await productsPage.openCart();
    await cartPage.verifyCartCount(2);
    await cartPage.verifyProduct(products.backpackName);
    await cartPage.verifyProduct(products.bikeLightName);

});