
import { test as base, expect, APIRequestContext } from '@playwright/test';

type APIFixtures = {
  api: APIRequestContext;
};

export const test = base.extend<APIFixtures>({
  api: async ({ request }, use) => {
    await use(request);
  }
});

export { expect };
