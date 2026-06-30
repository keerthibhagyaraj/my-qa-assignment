import { test, expect } from '../../fixtures/apiFixtures';
import { createUser } from '../../test-data/apiData';

test('should create a user and demonstrate API chaining', async ({ usersApi }) => {

    const createResponse = await usersApi.createUser(createUser);

    expect(createResponse.status()).toBe(201);
    const createResponseBody = await createResponse.json();

    expect(createResponseBody.name).toBe(createUser.name);
    expect(createResponseBody.job).toBe(createUser.job);
    expect(createResponseBody.id).toBeTruthy();
    expect(createResponseBody.createdAt).toBeTruthy();

    const createdUserId = createResponseBody.id;

    // Here implemented API chaining using the created user ID as input for the next request.
    const getUserResponse = await usersApi.getUser(createdUserId);

    expect(getUserResponse.status()).toBe(200);
    const getUserResponseBody = await getUserResponse.json();
    expect(getUserResponseBody.data.id).toBe(createdUserId);
});