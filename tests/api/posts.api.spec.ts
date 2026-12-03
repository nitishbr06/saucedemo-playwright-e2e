import { test, expect } from '@playwright/test';

test.describe('Posts API Tests', () => {

  test('GET - Retrieve a post successfully', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toMatchObject({
      userId: 1,
      id: 1,
      title: expect.any(String),
      body: expect.any(String)
    });
  });

  test('GET - Retrieve posts filtered by user ID', async ({ request }) => {
    const response = await request.get('/posts?userId=1');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);

    for (const post of body) {
      expect(post.userId).toBe(1);
    }
  });

  test('POST - Create a new post', async ({ request }) => {
    const newPost = {
      title: 'Playwright API Automation',
      body: 'Testing POST requests using Playwright',
      userId: 1
    };

    const response = await request.post('/posts', {
      data: newPost
    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toMatchObject({
      ...newPost,
      id: expect.any(Number)
    });
  });

  test('PUT - Replace an existing post', async ({ request }) => {
    const updatedPost = {
      id: 1,
      title: 'Updated Playwright Title',
      body: 'Updated post content',
      userId: 1
    };

    const response = await request.put('/posts/1', {
      data: updatedPost
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toMatchObject(updatedPost);
  });

  test('PATCH - Partially update a post', async ({ request }) => {
    const response = await request.patch('/posts/1', {
      data: {
        title: 'Partially Updated Title'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.title).toBe('Partially Updated Title');
    expect(body.id).toBe(1);
  });

  test('DELETE - Delete an existing post', async ({ request }) => {
    const response = await request.delete('/posts/1');

    expect(response.status()).toBe(200);
  });

  test('GET - Return 404 for an invalid post', async ({ request }) => {
    const response = await request.get('/posts/999999');

    expect(response.status()).toBe(404);
  });

});
