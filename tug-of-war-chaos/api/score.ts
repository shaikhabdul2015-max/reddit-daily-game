const URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';

async function redisCmd(args: (string | number)[]) {
  const res = await fetch(URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  return res.json();
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { stars, gems, username, team } = body;
    const player = (username || 'Commander').toString().slice(0, 20);
    const total = Number(stars || 0) * 10 + Number(gems || 0) * 5;

    if (URL && TOKEN && total > 0) {
      const prevRes = await redisCmd(['ZSCORE', 'orbit_leaderboard', player]);
      const prev = Number(prevRes?.result || 0);
      if (total > prev) {
        await redisCmd(['ZADD', 'orbit_leaderboard', total, player]);
      }
      const tugKey = team === 'VOID' ? 'tug_void_score' : 'tug_solar_score';
      await redisCmd(['INCRBY', tugKey, Math.max(1, Number(stars || 1))]);
    }
    return res.status(200).json({ ok: true, total });
  } catch {
    return res.status(200).json({ ok: false });
  }
}
