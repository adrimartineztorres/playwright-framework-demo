const { test, expect } = require('@playwright/test');

test.describe('API /posts', () => {
  test('GET lista devuelve 100 posts', async ({ request }) => {
    const res = await request.get('/posts');
    expect(res.status()).toBe(200);
    expect(await res.json()).toHaveLength(100);
  });

  test('GET por id devuelve el esquema esperado', async ({ request }) => {
    const res = await request.get('/posts/1');
    expect(res.ok()).toBeTruthy();
    expect(await res.json()).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test('GET de un id inexistente devuelve 404', async ({ request }) => {
    expect((await request.get('/posts/99999')).status()).toBe(404);
  });

  test('POST crea un recurso', async ({ request }) => {
    const res = await request.post('/posts', { data: { title: 'qa', body: 'demo', userId: 1 } });
    expect(res.status()).toBe(201);
    expect(await res.json()).toMatchObject({ title: 'qa', userId: 1 });
  });
});
