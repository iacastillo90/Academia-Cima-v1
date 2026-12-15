/**
 * Arranca `next dev` o `next start` en el puerto de este worktree (ORCHESTRATION.md §7).
 *
 * Next no lee PORT desde .env, así que lo leemos aquí y lo pasamos con -p.
 * Orden: PORT de la terminal → PORT de frontend/.env → 3000.
 * Funciona igual en macOS, Linux y Windows (sin sintaxis de shell en package.json).
 */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';

const [command = 'dev', ...extra] = process.argv.slice(2);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const envFile = join(root, '.env');

const fromFile = existsSync(envFile) ? parseEnv(readFileSync(envFile, 'utf8')).PORT : undefined;
const port = process.env.PORT || fromFile || '3000';

const nextBin = createRequire(import.meta.url).resolve('next/dist/bin/next');
const child = spawn(process.execPath, [nextBin, command, '-p', port, ...extra], {
  cwd: root,
  stdio: 'inherit',
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}
child.on('exit', (code, signal) => process.exit(signal ? 1 : (code ?? 0)));
