import { test as base } from './pageFixtures';
import { users } from '../test-data/uiData';

type AuthFixtures = {
    login: void;
};

export const test = base.extend<AuthFixtures>({

    login: async ({ loginPage }, use) => {

        await loginPage.navigate();

        await loginPage.login(
            users.standard.username,
            users.standard.password
        );

        await use();

    }

});

export { expect } from './pageFixtures';