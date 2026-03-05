import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const data = body && body.data;

    if (typeof data !== 'string') {
      return res.status(400).json({ error: '"data" field is required and must be a string' });
    }

    const word = data.split('').sort();
    return res.status(200).json({ word });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}
