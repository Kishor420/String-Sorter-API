import type { VercelRequest, VercelResponse } from '@vercel/node';

function getBody(req: VercelRequest): Record<string, unknown> | null {
  const raw = req.body;
  if (raw === undefined || raw === null) return null;
  if (typeof raw === 'object' && !Array.isArray(raw)) return raw as Record<string, unknown>;
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return null;
    }
  }
  return null;
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = getBody(req);
    const data = body?.['data'];

    if (data === undefined || data === null) {
      return res.status(400).json({ error: '"data" field is required' });
    }

    const str = typeof data === 'string' ? data : String(data);
    const word = [...str].sort();
    return res.status(200).json({ word });
  } catch (err) {
    console.error('Sort API error:', err);
    return res.status(500).json({ error: 'A server error has occurred' });
  }
}
