const ALLOWED_CATEGORIES = ['ALL', 'LOGIC', 'RIDDLE', 'PATTERN', 'MATH'];
const SOLO_MODES = ['sprint', 'classic', 'marathon', 'survival'];

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function makeRoomCode(existsFn) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'BR';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return existsFn && existsFn(code) ? makeRoomCode(existsFn) : code;
}

function sanitizePlayer(p) {
  return {
    id: p.id,
    name: p.name,
    isBot: Boolean(p.isBot),
    isHost: Boolean(p.isHost),
    progress: p.progress || 0,
    score: p.score || 0,
    correct: p.correct || 0,
    finished: Boolean(p.finished),
    time: p.time || 0,
  };
}

function pushRoomEvent(room, player, puzzleNum, isCorrect, gained, finished) {
  if (!room.events) room.events = [];
  const ord = ordinal(puzzleNum);
  const message = finished
    ? `${player.name} completed the ${ord} & final puzzle! 🏁`
    : isCorrect
      ? `${player.name} solved the ${ord} puzzle!${gained ? ` (+${gained} XP)` : ''}`
      : `${player.name} moved to the ${ordinal(puzzleNum + 1)} puzzle →`;

  room.events.push({
    id: room.nextEventSeq++,
    playerId: player.id,
    playerName: player.name,
    isBot: Boolean(player.isBot),
    puzzleNum,
    isCorrect: Boolean(isCorrect),
    finished: Boolean(finished),
    message,
    ts: Date.now(),
  });
  if (room.events.length > 30) {
    room.events = room.events.slice(-30);
  }
}

function advanceBots(room) {
  if (room.status !== 'racing' || !room.startedAt) return false;
  let changed = false;
  const elapsedSec = (Date.now() - room.startedAt) / 1000;
  for (const player of room.players) {
    if (!player.isBot) continue;
    const targetProgress = Math.min(
      room.puzzleCount,
      Math.floor(elapsedSec / player.botPaceSec)
    );
    if (targetProgress > player.progress) {
      changed = true;
      for (let step = player.progress; step < targetProgress; step++) {
        const isCorrect = Math.random() < player.botAccuracy;
        let gained = 0;
        if (isCorrect) {
          player.correct += 1;
          gained = 100 + Math.floor(Math.random() * 25);
          player.score += gained;
        }
        const puzzleNum = step + 1;
        const finishedNow = puzzleNum >= room.puzzleCount;
        pushRoomEvent(room, player, puzzleNum, isCorrect, gained, finishedNow);
      }
      player.progress = targetProgress;
      if (player.progress >= room.puzzleCount && !player.finished) {
        player.finished = true;
        player.time = Math.max(5, Math.round(elapsedSec));
      }
    }
  }
  if (room.players.length > 0 && room.players.every((p) => p.finished)) {
    if (room.status !== 'finished') changed = true;
    room.status = 'finished';
  }
  if (changed) room.updatedAt = Date.now();
  return changed;
}

function serializeRoom(room) {
  return {
    code: room.code,
    status: room.status,
    puzzleCount: room.puzzleCount,
    category: room.category || 'ALL',
    maxPlayers: 4,
    seed: room.seed,
    startedAt: room.startedAt,
    players: room.players.map(sanitizePlayer),
    events: (room.events || []).slice(-20),
  };
}

async function handleApiRequest({ method, pathname, body, store }) {
  if (pathname === '/api/health' && method === 'GET') {
    return { status: 200, data: { ok: true, platform: store.platform || 'local' } };
  }

  if (pathname === '/api/leaderboard' && method === 'GET') {
    const rows = (await store.getLeaderboard())
      .filter((r) => SOLO_MODES.includes(String(r.mode || 'classic').toLowerCase()))
      .slice()
      .sort((a, b) => b.score - a.score || a.time - b.time)
      .slice(0, 100);
    return { status: 200, data: { scores: rows } };
  }

  if (pathname === '/api/leaderboard' && method === 'POST') {
    const data = body || {};
    const mode = String(data.mode || 'classic').toLowerCase().slice(0, 24);
    if (!SOLO_MODES.includes(mode)) {
      return {
        status: 400,
        data: { error: 'Multiplayer scores stay inside the room leaderboard only.' },
      };
    }
    const entry = {
      name: String(data.name || 'Guest Player').trim().slice(0, 18) || 'Guest Player',
      score: Math.max(0, Number(data.score) || 0),
      correct: Math.max(0, Number(data.correct) || 0),
      total: Math.max(1, Number(data.total) || 30),
      mode,
      time: Math.max(0, Number(data.time) || 0),
      hints: Math.max(0, Number(data.hints) || 0),
      date: Date.now(),
    };
    const rows = (await store.getLeaderboard()).slice();
    rows.push(entry);
    rows.sort((a, b) => b.score - a.score || a.time - b.time);
    await store.saveLeaderboard(rows.slice(0, 200));
    return { status: 201, data: { saved: true, entry } };
  }

  if (pathname === '/api/rooms' && method === 'POST') {
    const data = body || {};
    const hostName = String(data.name || 'Player 1').trim().slice(0, 18) || 'Player 1';
    const puzzleCount = [10, 15, 20].includes(Number(data.puzzleCount))
      ? Number(data.puzzleCount)
      : 10;
    const rawCat = String(data.category || 'ALL').toUpperCase();
    const category = ALLOWED_CATEGORIES.includes(rawCat) ? rawCat : 'ALL';

    let code = makeRoomCode();
    for (let i = 0; i < 5; i++) {
      if (!(await store.getRoom(code))) break;
      code = makeRoomCode();
    }

    const playerId = 'p_' + Math.random().toString(36).slice(2, 10);
    const room = {
      code,
      status: 'lobby',
      puzzleCount,
      category,
      seed: Math.floor(Math.random() * 100000),
      startedAt: null,
      updatedAt: Date.now(),
      nextEventSeq: 1,
      events: [],
      players: [
        {
          id: playerId,
          name: hostName,
          isHost: true,
          isBot: false,
          progress: 0,
          score: 0,
          correct: 0,
          finished: false,
          time: 0,
        },
      ],
    };
    await store.saveRoom(room);
    return { status: 201, data: { playerId, room: serializeRoom(room) } };
  }

  const roomMatch = pathname.match(/^\/api\/rooms\/([A-Z0-9]+)(?:\/([a-z-]+))?$/i);
  if (roomMatch) {
    const code = roomMatch[1].toUpperCase();
    const action = roomMatch[2] || '';
    const room = await store.getRoom(code);
    if (!room) {
      return { status: 404, data: { error: 'Room not found. Check the code and try again.' } };
    }

    if (!action && method === 'GET') {
      if (advanceBots(room)) await store.saveRoom(room);
      return { status: 200, data: { room: serializeRoom(room) } };
    }

    if (action === 'join' && method === 'POST') {
      const data = body || {};
      if (room.status !== 'lobby') {
        return { status: 400, data: { error: 'This race has already started.' } };
      }
      if (room.players.length >= 4) {
        return { status: 400, data: { error: 'Room is full (max 4 players).' } };
      }
      const name = String(data.name || 'Player').trim().slice(0, 18) || 'Player';
      const playerId = 'p_' + Math.random().toString(36).slice(2, 10);
      room.players.push({
        id: playerId,
        name,
        isHost: false,
        isBot: false,
        progress: 0,
        score: 0,
        correct: 0,
        finished: false,
        time: 0,
      });
      room.updatedAt = Date.now();
      await store.saveRoom(room);
      return { status: 200, data: { playerId, room: serializeRoom(room) } };
    }

    if (action === 'bot' && method === 'POST') {
      if (room.status !== 'lobby') {
        return { status: 400, data: { error: 'Cannot add bots after the race starts.' } };
      }
      if (room.players.length >= 4) {
        return { status: 400, data: { error: 'Room already has 4 players.' } };
      }
      const botProfiles = [
        { name: '⚡ SparkBot', pace: 4.5, acc: 0.78 },
        { name: '🧠 NovaAI', pace: 5.5, acc: 0.88 },
        { name: '🎯 LogicFox', pace: 3.8, acc: 0.72 },
      ];
      const existingNames = new Set(room.players.map((p) => p.name));
      const profile =
        botProfiles.find((b) => !existingNames.has(b.name)) || {
          name: `🤖 Bot ${room.players.length}`,
          pace: 5.0,
          acc: 0.75,
        };

      room.players.push({
        id: 'bot_' + Math.random().toString(36).slice(2, 8),
        name: profile.name,
        isHost: false,
        isBot: true,
        botPaceSec: profile.pace,
        botAccuracy: profile.acc,
        progress: 0,
        score: 0,
        correct: 0,
        finished: false,
        time: 0,
      });
      room.updatedAt = Date.now();
      await store.saveRoom(room);
      return { status: 200, data: { room: serializeRoom(room) } };
    }

    if (action === 'start' && method === 'POST') {
      if (room.status === 'lobby') {
        room.status = 'racing';
        room.startedAt = Date.now();
        room.updatedAt = Date.now();
        await store.saveRoom(room);
      }
      return { status: 200, data: { room: serializeRoom(room) } };
    }

    if (action === 'progress' && method === 'POST') {
      const data = body || {};
      const player = room.players.find((p) => p.id === data.playerId);
      if (!player) return { status: 404, data: { error: 'Player not found in room.' } };

      const prevProgress = player.progress;
      const nextProgress = Math.max(
        prevProgress,
        Math.min(room.puzzleCount, Number(data.progress) || 0)
      );
      player.progress = nextProgress;
      player.score = Math.max(0, Number(data.score) || 0);
      player.correct = Math.max(0, Number(data.correct) || 0);
      if (data.finished) {
        player.finished = true;
        player.time = Math.max(1, Number(data.time) || 1);
      }
      if (nextProgress > prevProgress) {
        pushRoomEvent(
          room,
          player,
          nextProgress,
          Boolean(data.lastSolvedCorrect),
          Math.max(0, Number(data.gained) || 0),
          Boolean(data.finished)
        );
      }
      advanceBots(room);
      if (room.players.every((p) => p.finished)) {
        room.status = 'finished';
      }
      room.updatedAt = Date.now();
      await store.saveRoom(room);
      return { status: 200, data: { room: serializeRoom(room) } };
    }
  }

  return { status: 404, data: { error: 'API route not found' } };
}

module.exports = { handleApiRequest };
