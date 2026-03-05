import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const url = req.query['url'];
  const email = req.query['email'];

  if (!url || !email) {
    return res.status(400).json({ error: 'Both "url" and "email" query parameters are required' });
  }

  const validationUrl =
    `https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task` +
    `?url=${encodeURIComponent(String(url))}&email=${encodeURIComponent(String(email))}`;

  try {
    const upstream = await fetch(validationUrl);
    const text = await upstream.text();

    try {
      const json = JSON.parse(text);
      return res.status(upstream.status).json(json);
    } catch {
      return res.status(upstream.status).send(text);
    }
  } catch (err) {
    return res.status(502).json({ error: 'Failed to reach validation endpoint' });
  }
}
