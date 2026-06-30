import { test as base, expect } from '@playwright/test';
import { UsersApi } from '../api/usersApi';

type ApiFixtures = {

    usersApi: UsersApi;

};

export const test = base.extend<ApiFixtures>({

    usersApi: async ({ request }, use) => {

        await use(new UsersApi(request));

    }

});

export { expect };