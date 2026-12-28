import crypto from 'node:crypto';

function signToken(payload, secret) {
  const encode = (value) => Buffer.from(JSON.stringify(value))
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  const header = encode({ alg: 'HS256', typ: 'JWT' });
  const body = encode(payload);
  const signature = crypto.createHmac('sha256', secret)
    .update(`${header}.${body}`)
    .digest('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  return `${header}.${body}.${signature}`;
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const username = String(req.body?.username || '');
  const password = String(req.body?.password || '');
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD;
  const jwtSecret = process.env.JWT_SECRET;

  if (!adminPassword || !jwtSecret) {
    return res.status(500).json({ error: 'Konfigurasi autentikasi server belum lengkap' });
  }

  const usernameMatches = username === adminUsername;
  const passwordHash = crypto.createHash('sha256').update(password).digest();
  const adminHash = crypto.createHash('sha256').update(adminPassword).digest();
  const passwordMatches = crypto.timingSafeEqual(passwordHash, adminHash);

  if (!usernameMatches || !passwordMatches) {
    return res.status(401).json({ error: 'Username atau password admin salah' });
  }

  const now = Math.floor(Date.now() / 1000);
  const token = signToken({ role: 'admin', iat: now, exp: now + 60 * 60 * 8 }, jwtSecret);
  return res.json({ token, expiresAt: new Date((now + 60 * 60 * 8) * 1000).toISOString() });
}
