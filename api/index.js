const ALLOWED = ['open.bigmodel.cn', 'api.deepseek.com'];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const target = req.query.target;
  let host = '';
  try { host = new URL(target).hostname; } catch (e) {}
  if (req.method !== 'POST' || !ALLOWED.includes(host)) {
    return res.status(403).send('Not allowed');
  }

  const r = await fetch(target, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': req.headers.authorization || '',
    },
    body: JSON.stringify(req.body),
  });
  const text = await r.text();
  res.status(r.status).setHeader('Content-Type', 'application/json').send(text);
}
