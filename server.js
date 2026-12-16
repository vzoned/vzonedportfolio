/**
 * Optional local server for VZONED Portfolio:
 * Serves static files AND persists Instagram-style Reel likes to data/reel-likes.json.
 * Usage: node server.js (defaults to http://localhost:3001)
 */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const DRIVE_ID_RE = /^[a-zA-Z0-9_-]{15,60}$/;

const PORT = Number(process.env.PORT || 3001);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const LIKES_FILE = path.join(DATA_DIR, 'reel-likes.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4'
};

function readLikes() {
  try {
    if (fs.existsSync(LIKES_FILE)) {
      return JSON.parse(fs.readFileSync(LIKES_FILE, 'utf8'));
    }
  } catch (_) {}
  return {};
}

function writeLikes(data) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(LIKES_FILE, JSON.stringify(data, null, 2));
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  // CORS headers for local dev
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API: GET all persisted reel likes
  if (req.method === 'GET' && urlPath === '/api/reels/likes') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(readLikes()));
    return;
  }

  // API: GET Range-proxied MP4 stream for autoplayable Reels (avoids cross-origin ORB)
  if (req.method === 'GET' && urlPath === '/api/reel-video') {
    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
    const fileId = (parsedUrl.searchParams.get('id') || '').trim();
    if (!DRIVE_ID_RE.test(fileId)) {
      res.writeHead(400);
      res.end('Invalid id');
      return;
    }
    const headers = { 'User-Agent': 'Mozilla/5.0' };
    if (req.headers.range) headers.Range = req.headers.range;
    const pipeDrive = (targetUrl, depth = 0) => {
      if (depth > 4) { res.writeHead(502); res.end(); return; }
      https.get(targetUrl, { headers }, (up) => {
        if (up.statusCode >= 300 && up.statusCode < 400 && up.headers.location) {
          up.resume();
          pipeDrive(up.headers.location, depth + 1);
          return;
        }
        const ctype = up.headers['content-type'] || 'video/mp4';
        if (ctype.includes('text/html') && depth === 0) {
          up.resume();
          pipeDrive(`https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`, 1);
          return;
        }
        const outHeaders = {
          'Content-Type': ctype,
          'Accept-Ranges': up.headers['accept-ranges'] || 'bytes'
        };
        if (up.headers['content-length']) outHeaders['Content-Length'] = up.headers['content-length'];
        if (up.headers['content-range']) outHeaders['Content-Range'] = up.headers['content-range'];
        res.writeHead(up.statusCode || 200, outHeaders);
        up.pipe(res);
      }).on('error', () => {
        if (!res.headersSent) { res.writeHead(502); res.end(); }
      });
    };
    pipeDrive(`https://drive.google.com/uc?export=download&id=${fileId}`);
    return;
  }

  // API: POST like/unlike update
  if (req.method === 'POST' && urlPath === '/api/reels/like') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e5) req.destroy();
    });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const id = String(payload.id || '').trim();
        if (!id) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Missing reel id' }));
          return;
        }
        const likes = readLikes();
        likes[id] = {
          count: Number(payload.count || 0),
          liked: Boolean(payload.liked),
          cat: String(payload.cat || 'all'),
          updatedAt: new Date().toISOString()
        };
        writeLikes(likes);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, id, data: likes[id] }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  // Static file server
  const safePath = path.normalize(urlPath === '/' ? '/index.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(ROOT, safePath);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`VZONED local server running at http://localhost:${PORT}`);
});
