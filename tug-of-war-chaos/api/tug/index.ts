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
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const team = (body.team || 'SOLAR').toString().toUpperCase();
    const power = Math.max(1, Math.min(500, Number(body.power || 1)));

    if (!URL || !TOKEN) {
      return res.status(200).json({ solar: 50, void: 50 });
    }

    if (req.method === 'POST') {
      const key = team === 'VOID' ? 'tug_void_score' : 'tug_solar_score';
      await redisCmd(['INCRBY', key, power]);
    }

    const [sRes, vRes] = await Promise.all([
      redisCmd(['GET', 'tug_solar_score']),
      redisCmd(['GET', 'tug_void_score']),
    ]);

    const s = Number(sRes?.result || 500);
    const v = Number(vRes?.result || 500);
    const total = s + v || 1;
    const solar = Math.round((s / total) * 100);

    return res.status(200).json({ solar, void: 100 - solar });
  } catch {
    return res.status(200).json({ solar: 50, void: 50 });
  }
}
