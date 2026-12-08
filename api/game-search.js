// Vercel Serverless Function: Live Online Game Search (Wikipedia Video Games + Steam Hybrid)
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  const q = String((req.query && req.query.q) || '').trim();
  if (!q) {
    return res.status(200).json({ results: [] });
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

  try {
    const [wikiRes, steamRes] = await Promise.allSettled([
      fetch(wikiUrl, { signal: controller.signal, headers }).then(r => r.json()),
      fetch(steamUrl, { signal: controller.signal, headers }).then(r => r.json())
    ]);
    clearTimeout(timeout);

    const qLower = q.toLowerCase().trim();
    const mergedMap = new Map();
    const steamCandidates = [];

    if (steamRes.status === 'fulfilled' && Array.isArray(steamRes.value?.items)) {
      steamRes.value.items.forEach(item => {
        const name = (item.name || '').replace(/[™®©]/g, '').trim();
        if (!name || isStoreNoise(name)) return;
        const appId = item.id ? String(item.id) : '';
        steamCandidates.push({
          id: appId ? `steam-${appId}` : ('gam-' + Math.random().toString(36).slice(2, 8)),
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

        const steamMatch = steamCandidates.find(s => !s.isVariant && s.baseKey === baseKey)
          || steamCandidates.find(s => s.baseKey === baseKey);

        const wikiThumb = p.thumbnail?.source || (baseKey === 'minecraft' ? 'https://upload.wikimedia.org/wikipedia/commons/8/84/Minecraft_Logo_%28higher_quality%29.png' : '');
        const primaryPoster = wikiThumb || (steamMatch ? steamMatch.poster : '');
        const secondaryPoster = wikiThumb && steamMatch ? steamMatch.poster : (steamMatch ? steamMatch.fallbackPoster : '');

        const cleanSentence = extract.split(/(?<=[.!?])\s+/)[0] || desc || 'Video Game';
        const infoSummary = cleanSentence.length > 130 ? (cleanSentence.slice(0, 127) + '...') : cleanSentence;
        const isGenericDesc = !desc || /^\d{4}\s+video game$/i.test(desc) || /^video game$/i.test(desc);

        let score = 50;
        if (rawTitle.toLowerCase() === qLower) score += 100;
        else if (rawTitle.toLowerCase().startsWith(qLower)) score += 40;
        if (wikiThumb) score += 20;
        if (cleanYear) score += 10;

        mergedMap.set(baseKey, {
          id: 'wiki-' + (p.pageid || Math.random().toString(36).slice(2, 8)),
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

    return res.status(200).json({ results: finalResults });
  } catch (err) {
    clearTimeout(timeout);
    return res.status(200).json({ results: [], error: err.message });
  }
};
