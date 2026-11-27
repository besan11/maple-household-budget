// Maple Household Budget — screenshot runner. Serves app/ locally and
// captures each view in shots.json with headless Chrome, then converts to
// JPEG (each at most 256 KiB). Everything is served from localhost, so no
// proxy and no network are involved; the shots are real renders of the
// site's own code. Usage: node shoot.mjs [--only 1-dashboard.jpg]
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const CHROME = join(process.env.HOME, '.cache/chrome-for-testing/chrome-linux64/chrome');
const PORT = 8082;
const SHOTS = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', ...opts });
  if (r.error) throw r.error;
  return r;
}

function listening(port) {
  const r = run('node', ['-e', `require('net').connect(${port},'127.0.0.1').on('connect',()=>process.exit(0)).on('error',()=>process.exit(1))`]);
  return r.status === 0;
}

let server = null;
if (!listening(PORT)) {
  server = spawn('node', [join(here, 'serve.ts'), '--port', String(PORT)], { detached: true, stdio: 'ignore' });
  server.unref();
  const deadline = Date.now() + 10000;
  while (!listening(PORT) && Date.now() < deadline) {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
  }
  if (!listening(PORT)) throw new Error('server did not start');
}

const outDir = join(here, 'screenshots');
mkdirSync(outDir, { recursive: true });

for (const shot of SHOTS) {
  if (only && shot.file !== only) continue;
  const png = join(outDir, shot.file.replace(/\.jpe?g$/, '.png'));
  const jpg = join(outDir, shot.file);
  const url = `http://localhost:${PORT}/${shot.url}`;
  console.log(`shot ${shot.file}: ${shot.width}x${shot.height} ${url}`);
  const r = run(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    `--window-size=${shot.width},${shot.height}`,
    '--virtual-time-budget=9000',
    `--screenshot=${png}`, url,
  ]);
  if (r.status !== 0) throw new Error(`chrome failed for ${shot.file}: ${(r.stderr || '').slice(0, 500)}`);
  if (!existsSync(png)) throw new Error(`no png for ${shot.file}`);
  const c = run('ffmpeg', ['-y', '-v', 'error', '-i', png, '-q:v', '3', jpg]);
  if (c.status !== 0) throw new Error(`ffmpeg failed for ${shot.file}`);
  rmSync(png);
  const bytes = statSync(jpg).size;
  console.log(`  ${shot.file}: ${bytes} bytes`);
  if (bytes > 262144) throw new Error(`${shot.file} over 256 KiB (${bytes})`);
}

if (server) {
  try { server.kill('SIGTERM'); } catch { /* already gone */ }
}
console.log('shots done');
