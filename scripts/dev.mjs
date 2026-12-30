import { spawn } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const nodeBin = process.execPath;

const backendProc = spawn(
  nodeBin,
  [path.join(root, 'node_modules/tsx/dist/cli.mjs'), path.join(root, 'backend/index.ts')],
  {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, PORT: process.env.PORT || '3001' },
  }
);

const frontendProc = spawn(
  nodeBin,
  [
    path.join(root, 'node_modules/vite/bin/vite.js'),
    'frontend',
    '--config',
    path.join(root, 'frontend/vite.config.ts'),
    '--port',
    '5173',
  ],
  {
    cwd: root,
    stdio: 'inherit',
    env: process.env,
  }
);

function shutdown(code = 0) {
  try {
    backendProc.kill();
  } catch {
    // ignore
  }
  try {
    frontendProc.kill();
  } catch {
    // ignore
  }
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

backendProc.on('exit', (code) => {
  if (code && code !== 0) shutdown(code);
});

frontendProc.on('exit', (code) => {
  shutdown(code ?? 0);
});
