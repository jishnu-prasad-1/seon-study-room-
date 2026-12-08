// Vercel Serverless Function: Movie Details & Synopsis Lookup (Wikipedia API)
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  const title = String((req.query && req.query.title) || '').trim();
  if (!title) {
    return res.status(200).json({ found: false });
  }

  const headers = { 'User-Agent': 'SeonStudyRoomApp/1.0 (studyroom@app.local)' };
  const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(title + ' film')}&format=json&origin=*`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(searchUrl, { signal: controller.signal, headers });
    const data = await response.json();
    clearTimeout(timeout);

    const firstHit = (data.query?.search || [])[0];
    if (firstHit) {
      const cleanSnippet = (firstHit.snippet || '').replace(/<[^>]+>/g, '');
      return res.status(200).json({
        found: true,
        title: firstHit.title,
        description: '',
        extract: cleanSnippet,
        snippet: cleanSnippet
      });
    }
    return res.status(200).json({ found: false });
  } catch (err) {
    clearTimeout(timeout);
    return res.status(200).json({ found: false });
  }
};
