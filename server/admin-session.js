import { SignJWT, jwtVerify } from 'jose';

export const ADMIN_COOKIE = '__Host-ulka-admin';
export const SESSION_SECONDS = 60 * 60;
const issuer = 'ulka-admin';
const audience = 'ulka-owner';

function sessionKey() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 43) throw new Error('Admin authentication is not configured');
  return new TextEncoder().encode(secret);
}

export function readSessionCookie(header = '') {
  const matches = header.split(';').map(v => v.trim()).filter(v => v.startsWith(ADMIN_COOKIE + '='));
  return matches.length === 1 ? matches[0].slice(ADMIN_COOKIE.length + 1) : '';
}

export async function createSession() {
  return new SignJWT({ role: 'owner' }).setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setSubject('owner').setIssuer(issuer).setAudience(audience).setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`).sign(sessionKey());
}

export async function verifySession(cookieHeader) {
  try {
    const token = readSessionCookie(cookieHeader);
    if (!token) return null;
    const { payload } = await jwtVerify(token, sessionKey(), {
      algorithms: ['HS256'], issuer, audience, subject: 'owner',
      typ: 'JWT', maxTokenAge: `${SESSION_SECONDS}s`, requiredClaims: ['exp', 'iat'],
    });
    return payload.role === 'owner' ? { expiresAt: payload.exp * 1000 } : null;
  } catch { return null; }
}

export function sessionCookie(token, maxAge = SESSION_SECONDS) {
  return `${ADMIN_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}
