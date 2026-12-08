// Vercel Serverless Function: Game Details & Genres Lookup (Wikipedia + Steam appdetails)
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  const title = String((req.query && req.query.title) || '').trim();
  const appId = String((req.query && req.query.appId) || '').trim();
  if (!title && !appId) {
    return res.status(200).json({ found: false });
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
    if (!title) return { found: false };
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

  try {
    const [wikiRes, steamRes] = await Promise.all([fetchWikiDetails(), fetchSteamDetails()]);
    clearTimeout(timeout);
    if (!wikiRes?.found && !steamRes?.found) {
      return res.status(200).json({ found: false });
    }
    return res.status(200).json({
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
    });
  } catch (err) {
    clearTimeout(timeout);
    return res.status(200).json({ found: false });
  }
};
