const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const logsDir = path.join(rootDir, 'scripts', 'logs');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const logPath = path.join(logsDir, `qa-smoke-${stamp}.log`);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

ensureDir(logsDir);
const logStream = fs.createWriteStream(logPath, { flags: 'a' });

logStream.write(`BillSwift POS QA Smoke Run\n`);
logStream.write(`Timestamp: ${new Date().toISOString()}\n`);
logStream.write(`Node: ${process.version}\n`);
logStream.write(`CWD: ${rootDir}\n\n`);

const child = spawn(process.execPath, [path.join(rootDir, 'scripts', 'qa-smoke.js')], {
  cwd: rootDir,
  stdio: ['ignore', 'pipe', 'pipe'],
  env: process.env,
});

child.stdout.on('data', (chunk) => {
  process.stdout.write(chunk);
  logStream.write(chunk);
});

child.stderr.on('data', (chunk) => {
  process.stderr.write(chunk);
  logStream.write(chunk);
});

child.on('close', (code) => {
  logStream.write(`\nExit code: ${code}\n`);
  logStream.end();
  if (code === 0) {
    console.log(`\nLog saved: ${logPath}`);
  } else {
    console.error(`\nLog saved: ${logPath}`);
  }
  process.exit(code);
});
