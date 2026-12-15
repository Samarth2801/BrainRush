import gameStore from '../lib/gameStore.js';
import { getCache } from '@vercel/functions';

const { handleApiRequest } = gameStore;

const mem = (globalThis.__brainrushMem ??= {
  rooms: new Map(),
  leaderboard: [],
});

function getRuntimeCache() {
  try {
    return getCache({ namespace: 'brainrush-v1' });
  } catch {
    return null;
  }
}

const vercelStore = {
  platform: 'vercel',
  async getRoom(code) {
    const cache = getRuntimeCache();
    if (cache) {
      try {
        const cached = await cache.get(`room:${code}`);
        if (cached) {
          mem.rooms.set(code, cached);
          return cached;
        }
      } catch { /* fallback to mem */ }
    }
    return mem.rooms.get(code) || null;
  },
  async saveRoom(room) {
    mem.rooms.set(room.code, room);
    const cache = getRuntimeCache();
    if (cache) {
      try {
        await cache.set(`room:${room.code}`, room, { ttl: 7200 });
      } catch { /* ignore cache write error */ }
    }
  },
  async getLeaderboard() {
    const cache = getRuntimeCache();
    if (cache) {
      try {
        const cached = await cache.get('leaderboard');
        if (Array.isArray(cached)) {
          mem.leaderboard = cached;
          return cached;
        }
      } catch { /* fallback to mem */ }
    }
    return mem.leaderboard;
  },
  async saveLeaderboard(rows) {
    mem.leaderboard = rows;
    const cache = getRuntimeCache();
    if (cache) {
      try {
        await cache.set('leaderboard', rows, { ttl: 86400 * 30 });
      } catch { /* ignore cache write error */ }
    }
  },
};

async function route(request) {
  const url = new URL(request.url);
  const originalPath = url.searchParams.get('__path');
  const pathname = originalPath ? `/api/${originalPath.replace(/^\/+/, '')}` : url.pathname;

  let body = {};
  if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
    try {
      body = await request.json();
    } catch {
      body = {};
    }
  }

  try {
    const result = await handleApiRequest({
      method: request.method,
      pathname,
      body,
      store: vercelStore,
    });
    return Response.json(result.data, {
      status: result.status,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    return Response.json(
      { error: err?.message || 'Internal Server Error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}

export async function GET(request) {
  return route(request);
}

export async function POST(request) {
  return route(request);
}
