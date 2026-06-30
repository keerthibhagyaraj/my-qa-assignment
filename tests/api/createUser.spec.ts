import { test, expect } from '../../fixtures/apiFixtures';
import { createUser } from '../../test-data/apiData';

test('create a new user successfully', async ({ usersApi }) => {

  const response = await usersApi.createUser(createUser);

    expect(response.status()).toBe(201);
    const responseBody = await response.json();

    expect(responseBody).toHaveProperty('name');
    expect(responseBody).toHaveProperty('job');
    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('createdAt');

    expect(responseBody.name).toBe(createUser.name);
    expect(responseBody.job).toBe(createUser.job);

    expect(responseBody.id).toBeTruthy();
    expect(responseBody.createdAt).toBeTruthy();

    expect(new Date(responseBody.createdAt).toString()).not.toBe('Invalid Date');

});