// Local API adapter. Production uses Vercel Functions and Routing Middleware.
import http from 'node:http';
import handler from '../api/admin-auth.js';
http.createServer(async (req, res) => {
  if (!req.url.startsWith('/api/admin-auth')) { res.writeHead(404).end(); return; }
  let raw = '';
  for await (const chunk of req) { raw += chunk; if (raw.length > 2048) { res.writeHead(413).end(); return; } }
  try { req.body = raw ? JSON.parse(raw) : undefined; } catch { res.writeHead(400).end(); return; }
  res.status = code => { res.statusCode = code; return res; };
  res.json = value => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(value)); return res; };
  await handler(req, res);
}).listen(5180, '127.0.0.1', () => console.log('Local admin API on http://127.0.0.1:5180'));
