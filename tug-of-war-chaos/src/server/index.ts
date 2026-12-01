þimport { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { createServer, getServerPort, reddit, redis } from '@devvit/web/server';

const app = new Hono();

app.get('/api/leaderboard', async (c) => {
  try {
    const username = (await reddit.getCurrentUsername()) ?? 'Commander';
    const raw = await redis.zRange('orbit_leaderboard', 0, 9, { by: 'rank', reverse: true });
    const list = raw.map((item) => ({ name: item.member, score: item.score }));
    return c.json({ username, list });
  } catch {
    return c.json({ username: 'Commander', list: [] });
  }
});

app.post('/api/score', async (c) => {
  try {
    const { stars, gems } = await c.req.json();
    const username = (await reddit.getCurrentUsername()) ?? 'Commander';
    const total = Number(stars || 0) * 10 + Number(gems || 0) * 5;
    const prev = await redis.zScore('orbit_leaderboard', username);
    if (!prev || total > prev) {
      await redis.zAdd('orbit_leaderboard', { member: username, score: total });
    }
    return c.json({ ok: true, total });
  } catch {
    return c.json({ ok: false });
  }
});

const server = createServer(app);
serve({ fetch: app.fetch, port: getServerPort(), createServer: () => server });
