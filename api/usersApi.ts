import { APIRequestContext } from '@playwright/test';

export class UsersApi {

    constructor(private request: APIRequestContext) {}

    async getUsers(page: number) {
  return await this.request.get(
    `${process.env.API_BASE_URL}/api/users?page=${page}`,
    {
      headers: {
        'x-api-key': process.env.API_KEY!
      }
    }
  );
}

    async createUser(data: object) {
  return await this.request.post(
    `${process.env.API_BASE_URL}/api/users`,
    {
      headers: {
        'x-api-key': process.env.API_KEY!
      },
      data
    }
  );
}

async getUser(userId: string) {
  return this.request.get(
    `${process.env.API_BASE_URL}/api/users/${userId}`,
    {
      headers: {
        'x-api-key': process.env.API_KEY!
      }
    }
  );
}
}