import { test, expect } from '../../fixtures/apiFixtures';

test('get users from page 2', async ({ usersApi }) => {

    const response = await usersApi.getUsers(2);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('data');
    expect(Array.isArray(responseBody.data)).toBe(true);
    expect(responseBody.data.length).toBeGreaterThan(0);

    for (const user of responseBody.data) {

        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('email');
        expect(user).toHaveProperty('first_name');
        expect(user).toHaveProperty('last_name');

        expect(user.id).toBeTruthy();
        expect(user.email).toBeTruthy();
        expect(user.first_name).toBeTruthy();
        expect(user.last_name).toBeTruthy();

    }

});