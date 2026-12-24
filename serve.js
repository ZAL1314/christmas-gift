const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8849;
const ROOT = __dirname;
const IMG_DIR = path.join(ROOT, 'images');
const PHOTOS_JSON = path.join(IMG_DIR, 'photos.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.mp3': 'audio/mpeg',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.bin': 'application/octet-stream',
  '.data': 'application/octet-stream',
  '.task': 'application/octet-stream'
};

/* 把本地挑选的照片固化进站点 images/ 目录，部署后访客也能看到同一组照片 */
function savePhoto(body) {
  const m = /^data:image\/(jpeg|jpg|png);base64,(.+)$/i.exec(body.dataUrl || '');
  if (!m) throw new Error('invalid image data');
  const buf = Buffer.from(m[2], 'base64');
  if (!buf.length || buf.length > 12 * 1024 * 1024) throw new Error('image too large');
  fs.mkdirSync(IMG_DIR, { recursive: true });
  let list = [];
  try { list = JSON.parse(fs.readFileSync(PHOTOS_JSON, 'utf8')); } catch (e) { list = []; }
  if (!Array.isArray(list)) list = [];
  if (list.length >= 24) throw new Error('too many photos');
  let maxN = 0;
  for (const p of list) {
    const mm = /photo-(\d+)\./i.exec(p.file || '');
    if (mm) maxN = Math.max(maxN, parseInt(mm[1], 10));
  }
  const n = String(maxN + 1).padStart(2, '0');
  const file = 'photo-' + n + (m[1].toLowerCase() === 'png' ? '.png' : '.jpg');
  fs.writeFileSync(path.join(IMG_DIR, file), buf);
  const item = {
    file: 'images/' + file,
    ratio: Number(body.ratio) || 1,
    w: Math.max(1, Math.round(Number(body.w) || 760)),
    h: Math.max(1, Math.round(Number(body.h) || 760))
  };
  list.push(item);
  fs.writeFileSync(PHOTOS_JSON, JSON.stringify(list, null, 2), 'utf8');
  return item;
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);

  if (req.method === 'POST' && urlPath === '/api/photos') {
    let raw = '';
    req.on('data', (c) => {
      raw += c;
      if (raw.length > 16 * 1024 * 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        const item = savePhoto(JSON.parse(raw));
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(JSON.stringify({ ok: true, item }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: String(e && e.message || e) }));
      }
    });
    return;
  }

  let p = urlPath === '/' ? '/index.html' : urlPath;
  const filePath = path.join(ROOT, path.normalize(p).replace(/^([\\/])+/, ''));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403); res.end('Forbidden'); return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not Found'); return; }
    const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('server running at http://localhost:' + PORT + '/');
});