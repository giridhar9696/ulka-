import { next } from '@vercel/functions';
import { verifySession } from './server/admin-session.js';

export const config = { matcher: ['/admin/:path*'] };

export default async function middleware(request) {
  const url = new URL(request.url);
  const login = url.pathname.replace(/\/+$/, '') === '/admin/login';
  const session = await verifySession(request.headers.get('cookie') || '');
  const response = !session && !login ? new Response(null, { status: 303, headers: { Location: new URL('/admin/login', url).href } })
    : session && login ? new Response(null, { status: 303, headers: { Location: new URL('/admin', url).href } }) : next();
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'same-origin');
  return response;
}
