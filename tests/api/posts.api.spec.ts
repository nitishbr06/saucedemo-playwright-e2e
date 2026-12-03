import { test, expect } from '../fixtures/api-fixtures';
import { postSchema } from './schemas/post.schema';
import { validateSchema } from './utils/schema-validator';
import { errorSchema } from './schemas/error.schema';

test.describe('Posts API Tests', () => {

  test('GET - Retrieve a post successfully', async ({ api }) => {
    const response = await api.get('/posts/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    validateSchema(postSchema, body);

    expect(body).toMatchObject({
      userId: 1,
      id: 1,
      title: expect.any(String),
      body: expect.any(String)
    });
  });

  test('GET - Retrieve posts filtered by user ID', async ({ api }) => {
    const response = await api.get('/posts?userId=1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);

    for (const post of body) {
        validateSchema(postSchema, post);
    }

    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    for (const post of body) {
      expect(post.userId).toBe(1);
    }
  });

  test('POST - Create a new post', async ({ api }) => {
    const newPost = {
      title: 'Playwright API Automation',
      body: 'Testing POST requests using Playwright',
      userId: 1
    };

    const response = await api.post('/posts', {
      data: newPost
    });

    expect(response.status()).toBe(201);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    validateSchema(postSchema, body);

    expect(body).toMatchObject({
      ...newPost,
      id: expect.any(Number)
    });
  });

  test('POST - Accept a post without a title', async ({ api }) => {
  const response = await api.post('/posts', {
    data: {
      userId: 1,
      body: 'Test body without title'
    }
  });

  expect(response.status()).toBe(201);
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();

  expect(body.userId).toBe(1);
  expect(body.body).toBe('Test body without title');
  expect(body.id).toBe(101);
  expect(body).not.toHaveProperty('title');
});

test('POST - Accept a post without a body', async ({ api }) => {
  const response = await api.post('/posts', {
    data: {
      userId: 1,
      title: 'Test post without body'
    }
  });

  expect(response.status()).toBe(201);
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();

  expect(body.userId).toBe(1);
  expect(body.title).toBe('Test post without body');
  expect(body.id).toBe(101);
  expect(body).not.toHaveProperty('body');
});

  test('PUT - Replace an existing post', async ({ api }) => {
    const updatedPost = {
      id: 1,
      title: 'Updated Playwright Title',
      body: 'Updated post content',
      userId: 1
    };

    const response = await api.put('/posts/1', {
      data: updatedPost
    });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    validateSchema(postSchema, body);

    expect(body).toMatchObject(updatedPost);
  });

  test('PATCH - Partially update a post', async ({ api }) => {
    const response = await api.patch('/posts/1', {
      data: {
        title: 'Partially Updated Title'
      }
    });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();
    validateSchema(postSchema, body);


    expect(body.title).toBe('Partially Updated Title');
    expect(body.id).toBe(1);
  });

  test('DELETE - Delete an existing post', async ({ api }) => {
    const response = await api.delete('/posts/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
  });

 test('GET - Return 404 for an invalid post', async ({ api }) => {
  const response = await api.get('/posts/999999');

  expect(response.status()).toBe(404);
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();

  validateSchema(errorSchema, body);
  expect(body).toEqual({});
});

test('GET - Return 404 for a non-numeric post ID', async ({ api }) => {
  const response = await api.get('/posts/abc');

  expect(response.status()).toBe(404);
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();

  validateSchema(errorSchema, body);
  expect(body).toEqual({});
});

test('GET - Return an empty array for an unknown user ID', async ({ api }) => {
  const response = await api.get('/posts?userId=999999');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();

  expect(Array.isArray(body)).toBe(true);
  expect(body).toHaveLength(0);
});

test('Schema validation - Reject an invalid post response', async () => {
  const invalidPost = {
    userId: 'invalid-user-id',
    id: 1,
    title: 'Test title',
    body: 'Test body'
  };

  expect(() => validateSchema(postSchema, invalidPost)).toThrow(
    'API response schema validation failed'
  );
});

});
