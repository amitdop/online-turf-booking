import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const children = [];
let stopping = false;

const stopChildren = (exitCode = 0) => {
    if (stopping) return;
    stopping = true;
    process.exitCode = exitCode;
    children.forEach((child) => {
        if (child.exitCode === null) child.kill();
    });
};

for (const directory of ['backend', 'frontend']) {
    const child = spawn(npmCommand, ['run', 'dev'], {
        cwd: path.join(rootPath, directory),
        stdio: 'inherit',
        shell: process.platform === 'win32'
    });
    children.push(child);
    child.on('error', (error) => {
        console.error(`Could not start ${directory}: ${error.message}`);
        stopChildren(1);
    });
    child.on('exit', (code) => {
        if (!stopping) {
            console.error(`${directory} stopped unexpectedly.`);
            stopChildren(code || 1);
        }
    });
}

process.on('SIGINT', () => stopChildren());
process.on('SIGTERM', () => stopChildren());
