import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const child = spawn(process.execPath, ['server.js'], {
    cwd: path.join(rootPath, 'backend'),
    env: { ...process.env, NODE_ENV: process.env.NODE_ENV || 'production' },
    stdio: 'inherit'
});

child.on('error', (error) => {
    console.error(`Could not start the production server: ${error.message}`);
    process.exitCode = 1;
});

child.on('exit', (code) => {
    process.exitCode = code ?? 1;
});

process.on('SIGINT', () => child.kill('SIGINT'));
process.on('SIGTERM', () => child.kill('SIGTERM'));
