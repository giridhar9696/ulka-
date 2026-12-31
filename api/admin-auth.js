import { scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { createSession, verifySession, sessionCookie } from '../server/admin-session.js';

const derive = promisify(scrypt);
const attempts = new Map();
const WINDOW = 15 * 60 * 1000;

function rateLimited(req) {
  // Per-instance backstop; the deployed Vercel Firewall rule enforces the shared limit.
  const ip = String(req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  if (attempts.size >= 10000 && !attempts.has(ip)) return true;
  const state = attempts.get(ip) || { count: 0, until: now + WINDOW };
  state.count++; attempts.set(ip, state);
  return state.count > 5;
}

function sameOrigin(req) {
  try {
    return new URL(req.headers.origin).host === req.headers.host && req.headers['sec-fetch-site'] !== 'cross-site';
  } catch { return false; }
}

async function credentialsMatch(username, password) {
  const expectedUser = process.env.ADMIN_USERNAME;
  const stored = process.env.ADMIN_PASSWORD_HASH;
  if (!expectedUser || !stored || !process.env.ADMIN_SESSION_SECRET) throw new Error('Configuration missing');
  const [version, salt, hash] = stored.split(':');
  if (version !== 'scrypt' || !/^[a-f0-9]{32}$/.test(salt || '') || !/^[a-f0-9]{128}$/.test(hash || '')) throw new Error('Configuration invalid');
  const actual = await derive(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 67108864 });
  const digest = value => createHash('sha256').update(value).digest();
  return timingSafeEqual(actual, Buffer.from(hash, 'hex')) && timingSafeEqual(digest(username), digest(expectedUser));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Vary', 'Cookie');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  const reply = (status, value) => res.status(status).json(value);
  if (req.method === 'GET') {
    const session = await verifySession(req.headers.cookie);
    return reply(session ? 200 : 401, session || { error: 'Sign in to continue.' });
  }
  if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return reply(405, { error: 'Method not allowed.' }); }
  if (!sameOrigin(req)) return reply(403, { error: 'Please submit this form from the ULKA login page.' });
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) return reply(415, { error: 'Invalid request.' });
  if (Number(req.headers['content-length'] || 0) > 2048) return reply(413, { error: 'Invalid request.' });
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400, { error: 'Invalid request.' });
  if (new URL(req.url, 'https://ulka.invalid').searchParams.get('action') !== body.action) return reply(400, { error: 'Invalid request.' });
  if (body.action === 'logout') {
    res.setHeader('Set-Cookie', sessionCookie('', 0));
    return reply(200, { ok: true });
  }
  if (body.action !== 'login') return reply(400, { error: 'Invalid request.' });
  if (rateLimited(req)) { res.setHeader('Retry-After', '900'); return reply(429, { error: 'Too many attempts. Please try again in 15 minutes.' }); }
  if (typeof body.username !== 'string' || typeof body.password !== 'string' || !body.username || body.username.length > 128 || !body.password || body.password.length > 256) return reply(400, { error: 'Enter your username and password.' });
  try {
    if (!await credentialsMatch(body.username, body.password)) return reply(401, { error: 'The username or password is incorrect.' });
    res.setHeader('Set-Cookie', sessionCookie(await createSession()));
    return reply(200, { ok: true });
  } catch { return reply(503, { error: 'Sign-in is temporarily unavailable. Please try again shortly.' }); }
}
