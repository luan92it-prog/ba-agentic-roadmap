import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);
const clients = new Set();
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const reload = `<script>const events = new EventSource('/__reload'); events.onmessage = () => location.reload();</script>`;

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/__reload') {
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
      res.write(': connected\n\n');
      clients.add(res);
      req.on('close', () => clients.delete(res));
      return;
    }
    const relative = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
    if (relative !== 'index.html' && !/^src\/[a-zA-Z0-9_-]+\.(js|css)$/.test(relative)) {
      res.writeHead(404).end('Not found');
      return;
    }
    const file = path.join(root, relative);
    if (!(await stat(file)).isFile()) throw new Error('Not a file');
    let body = await readFile(file);
    if (relative === 'index.html') body = body.toString().replace('</body>', `${reload}</body>`);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)], 'Cache-Control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
});

let timer;
const refresh = () => {
  clearTimeout(timer);
  timer = setTimeout(() => clients.forEach(client => client.write('data: reload\n\n')), 120);
};
watch(path.join(root, 'src'), refresh);
watch(root, (_, filename) => { if (filename === 'index.html') refresh(); });
server.listen(port, '127.0.0.1', () => console.log(`BA Agentic Roadmap: http://localhost:${port}`));
