module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const url = new URL(req.url || '/', 'https://yova4kglock.vercel.app');
  const modelo = (url.searchParams.get('modelo') || '').trim();

  if (modelo.length < 2) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ ok: false, error: 'invalid_model' }));
  }

  try {
    const upstream = 'https://knoxvanguard.app/buscar.php?modelo=' + encodeURIComponent(modelo);
    const r = await fetch(upstream, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const text = await r.text();
    res.statusCode = r.status;
    res.end(text);
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ ok: false, error: 'upstream_failed' }));
  }
};
