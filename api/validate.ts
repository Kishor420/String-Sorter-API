import type { VercelRequest, VercelResponse } from '@vercel/node';

const VALIDATION_BASE =
  'https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url, email } = req.query;

  if (!url || !email) {
    return res
      .status(400)
      .json({ error: 'Both "url" and "email" query parameters are required' });
  }

  const validationUrl = `${VALIDATION_BASE}?url=${encodeURIComponent(
    String(url),
  )}&email=${encodeURIComponent(String(email))}`;

  try {
    const upstream = await fetch(validationUrl);
    const contentType = upstream.headers.get('content-type') ?? '';

    if (contentType.includes('application/json')) {
      const body = await upstream.json();
      return res.status(upstream.status).json(body);
    }

    const text = await upstream.text();
    return res.status(upstream.status).send(text);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return res
      .status(502)
      .json({ error: 'Failed to reach validation endpoint', details: message });
  }
}
