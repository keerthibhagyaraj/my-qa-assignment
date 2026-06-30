import { test } from '../../fixtures/authFixtures';
import { checkout, products } from '../../test-data/uiData';

test('User should complete checkout successfully', async ({productsPage,cartPage,checkoutPage, login}) => {

    await productsPage.verifyProductsPage();
    await productsPage.addProducts([
        products.backpackLinkText,
        products.bikeLightLinkText
    ]);

    await productsPage.openCart();
    await cartPage.verifyCartPage();
    await cartPage.verifyCartCount(2);
    await cartPage.verifyProduct(products.backpackName);
    await cartPage.verifyProduct(products.bikeLightName);
    await checkoutPage.clickCheckout();
    await checkoutPage.enterInformation(
        checkout.firstName,
        checkout.lastName,
        checkout.postalCode
    );

    await checkoutPage.finishOrder();
    await checkoutPage.verifyOrderSuccess();

});