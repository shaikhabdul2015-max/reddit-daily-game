import { Hono } from 'hono';
import { context, redis, reddit } from '@devvit/web/server';
import type {
  DecrementResponse,
  IncrementResponse,
  InitResponse,
} from '../../shared/api';

type ErrorResponse = {
  status: 'error';
  message: string;
};


api.get('/tug', async (c) => {
  const { postId } = context;
  const key = `tug:${postId || 'global'}`;
  const raw = await redis.get(key);
  const data = raw ? JSON.parse(raw) : { solar: 50, void: 50 };
  return c.json(data);
});

api.post('/tug/pull', async (c) => {
  const { postId } = context;
  const body = await c.req.json().catch(() => ({}));
  const team = body.team === 'void' ? 'void' : 'solar';
  const power = Math.min(25, Math.max(1, Number(body.power || 5)));
  const key = `tug:${postId || 'global'}`;
  const raw = await redis.get(key);
  const data = raw ? JSON.parse(raw) : { solar: 50, void: 50 };
  if (team === 'solar') { data.solar += power; } else { data.void += power; }
  await redis.set(key, JSON.stringify(data));
  return c.json(data);
});

export const api = new Hono();

api.get('/init', async (c) => {
  const { postId } = context;

  if (!postId) {
    console.error('API Init Error: postId not found in devvit context');
    return c.json<ErrorResponse>(
      {
        status: 'error',
        message: 'postId is required but missing from context',
      },
      400
    );
  }

  try {
    const [count, username] = await Promise.all([
      redis.get('count'),
      reddit.getCurrentUsername(),
    ]);

    return c.json<InitResponse>({
      type: 'init',
      postId: postId,
      count: count ? parseInt(count) : 0,
      username: username ?? 'anonymous',
    });
  } catch (error) {
    console.error(`API Init Error for post ${postId}:`, error);
    let errorMessage = 'Unknown error during initialization';
    if (error instanceof Error) {
      errorMessage = `Initialization failed: ${error.message}`;
    }
    return c.json<ErrorResponse>(
      { status: 'error', message: errorMessage },
      400
    );
  }
});

api.post('/increment', async (c) => {
  const { postId } = context;
  if (!postId) {
    return c.json<ErrorResponse>(
      {
        status: 'error',
        message: 'postId is required',
      },
      400
    );
  }

  const count = await redis.incrBy('count', 1);
  return c.json<IncrementResponse>({
    count,
    postId,
    type: 'increment',
  });
});

api.post('/decrement', async (c) => {
  const { postId } = context;
  if (!postId) {
    return c.json<ErrorResponse>(
      {
        status: 'error',
        message: 'postId is required',
      },
      400
    );
  }

  const count = await redis.incrBy('count', -1);
  return c.json<DecrementResponse>({
    count,
    postId,
    type: 'decrement',
  });
});
