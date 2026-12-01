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
    const player = (req.query?.username as string) || 'Commander';
    if (!URL || !TOKEN) {
      return res.status(200).json({ username: player, list: [], solar: 50, void: 50 });
    }
    const [lbRes, solarRes, voidRes] = await Promise.all([
      redisCmd(['ZREVRANGE', 'orbit_leaderboard', 0, 9, 'WITHSCORES']),
      redisCmd(['GET', 'tug_solar_score']),
      redisCmd(['GET', 'tug_void_score']),
    ]);

    const raw: string[] = lbRes?.result || [];
    const list = [];
    for (let i = 0; i < raw.length; i += 2) {
      list.push({ name: raw[i], score: Number(raw[i + 1] || 0) });
    }

    const s = Number(solarRes?.result || 500);
    const v = Number(voidRes?.result || 500);
    const totalTug = s + v || 1;
    const solarPct = Math.round((s / totalTug) * 100);

    return res.status(200).json({
      username: player,
      list,
      solar: solarPct,
      void: 100 - solarPct,
    });
  } catch {
    return res.status(200).json({ username: 'Commander', list: [], solar: 50, void: 50 });
  }
}
