const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = 3000;
const PUBLIC_DIR = __dirname;
const DATA_DIR = path.join(process.env.LOCALAPPDATA || __dirname, 'SeonStudyRoom');
const STATE_FILE = path.join(DATA_DIR, 'local_state.json');

try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
} catch (e) {}

let QRCode = null;
try {
  QRCode = require('qrcode');
} catch (e) {
  console.warn('Note: QRCode module loaded with internal fallback');
}

function getLocalIp() {
  const nets = os.networkInterfaces();
  const preferred = [];
  const fallback = [];
  for (const name of Object.keys(nets)) {
    const lower = name.toLowerCase();
    if (lower.includes('virtual') || lower.includes('vbox') || lower.includes('vmware') || lower.includes('pseudo') || lower.includes('teredo')) {
      continue;
    }
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        if (lower.includes('wi-fi') || lower.includes('wifi') || lower.includes('wireless') || lower.includes('wlan') || lower.includes('ethernet')) {
          preferred.push(net.address);
        } else {
          fallback.push(net.address);
        }
      }
    }
  }
  if (preferred.length > 0) return preferred[0];
  if (fallback.length > 0) return fallback[0];
  return '127.0.0.1';
}

// Master Verified Movie Runtimes Catalog (Minutes)
const MOVIE_VERIFIED_RUNTIMES = {
  "the plan man": 121,
  "memento": 113,
  "mulholland drive": 146,
  "coherence": 89,
  "drawing closer": 120,
  "dorothy": 105,
  "photograph": 108,
  "the invisible guest": 106,
  "forgotten": 109,
  "moon": 97,
  "the clovehitch killer": 109,
  "the sixth sense": 107,
  "swiss army man": 97,
  "the lobster": 118,
  "marcel the shell with shoes on": 90,
  "everything everywhere all at once": 139,
  "the man from earth": 87,
  "a tree of life": 80,
  "a ghost story": 92,
  "the grand budapest hotel": 99,
  "the notebook": 123,
  "every you ive loved before": 102,
  "to the solitary me who loved you": 98,
  "klaus": 96,
  "marvins room": 98,
  "the salesman": 124,
  "honey boy": 94,
  "cold war": 89,
  "sound of metal": 120,
  "paterson": 118,
  "capote": 114,
  "the blind side": 129,
  "little miss sunshine": 101,
  "forrest gump": 142,
  "the intouchables": 112,
  "the shawshank redemption": 142,
  "the tree of life": 139,
  "the godfather": 175,
  "schindlers list": 195,
  "2001 a space odyssey": 149,
  "good will hunting": 126,
  "prisoners": 153,
  "whiplash": 106,
  "the usual suspects": 106,
  "the prestige": 130,
  "silver linings playbook": 122,
  "to the bone": 107,
  "girl interrupted": 127,
  "a beautiful mind": 135,
  "words on bathroom walls": 111,
  "now is good": 103,
  "the best of me": 118,
  "remember me": 113,
  "brokeback mountain": 134,
  "we live in time": 107,
  "sinister": 109,
  "host": 57,
  "skinamarink": 100,
  "insidious": 103,
  "the exorcism of emily rose": 119,
  "hell house llc": 93,
  "talk to me": 95,
  "my girl 2": 99,
  "closer": 104,
  "requiem for a dream": 102,
  "call me by your name": 132,
  "the green mile": 189,
  "past lives": 106,
  "all about lily chouchou": 146,
  "three colors blue": 98,
  "rain man": 133,
  "punchdrunk love": 95,
  "do the right thing": 120,
  "minari": 115,
  "faces places": 89,
  "frances ha": 86,
  "the perks of being a wallflower": 103,
  "the substance": 141,
  "robber": 96,
  "october": 115,
  "laila majnu": 140,
  "oldboy": 120,
  "borat": 84,
  "the hangover part iii": 100,
  "the hangover part ii": 102,
  "21 jump street": 109,
  "songs my brothers taught me": 98,
  "taste of cherry": 95,
  "the father": 97,
  "blue valentine": 112,
  "american honey": 163,
  "citizen kane": 119,
  "gladiator": 155,
  "city of god": 130,
  "children of men": 109,
  "e.t. the extraterrestrial": 115,
  "the boy in the striped pajamas": 94,
  "the secret life of walter mitty": 114,
  "12 years a slave": 134,
  "moonlight": 111,
  "life is beautiful": 116,
  "the matrix": 136,
  "the internship": 119,
  "inception": 148,
  "interstellar": 169,
  "shutter island": 138,
  "tenet": 150,
  "the conjuring": 112,
  "hereditary": 127,
  "a quiet place": 90,
  "halloween": 91,
  "spirited away": 125,
  "spiderman into the spiderverse": 117,
  "ratatouille": 111,
  "walle": 98,
  "superbad": 113,
  "the hangover": 100,
  "step brothers": 98,
  "dead poets society": 128,
  "coco": 105,
  "10 things i hate about you": 97,
  "about time": 123,
  "crazy rich asians": 120,
  "la la land": 128,
  "howls moving castle": 119,
  "ferris buellers day off": 103
};

function getVerifiedMovieRuntime(title) {
  if (!title) return null;
  const clean = title.toLowerCase().trim().replace(/[':,-]/g, '').replace(/\s+/g, ' ');
  return MOVIE_VERIFIED_RUNTIMES[clean] || null;
}

function applyVerifiedRuntimesToMovies(movies) {
  if (!Array.isArray(movies)) return;
  movies.forEach(m => {
    if (!m || !m.title) return;
    const verified = getVerifiedMovieRuntime(m.title);
    if (verified) {
      m.duration = verified;
    }
  });
}

function readStateFileSafe() {
  if (!fs.existsSync(STATE_FILE)) return null;
  try {
    let raw = fs.readFileSync(STATE_FILE, 'utf8');
    if (raw.charCodeAt(0) === 0xFEFF) raw = raw.slice(1);
    const data = JSON.parse(raw);
    if (data && data.wheelState && Array.isArray(data.wheelState.movies)) {
      applyVerifiedRuntimesToMovies(data.wheelState.movies);
    }
    return data;
  } catch (e) {
    console.warn('Error reading state file:', e.message);
    return null;
  }
}

function mergeStates(baseState, incomingState) {
  if (!baseState) return incomingState || {};
  if (!incomingState) return baseState || {};

  const baseEpoch = Number(baseState.resetEpoch) || 0;
  const incomingEpoch = Number(incomingState.resetEpoch) || 0;

  // Authoritative Reset Epoch: if either side has performed a fresh hard reset,
  // that state completely supersedes stale pre-reset data instead of merging old values back!
  if (incomingEpoch > baseEpoch) {
    const fresh = Object.assign({}, incomingState);
    fresh.lastSyncTimestamp = Date.now();
    return fresh;
  }
  if (baseEpoch > incomingEpoch) {
    const fresh = Object.assign({}, baseState);
    fresh.lastSyncTimestamp = Date.now();
    return fresh;
  }

  const merged = Object.assign({}, baseState);

  // 1. User
  merged.user = Object.assign({}, baseState.user || {}, incomingState.user || {});
  if (baseState.user && incomingState.user) {
    merged.user.coins = Math.max(Number(baseState.user.coins) || 0, Number(incomingState.user.coins) || 0);
    merged.user.streakDays = Math.max(Number(baseState.user.streakDays) || 0, Number(incomingState.user.streakDays) || 0);
    merged.user.waterGoal = Math.max(Number(baseState.user.waterGoal) || 6, Number(incomingState.user.waterGoal) || 6);
    merged.user.waterLogged = Math.max(Number(baseState.user.waterLogged) || 0, Number(incomingState.user.waterLogged) || 0);
    merged.user.companion = incomingState.user.companion || baseState.user.companion || 'jinx';
    if (incomingState.user.name && incomingState.user.name !== 'Scholar') {
      merged.user.name = incomingState.user.name;
    } else {
      merged.user.name = baseState.user.name || incomingState.user.name || 'Scholar';
    }
    merged.user.major = incomingState.user.major || baseState.user.major || 'General Studies';
  }

  // Deletion tracking sets
  const deletedEventIds = new Set([
    ...(baseState.deletedEventIds || []),
    ...(incomingState.deletedEventIds || [])
  ]);
  const deletedAssignmentIds = new Set([
    ...(baseState.deletedAssignmentIds || []),
    ...(incomingState.deletedAssignmentIds || [])
  ]);
  const deletedBagIds = new Set([
    ...(baseState.deletedBagIds || []),
    ...(incomingState.deletedBagIds || [])
  ]);
  const deletedHabitIds = new Set([
    ...(baseState.deletedHabitIds || []),
    ...(incomingState.deletedHabitIds || [])
  ]);
  const deletedChallengeIds = new Set([
    ...(baseState.deletedChallengeIds || []),
    ...(incomingState.deletedChallengeIds || [])
  ]);
  const deletedTodoIds = new Set([
    ...(baseState.deletedTodoIds || []),
    ...(incomingState.deletedTodoIds || [])
  ]);
  const deletedMovieIds = new Set([
    ...(baseState.deletedMovieIds || []),
    ...(incomingState.deletedMovieIds || [])
  ]);
  const deletedGameIds = new Set([
    ...(baseState.deletedGameIds || []),
    ...(incomingState.deletedGameIds || [])
  ]);

  merged.deletedEventIds = Array.from(deletedEventIds);
  merged.deletedAssignmentIds = Array.from(deletedAssignmentIds);
  merged.deletedBagIds = Array.from(deletedBagIds);
  merged.deletedHabitIds = Array.from(deletedHabitIds);
  merged.deletedChallengeIds = Array.from(deletedChallengeIds);
  merged.deletedTodoIds = Array.from(deletedTodoIds);
  merged.deletedMovieIds = Array.from(deletedMovieIds);
  merged.deletedGameIds = Array.from(deletedGameIds);

  // 2. Schedule events (Merge by ID, filter deleted)
  const eventMap = new Map();
  (baseState.schedule || []).forEach(ev => {
    if (!deletedEventIds.has(ev.id)) eventMap.set(ev.id, Object.assign({}, ev));
  });
  (incomingState.schedule || []).forEach(ev => {
    if (!deletedEventIds.has(ev.id)) {
      if (eventMap.has(ev.id)) {
        const prev = eventMap.get(ev.id);
        eventMap.set(ev.id, Object.assign({}, prev, ev, {
          completed: prev.completed || ev.completed
        }));
      } else {
        eventMap.set(ev.id, Object.assign({}, ev));
      }
    }
  });
  merged.schedule = Array.from(eventMap.values());

  // 3. Assignments / Homeworks
  const asgMap = new Map();
  (baseState.assignments || []).forEach(a => {
    if (!deletedAssignmentIds.has(a.id)) asgMap.set(a.id, Object.assign({}, a));
  });
  (incomingState.assignments || []).forEach(a => {
    if (!deletedAssignmentIds.has(a.id)) {
      if (asgMap.has(a.id)) {
        const prev = asgMap.get(a.id);
        asgMap.set(a.id, Object.assign({}, prev, a, {
          completed: prev.completed || a.completed,
          focusCoinsAwarded: prev.focusCoinsAwarded || a.focusCoinsAwarded
        }));
      } else {
        asgMap.set(a.id, Object.assign({}, a));
      }
    }
  });
  merged.assignments = Array.from(asgMap.values());

  // 4. Bag Checklist
  const bagMap = new Map();
  (baseState.bagChecklist || []).forEach(b => {
    if (!deletedBagIds.has(b.id)) bagMap.set(b.id, Object.assign({}, b));
  });
  (incomingState.bagChecklist || []).forEach(b => {
    if (!deletedBagIds.has(b.id)) {
      if (bagMap.has(b.id)) {
        const prev = bagMap.get(b.id);
        bagMap.set(b.id, Object.assign({}, prev, b, {
          checked: prev.checked || b.checked
        }));
      } else {
        bagMap.set(b.id, Object.assign({}, b));
      }
    }
  });
  merged.bagChecklist = Array.from(bagMap.values());

  // 5. Daily Habits
  const habitMap = new Map();
  (baseState.dailyHabits || []).forEach(h => {
    if (!deletedHabitIds.has(h.id)) habitMap.set(h.id, Object.assign({}, h));
  });
  (incomingState.dailyHabits || []).forEach(h => {
    if (!deletedHabitIds.has(h.id)) {
      if (habitMap.has(h.id)) {
        const prev = habitMap.get(h.id);
        const lastComp = h.lastCompletedDate || prev.lastCompletedDate;
        habitMap.set(h.id, Object.assign({}, prev, h, {
          lastCompletedDate: lastComp
        }));
      } else {
        habitMap.set(h.id, Object.assign({}, h));
      }
    }
  });
  merged.dailyHabits = Array.from(habitMap.values());

  // 5b. Build Yourself To-Do List (Personal Tasks with Optional Due Date)
  const todoMap = new Map();
  (baseState.buildTodos || []).forEach(t => {
    if (!deletedTodoIds.has(t.id)) todoMap.set(t.id, Object.assign({}, t));
  });
  (incomingState.buildTodos || []).forEach(t => {
    if (!deletedTodoIds.has(t.id)) {
      if (todoMap.has(t.id)) {
        const prev = todoMap.get(t.id);
        todoMap.set(t.id, Object.assign({}, prev, t, {
          completed: t.completed !== undefined ? t.completed : prev.completed,
          completedAt: t.completedAt !== undefined ? t.completedAt : prev.completedAt,
          text: t.text || prev.text,
          dueDate: t.dueDate !== undefined ? t.dueDate : prev.dueDate
        }));
      } else {
        todoMap.set(t.id, Object.assign({}, t));
      }
    }
  });
  merged.buildTodos = Array.from(todoMap.values());

  // 6. Challenges (Rule challenges calendar)
  const chalMap = new Map();
  (baseState.challenges || []).forEach(c => {
    if (!deletedChallengeIds.has(c.id)) {
      chalMap.set(c.id, Object.assign({}, c, { history: Object.assign({}, c.history || {}) }));
    }
  });
  (incomingState.challenges || []).forEach(c => {
    if (!deletedChallengeIds.has(c.id)) {
      if (chalMap.has(c.id)) {
        const prev = chalMap.get(c.id);
        chalMap.set(c.id, Object.assign({}, prev, c, {
          history: Object.assign({}, prev.history || {}, c.history || {})
        }));
      } else {
        chalMap.set(c.id, Object.assign({}, c, { history: Object.assign({}, c.history || {}) }));
      }
    }
  });
  merged.challenges = Array.from(chalMap.values());

  // 7. Stickers (Union of unlocked status)
  const unlockedIds = new Set();
  (baseState.stickers || []).forEach(s => { if (s.unlocked) unlockedIds.add(s.id); });
  (incomingState.stickers || []).forEach(s => { if (s.unlocked) unlockedIds.add(s.id); });

  const baseStickers = (baseState.stickers && baseState.stickers.length === 50) ? baseState.stickers : incomingState.stickers;
  if (baseStickers && Array.isArray(baseStickers)) {
    merged.stickers = baseStickers.map(stk => Object.assign({}, stk, {
      unlocked: stk.unlocked || unlockedIds.has(stk.id)
    }));
  }

  // 8. Timetable
  merged.timetable = Object.assign({}, baseState.timetable || {}, incomingState.timetable || {});
  if (baseState.timetable?.cells && Object.keys(baseState.timetable.cells).length > 0 &&
      (!incomingState.timetable?.cells || Object.keys(incomingState.timetable.cells).length === 0)) {
    merged.timetable.cells = baseState.timetable.cells;
    merged.timetable.periodsCount = baseState.timetable.periodsCount || merged.timetable.periodsCount;
    merged.timetable.periods = baseState.timetable.periods || merged.timetable.periods;
  }

  // 9. Analytics
  merged.analytics = Object.assign({}, baseState.analytics || {}, incomingState.analytics || {});
  if (baseState.analytics && incomingState.analytics) {
    merged.analytics.totalFocusMinutes = Math.max(
      Number(baseState.analytics.totalFocusMinutes) || 0,
      Number(incomingState.analytics.totalFocusMinutes) || 0
    );
  }

  // 10. Wheel State (Tombstone-aware merge for both Movies & Games)
  merged.wheelState = Object.assign({}, baseState.wheelState || {}, incomingState.wheelState || {});
  if (baseState.wheelState?.movies?.length && (!incomingState.wheelState?.movies || incomingState.wheelState.movies.length === 0)) {
    merged.wheelState.movies = baseState.wheelState.movies.filter(m => !deletedMovieIds.has(m.id));
  } else if (baseState.wheelState?.movies || incomingState.wheelState?.movies) {
    const movieMap = new Map();
    (baseState.wheelState?.movies || []).forEach(m => {
      if (!deletedMovieIds.has(m.id)) movieMap.set(m.id, Object.assign({}, m));
    });
    (incomingState.wheelState?.movies || []).forEach(m => {
      if (!deletedMovieIds.has(m.id)) {
        if (movieMap.has(m.id)) {
          const prev = movieMap.get(m.id);
          const mergedM = Object.assign({}, prev, m);
          if ((!m.duration || m.duration === 110) && prev.duration && prev.duration !== 110) {
            mergedM.duration = prev.duration;
          }
          movieMap.set(m.id, mergedM);
        } else {
          movieMap.set(m.id, Object.assign({}, m));
        }
      }
    });
    merged.wheelState.movies = Array.from(movieMap.values());
  }
  applyVerifiedRuntimesToMovies(merged.wheelState?.movies);

  // Merge Games list safely with tombstone protection so deleted games never resurrect
  if (baseState.wheelState?.games?.length && (!incomingState.wheelState?.games || incomingState.wheelState.games.length === 0)) {
    merged.wheelState.games = baseState.wheelState.games.filter(g => !deletedGameIds.has(g.id));
  } else if (baseState.wheelState?.games || incomingState.wheelState?.games) {
    const gameMap = new Map();
    (baseState.wheelState?.games || []).forEach(g => {
      if (!deletedGameIds.has(g.id)) gameMap.set(g.id, Object.assign({}, g));
    });
    (incomingState.wheelState?.games || []).forEach(g => {
      if (!deletedGameIds.has(g.id)) {
        if (gameMap.has(g.id)) {
          gameMap.set(g.id, Object.assign({}, gameMap.get(g.id), g));
        } else {
          gameMap.set(g.id, Object.assign({}, g));
        }
      }
    });
    merged.wheelState.games = Array.from(gameMap.values());
  }

  merged.lastSyncTimestamp = Date.now();
  return merged;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let reqPath = decodeURIComponent(parsedUrl.pathname);

  // Network info & QR code payload for laptop and mobile pairing
  if (reqPath === '/api/network-info' && req.method === 'GET') {
    const localIp = getLocalIp();
    const syncUrl = `http://${localIp}:${PORT}`;
    const info = {
      localIp,
      port: PORT,
      syncUrl,
      hostname: os.hostname(),
      deviceName: 'Laptop',
      serverTime: Date.now()
    };

    if (QRCode) {
      QRCode.toString(syncUrl, { type: 'svg', margin: 1, width: 220 }, (err, svg) => {
        if (!err && svg) info.qrSvg = svg;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(info));
      });
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(info));
    }
    return;
  }

  // QR SVG direct image stream
  if (reqPath === '/api/qr-svg' && req.method === 'GET') {
    const text = parsedUrl.searchParams.get('text') || `http://${getLocalIp()}:${PORT}`;
    if (QRCode) {
      QRCode.toString(text, { type: 'svg', margin: 1, width: 220 }, (err, svg) => {
        if (err || !svg) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          return res.end('Error generating QR');
        }
        res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
        res.end(svg);
      });
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('QRCode generator not available');
    }
    return;
  }

  // Bidirectional Smart Sync endpoint
  if (reqPath === '/api/sync' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const clientState = payload.clientState || payload;

        const serverState = readStateFileSafe();
        if (serverState && (serverState.user?.name === 'Seon' || (serverState.wheelState?.movies?.length || 0) > 0)) {
          try { fs.writeFileSync(STATE_FILE + '.backup', JSON.stringify(serverState, null, 2), 'utf8'); } catch (e) {}
        }
        const mergedState = mergeStates(serverState, clientState);
        fs.writeFileSync(STATE_FILE, JSON.stringify(mergedState, null, 2), 'utf8');

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          status: 'success',
          mergedState,
          serverTime: Date.now(),
          serverDevice: 'Laptop'
        }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
    return;
  }

  // Graceful shutdown endpoint
  if (reqPath === '/api/shutdown') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'shutting_down' }));
    setTimeout(() => process.exit(0), 300);
    return;
  }

  // Load state / Check sync status
  if (reqPath === '/api/load-state' && req.method === 'GET') {
    try {
      const data = readStateFileSafe();
      if (data) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(data));
      } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ empty: true }));
      }
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: err.message }));
    }
  }

  // Save state endpoint with authoritative merge protection
  if (reqPath === '/api/save-state' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const clientData = JSON.parse(body);
        const serverState = readStateFileSafe();
        if (serverState && (serverState.user?.name === 'Seon' || (serverState.wheelState?.movies?.length || 0) > 0)) {
          try { fs.writeFileSync(STATE_FILE + '.backup', JSON.stringify(serverState, null, 2), 'utf8'); } catch (e) {}
        }
        const mergedState = mergeStates(serverState, clientData);
        if (mergedState.wheelState && Array.isArray(mergedState.wheelState.movies)) {
          applyVerifiedRuntimesToMovies(mergedState.wheelState.movies);
        }
        fs.writeFileSync(STATE_FILE, JSON.stringify(mergedState, null, 2), 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'saved', mergedState }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
    return;
  }

  // Live Online Movie Search API (IMDb suggestion endpoint proxy with caching & error handling)
  if (reqPath === '/api/movie-search' && req.method === 'GET') {
    const q = (parsedUrl.searchParams.get('q') || '').trim();
    if (!q) {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify({ results: [] }));
    }

    const cleanQ = q.toLowerCase().replace(/[^a-z0-9]/g, '');
    const firstChar = cleanQ[0] || 'a';
    const imdbUrl = `https://v3.sg.media-imdb.com/suggestion/titles/${firstChar}/${encodeURIComponent(cleanQ)}.json`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    fetch(imdbUrl, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    })
      .then(r => r.json())
      .then(data => {
        clearTimeout(timeout);
        const list = (data.d || []).slice(0, 10).map(m => {
          let posterUrl = '';
          if (m.i) {
            if (typeof m.i === 'string') posterUrl = m.i;
            else if (m.i.imageUrl) posterUrl = m.i.imageUrl;
            else if (Array.isArray(m.i) && m.i[0]) posterUrl = m.i[0];
          }
          return {
            id: m.id || ('mov-' + Math.random().toString(36).substr(2, 6)),
            title: m.l || q,
            year: m.y ? String(m.y) : (m.tl ? String(m.tl) : ''),
            poster: posterUrl,
            type: m.qid || m.q || 'movie',
            stars: m.s || ''
          };
        });
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ results: list }));
      })
      .catch(err => {
        clearTimeout(timeout);
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ results: [], error: err.message }));
      });
    return;
  }

  // Movie Details & Synopsis API (for auto-detecting category)
  if (reqPath === '/api/movie-details' && req.method === 'GET') {
    const title = (parsedUrl.searchParams.get('title') || '').trim();
    if (!title) {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify({ found: false }));
    }

    const headers = { 'User-Agent': 'SeonStudyRoomApp/1.0 (studyroom@app.local)' };
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(title + ' film')}&format=json&origin=*`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    fetch(searchUrl, { signal: controller.signal, headers })
      .then(r => r.json())
      .then(data => {
        clearTimeout(timeout);
        const firstHit = (data.query?.search || [])[0];
        if (firstHit) {
          const cleanSnippet = (firstHit.snippet || '').replace(/<[^>]+>/g, '');
          res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
          return res.end(JSON.stringify({
            found: true,
            title: firstHit.title,
            description: '',
            extract: cleanSnippet,
            snippet: cleanSnippet
          }));
        }
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ found: false }));
      })
      .catch(() => {
        clearTimeout(timeout);
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ found: false }));
      });
    return;
  }

  // Live Online Game Search API (Wikipedia Video Games + Steam Store Hybrid)
  if (reqPath === '/api/game-search' && req.method === 'GET') {
    const q = (parsedUrl.searchParams.get('q') || '').trim();
    if (!q) {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify({ results: [] }));
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7500);
    const headers = { 'User-Agent': 'SeonStudyRoomApp/1.0 (studyroom@app.local)' };

    const stripEditionNoise = (str) => (str || '')
      .replace(/[™®©]/g, '')
      .replace(/\s*[-–:]?\s*\b(digital\s+deluxe|deluxe|ultimate|gold|complete|definitive|collector'?s|game\s+of\s+the\s+year|goty|anniversary|director'?s\s+cut|enhanced|remastered|special)\s+(edition|version|cut|bundle|pack)?\b/gi, '')
      .replace(/\s*\((video game|\d{4} video game)\)/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();

    const isStoreNoise = (name) => /\b(soundtrack|\bost\b|artbook|digital art\s*book|season pass|expansion pass|upgrade pack|starter pack|wallpaper|bonus content|dlc\s+pack|pre-order|demo)\b/i.test(name);
    const isEditionVariant = (name) => /\b(deluxe|ultimate|gold|definitive|collector'?s|goty|game of the year|anniversary|bundle|complete edition|upgrade)\b/i.test(name);

    const steamUrl = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(q)}&l=english&cc=US`;
    const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q + ' video game')}&gsrlimit=12&prop=pageimages|description|extracts&pilicense=any&exintro=1&explaintext=1&exsentences=2&pithumbsize=500&format=json&origin=*`;

    Promise.allSettled([
      fetch(wikiUrl, { signal: controller.signal, headers }).then(r => r.json()),
      fetch(steamUrl, { signal: controller.signal, headers }).then(r => r.json())
    ])
      .then(([wikiRes, steamRes]) => {
        clearTimeout(timeout);

        const qLower = q.toLowerCase().trim();
        const mergedMap = new Map();

        // Index Steam candidates first so we can enrich base games with steamAppId & Steam portrait art
        const steamCandidates = [];
        if (steamRes.status === 'fulfilled' && Array.isArray(steamRes.value?.items)) {
          steamRes.value.items.forEach(item => {
            const name = (item.name || '').replace(/[™®©]/g, '').trim();
            if (!name || isStoreNoise(name)) return;
            const appId = item.id ? String(item.id) : '';
            steamCandidates.push({
              id: appId ? `steam-${appId}` : ('gam-' + Math.random().toString(36).substr(2, 6)),
              steamAppId: appId,
              title: name,
              baseKey: stripEditionNoise(name),
              isVariant: isEditionVariant(name),
              year: '',
              poster: appId
                ? `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900.jpg`
                : (item.tiny_image || ''),
              fallbackPoster: appId
                ? `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`
                : (item.tiny_image || ''),
              type: 'game',
              stars: item.metascore ? `Metacritic ${item.metascore} • PC / Steam` : 'PC / Steam',
              extract: ''
            });
          });
        }

        // 1. Wikipedia covers virtually ALL games across PC, PS1-5, Xbox, Switch, Retro & Delisted
        if (wikiRes.status === 'fulfilled' && wikiRes.value?.query?.pages) {
          const pages = Object.values(wikiRes.value.query.pages).sort((a, b) => (a.index || 0) - (b.index || 0));
          pages.forEach(p => {
            const rawTitle = (p.title || '').replace(/\s*\(video game\)|\s*\(\d{4} video game\)/gi, '').trim();
            if (!rawTitle) return;
            if (/^(list of|characters of|music of|development of|gameplay of)\b/i.test(p.title || '')) return;

            const desc = (p.description || '').trim();
            const extract = (p.extract || '').trim();
            if (/\b(video game series|video game franchise|film|television series|novel|soundtrack album|director|designer|composer|producer|actor|character|protagonist|antagonist|fictional|studio|publisher|company|software company|game engine)\b/i.test(desc)) return;
            if (/^\s*(born|is a (japanese|american|british|canadian)?\s*video game (director|designer|composer)|is a fictional|was a fictional)/i.test(extract)) return;

            const looksLikeGame =
              /\b(video game|racing game|action-adventure game|role-playing game|shooter game|platform game|survival horror|puzzle game|simulation game|fighting game|strategy game|esports)\b/i.test(desc) ||
              /\bis an? (\d{4}|upcoming)?\s*[\w\s,-]*\bvideo game\b/i.test(extract);
            if (!looksLikeGame) return;

            const baseKey = stripEditionNoise(rawTitle);
            if (!baseKey || mergedMap.has(baseKey)) return;

            const yearMatch = (desc + ' ' + extract).match(/\b(19[89]\d|20[0-2]\d)\b/);
            const cleanYear = yearMatch ? yearMatch[1] : '';

            // Look for matching Steam base entry to enrich Steam link & fallback artwork
            const steamMatch = steamCandidates.find(s => !s.isVariant && s.baseKey === baseKey)
              || steamCandidates.find(s => s.baseKey === baseKey);

            const wikiThumb = p.thumbnail?.source || (baseKey === 'minecraft' ? 'https://upload.wikimedia.org/wikipedia/commons/8/84/Minecraft_Logo_%28higher_quality%29.png' : '');
            const primaryPoster = wikiThumb || (steamMatch ? steamMatch.poster : '');
            const secondaryPoster = wikiThumb && steamMatch ? steamMatch.poster : (steamMatch ? steamMatch.fallbackPoster : '');

            // Concise informative summary line (prefer genre + studio sentence over generic "2018 video game")
            const cleanSentence = extract.split(/(?<=[.!?])\s+/)[0] || desc || 'Video Game';
            const infoSummary = cleanSentence.length > 130 ? (cleanSentence.slice(0, 127) + '...') : cleanSentence;
            const isGenericDesc = !desc || /^\d{4}\s+video game$/i.test(desc) || /^video game$/i.test(desc);

            let score = 50;
            if (rawTitle.toLowerCase() === qLower) score += 100;
            else if (rawTitle.toLowerCase().startsWith(qLower)) score += 40;
            if (wikiThumb) score += 20;
            if (cleanYear) score += 10;

            mergedMap.set(baseKey, {
              id: 'wiki-' + (p.pageid || Math.random().toString(36).substr(2, 6)),
              steamAppId: steamMatch ? steamMatch.steamAppId : '',
              title: rawTitle,
              year: cleanYear,
              poster: primaryPoster,
              fallbackPoster: secondaryPoster,
              type: 'game',
              stars: isGenericDesc ? infoSummary : desc,
              extract: infoSummary,
              _score: score
            });
          });
        }

        // 2. Add Steam games not already matched via Wikipedia (prioritizing base games over Deluxe/Bundle variants)
        const sortedSteam = steamCandidates.slice().sort((a, b) => Number(a.isVariant) - Number(b.isVariant));
        sortedSteam.forEach(s => {
          if (!s.baseKey) return;
          if (mergedMap.has(s.baseKey)) return;
          let score = s.isVariant ? 10 : 45;
          if (s.title.toLowerCase() === qLower) score += 80;
          else if (s.title.toLowerCase().startsWith(qLower)) score += 30;
          mergedMap.set(s.baseKey + (s.isVariant ? '-' + s.id : ''), {
            id: s.id,
            steamAppId: s.steamAppId,
            title: s.title,
            year: s.year,
            poster: s.poster,
            fallbackPoster: s.fallbackPoster,
            type: 'game',
            stars: s.stars,
            extract: '',
            _score: score
          });
        });

        const finalResults = Array.from(mergedMap.values())
          .sort((a, b) => (b._score || 0) - (a._score || 0))
          .slice(0, 10)
          .map(({ _score, ...rest }) => rest);

        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ results: finalResults }));
      })
      .catch(err => {
        clearTimeout(timeout);
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ results: [], error: err.message }));
      });
    return;
  }

  // Game Details & Genres API (Wikipedia Infobox + Steam appdetails for complete game info & cover)
  if (reqPath === '/api/game-details' && req.method === 'GET') {
    const title = (parsedUrl.searchParams.get('title') || '').trim();
    const appId = (parsedUrl.searchParams.get('appId') || '').trim();
    if (!title && !appId) {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
      return res.end(JSON.stringify({ found: false }));
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    const headers = { 'User-Agent': 'SeonStudyRoomApp/1.0 (studyroom@app.local)' };

    const cleanWikiField = (raw) => {
      if (!raw) return '';
      return raw
        .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
        .replace(/<ref[^/>]*\/>/gi, '')
        .replace(/\{\{(?:efn|sfn|cite)[^}]*\}\}/gi, '')
        .replace(/\{\{(?:Plainlist|plainlist|ubl|unbulleted list|flatlist|hlist)\|?/gi, '')
        .replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, '$1')
        .replace(/\|/g, ', ')
        .replace(/[{}*]/g, ' ')
        .replace(/\s*,\s*,+/g, ', ')
        .replace(/\s+/g, ' ')
        .replace(/^\s*,\s*|\s*,\s*$/g, '')
        .trim();
    };

    const extractInfoboxField = (wikitext, fieldPattern) => {
      const m = wikitext.match(new RegExp(`\\|\\s*(?:${fieldPattern})\\s*=\\s*([^\\n]*(?:\\n(?!\\s*\\|)[^\\n]*)*)`, 'i'));
      return m ? cleanWikiField(m[1]).replace(/,\s*$/, '') : '';
    };

    const fetchWikiDetails = async () => {
      try {
        const srRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(title + ' video game')}&format=json&origin=*`, { signal: controller.signal, headers }).then(r => r.json());
        const hits = (srRes?.query?.search || []).filter(h => !/list of|characters of|franchise/i.test(h.title));
        const normTarget = title.toLowerCase().replace(/\s*\(video game\)/i, '').trim();
        const exactHit = hits.find(h => h.title.toLowerCase().replace(/\s*\([^)]*video game\)/i, '').trim() === normTarget)
          || hits.find(h => h.title.toLowerCase().includes(normTarget));
        const bestHit = exactHit || hits[0];
        if (!bestHit) return { found: false };

        const pageRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=revisions|pageimages|description|extracts&pilicense=any&exintro=1&explaintext=1&exsentences=2&pithumbsize=500&rvprop=content&rvsection=0&titles=${encodeURIComponent(bestHit.title)}&format=json&origin=*`, { signal: controller.signal, headers }).then(r => r.json());
        const page = Object.values(pageRes?.query?.pages || {})[0];
        if (!page || page.missing !== undefined) return { found: false };

        const wt = page.revisions?.[0]?.['*'] || '';
        const genre = extractInfoboxField(wt, 'genre|genres');
        const developer = extractInfoboxField(wt, 'developer|developers');
        const platforms = extractInfoboxField(wt, 'platforms?|platform');
        const desc = (page.description || '').trim();
        const extract = (page.extract || '').trim();
        const yrMatch = (desc + ' ' + extract + ' ' + wt.slice(0, 1200)).match(/\b(19[89]\d|20[0-2]\d)\b/);
        let thumbUrl = page.thumbnail?.source || '';
        if (!thumbUrl) {
          const imgField = extractInfoboxField(wt, 'image|logo');
          if (imgField && /\.(png|jpe?g|webp|svg)$/i.test(imgField)) {
            try {
              const fileTitle = imgField.startsWith('File:') ? imgField : ('File:' + imgField);
              const iiRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&titles=${encodeURIComponent(fileTitle)}&format=json&origin=*`, { signal: controller.signal, headers }).then(r => r.json());
              const iiPage = Object.values(iiRes?.query?.pages || {})[0];
              thumbUrl = iiPage?.imageinfo?.[0]?.url || '';
            } catch (e) {}
          }
        }

        return {
          found: true,
          title: (page.title || title).replace(/\s*\(video game\)|\s*\(\d{4} video game\)/gi, '').trim(),
          genre,
          developer,
          platforms,
          description: [genre, desc, platforms].filter(Boolean).join(' • '),
          extract,
          year: yrMatch ? yrMatch[1] : '',
          thumbnail: thumbUrl
        };
      } catch (e) {
        return { found: false };
      }
    };

    const fetchSteamDetails = async () => {
      if (!appId) return null;
      try {
        const steamDet = await fetch(`https://store.steampowered.com/api/appdetails?appids=${encodeURIComponent(appId)}&l=english`, { signal: controller.signal, headers }).then(r => r.json());
        const d = steamDet?.[appId]?.data;
        if (!d) return null;
        const genres = (d.genres || []).map(g => g.description).join(', ');
        const categories = (d.categories || []).map(c => c.description).join(', ');
        const yrMatch = (d.release_date?.date || '').match(/\b(19[89]\d|20[0-2]\d)\b/);
        return {
          found: true,
          title: d.name || title,
          genre: genres,
          developer: Array.isArray(d.developers) ? d.developers[0] : '',
          description: genres + (categories ? ' ' + categories : ''),
          extract: d.short_description || '',
          year: yrMatch ? yrMatch[1] : '',
          thumbnail: `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/library_600x900.jpg`,
          headerImage: d.header_image || ''
        };
      } catch (e) {
        return null;
      }
    };

    Promise.all([fetchWikiDetails(), fetchSteamDetails()])
      .then(([wikiRes, steamRes]) => {
        clearTimeout(timeout);
        if (!wikiRes?.found && !steamRes?.found) {
          res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
          return res.end(JSON.stringify({ found: false }));
        }
        const combined = {
          found: true,
          title: steamRes?.title || wikiRes?.title || title,
          year: wikiRes?.year || steamRes?.year || '',
          genre: wikiRes?.genre || steamRes?.genre || '',
          developer: wikiRes?.developer || steamRes?.developer || '',
          platforms: wikiRes?.platforms || (steamRes ? 'PC' : ''),
          description: [steamRes?.description, wikiRes?.description].filter(Boolean).join(' '),
          extract: steamRes?.extract || wikiRes?.extract || '',
          thumbnail: wikiRes?.thumbnail || steamRes?.thumbnail || '',
          headerImage: steamRes?.headerImage || steamRes?.thumbnail || wikiRes?.thumbnail || ''
        };
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify(combined));
      })
      .catch(() => {
        clearTimeout(timeout);
        res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ found: false }));
      });
    return;
  }

  // Static file serving
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  const filePath = path.join(PUBLIC_DIR, reqPath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 Server Error: ' + err.code);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

if (require.main === module) {
  server.listen(PORT, '0.0.0.0', () => {
    const localIp = getLocalIp();
    console.log(`🌸 Seon Study Room is running locally on:`);
    console.log(`   - Laptop:  http://localhost:${PORT}/`);
    console.log(`   - Wi-Fi:   http://${localIp}:${PORT}/`);
    console.log(`💾 Local disk state saved at: ${STATE_FILE}`);
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    server,
    mergeStates,
    getLocalIp,
    PORT,
    STATE_FILE
  };
}
