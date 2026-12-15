/**
 * Sirve el sitio estático de out/ (D-022) en el puerto de este worktree.
 * `next start` no funciona con `output: 'export'`; esto lo reemplaza sin dependencias.
 * Orden del puerto: PORT de la terminal → PORT de frontend/.env → 3000.
 * Si ese puerto está ocupado, prueba los siguientes y muestra la dirección que quedó.
 */
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'out');
const envFile = join(root, '.env');
const fromFile = existsSync(envFile) ? parseEnv(readFileSync(envFile, 'utf8')).PORT : undefined;
const port = Number(process.env.PORT || fromFile || 3000);

if (!existsSync(outDir)) {
  console.error('No existe out/. Corre primero `npm run build`.');
  process.exit(1);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

function resolveFile(urlPath) {
  let path;
  try {
    path = decodeURIComponent(urlPath.split('?')[0]);
  } catch {
    return null;
  }
  const clean = normalize(path).replace(/^(\.\.[/\\])+/, '');
  const base = join(outDir, clean);
  if (!base.startsWith(outDir)) return null;
  for (const candidate of [base, `${base}.html`, join(base, 'index.html')]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

const server = createServer((req, res) => {
  const file = resolveFile(req.url ?? '/');
  const target = file ?? join(outDir, '404.html');
  res.writeHead(file ? 200 : 404, {
    'Content-Type': TYPES[extname(target)] ?? 'application/octet-stream',
  });
  createReadStream(target).pipe(res);
});

const MAX_TRIES = 20;
let current = port;

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE' && current < port + MAX_TRIES) {
    console.log(`El puerto ${current} está ocupado; pruebo el ${current + 1}.`);
    current += 1;
    server.listen(current);
    return;
  }
  console.error(
    error.code === 'EADDRINUSE'
      ? `Los puertos ${port} a ${current} están ocupados. Prueba con otro: PORT=4000 npm run start`
      : error.message,
  );
  process.exit(1);
});

server.on('listening', () => {
  console.log(`\nDemo de CIMA lista: abre http://localhost:${current}\n`);
});

server.listen(current);
