// Vercel Serverless Function: Live Online Movie Search (IMDb Suggestion API proxy)
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  const q = String((req.query && req.query.q) || '').trim();
  if (!q) {
    return res.status(200).json({ results: [] });
  }

  const cleanQ = q.toLowerCase().replace(/[^a-z0-9]/g, '');
  const firstChar = cleanQ[0] || 'a';
  const imdbUrl = `https://v3.sg.media-imdb.com/suggestion/titles/${firstChar}/${encodeURIComponent(cleanQ)}.json`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(imdbUrl, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    });
    const data = await response.json();
    clearTimeout(timeout);

    const list = (data.d || []).slice(0, 10).map(m => {
      let posterUrl = '';
      if (m.i) {
        if (typeof m.i === 'string') posterUrl = m.i;
        else if (m.i.imageUrl) posterUrl = m.i.imageUrl;
        else if (Array.isArray(m.i) && m.i[0]) posterUrl = m.i[0];
      }
      return {
        id: m.id || ('mov-' + Math.random().toString(36).slice(2, 8)),
        title: m.l || q,
        year: m.y ? String(m.y) : (m.tl ? String(m.tl) : ''),
        poster: posterUrl,
        type: m.qid || m.q || 'movie',
        stars: m.s || ''
      };
    });

    return res.status(200).json({ results: list });
  } catch (err) {
    clearTimeout(timeout);
    return res.status(200).json({ results: [], error: err.message });
  }
};
