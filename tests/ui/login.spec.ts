import { test } from '../../fixtures/pageFixtures';
import { users } from '../../test-data/uiData';

test('Standard user should login successfully', async ({loginPage,productsPage}) => {

  await loginPage.navigate();

  await loginPage.login(users.standard.username, users.standard.password);

  await productsPage.verifyProductsPage();
});


test('Locked out user should see error message and remain on login page', async ({loginPage}) => {

    await loginPage.navigate();

    await loginPage.login(
        users.locked.username,
        users.locked.password
    );

    await loginPage.verifyLockedOutUserError();

});
