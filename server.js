const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const base = path.resolve(__dirname);

function contentType(file) {
  const ext = path.extname(file).toLowerCase();
  switch (ext) {
    case '.html': return 'text/html; charset=utf-8';
    case '.js': return 'application/javascript; charset=utf-8';
    case '.css': return 'text/css; charset=utf-8';
    case '.png': return 'image/png';
    case '.jpg': case '.jpeg': return 'image/jpeg';
    case '.svg': return 'image/svg+xml';
    case '.json': return 'application/json';
    case '.ico': return 'image/x-icon';
    default: return 'application/octet-stream';
  }
}

const server = http.createServer((req, res) => {
  let reqPath = decodeURIComponent(req.url.split('?')[0] || '');
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  // Ensure we join relative path to base to avoid absolute-path semantics on Windows
  const safeJoined = path.join(base, '.' + reqPath);
  const filePath = path.normalize(safeJoined);

  console.log('REQ', req.method, req.url, '->', filePath);

  // Prevent directory traversal
  if (!filePath.startsWith(base)) {
    res.writeHead(400);
    return res.end('Bad Request');
  }

  fs.stat(filePath, (err, stats) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }

    if (stats.isDirectory()) {
      const indexFile = path.join(filePath, 'index.html');
      fs.access(indexFile, fs.constants.R_OK, (err2) => {
        if (err2) { res.writeHead(404); return res.end('Not found'); }
        res.writeHead(200, { 'Content-Type': contentType(indexFile) });
        fs.createReadStream(indexFile).pipe(res);
      });
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType(filePath) });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Static server running on http://localhost:${port}/`);
});

process.on('SIGINT', () => {
  console.log('Shutting down server...');
  server.close(() => process.exit(0));
});
