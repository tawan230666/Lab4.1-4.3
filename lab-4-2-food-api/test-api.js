// Smoke-tests the Food API: starts the server, calls each endpoint, then exits.
// Usage: npm test
const { spawn } = require('child_process');
const assert = require('assert/strict');

const PORT = 3123;
const BASE = `http://localhost:${PORT}`;

async function waitForServer(retries = 30) {
  for (let i = 0; i < retries; i++) {
    try { await fetch(`${BASE}/api/stats`); return; } catch { await new Promise((r) => setTimeout(r, 200)); }
  }
  throw new Error('Server did not start');
}

async function check(name, fn) {
  try { await fn(); console.log(`✓ ${name}`); }
  catch (err) { console.error(`✗ ${name}: ${err.message}`); process.exitCode = 1; }
}

(async () => {
  const server = spawn(process.execPath, ['server.js'], { env: { ...process.env, PORT }, stdio: 'ignore' });
  try {
    await waitForServer();
    const get = async (path) => { const r = await fetch(BASE + path); return { status: r.status, body: await r.json() }; };

    await check('lists all foods', async () => {
      const { status, body } = await get('/api/foods');
      assert.equal(status, 200);
      assert.ok(body.data.length > 0);
    });
    await check('gets one food by id', async () => {
      const { status, body } = await get('/api/foods/1');
      assert.equal(status, 200);
      assert.equal(body.data.id, 1);
    });
    await check('returns 404 for a missing food', async () => {
      assert.equal((await get('/api/foods/99999')).status, 404);
    });
    await check('filters by max price', async () => {
      const { body } = await get('/api/foods?maxPrice=100');
      assert.ok(body.data.every((f) => f.price <= 100));
    });
    await check('returns a random food', async () => {
      assert.equal((await get('/api/foods/random/item')).status, 200);
    });
    await check('serves stats and docs', async () => {
      assert.equal((await get('/api/stats')).status, 200);
      assert.equal((await get('/api/docs')).status, 200);
    });
  } finally {
    server.kill();
  }
})();
