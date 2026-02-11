#!/usr/bin/env node
const { spawn } = require('child_process');
const path = require('path');

const nextBin = path.join(__dirname, 'node_modules', '.bin', 'next');
const proc = spawn('node', [nextBin, 'dev', '--port', '3000'], {
  stdio: 'inherit',
  cwd: __dirname,
  shell: true
});

proc.on('error', (err) => {
  console.error('Failed to start Next.js:', err);
  process.exit(1);
});

process.on('SIGINT', () => {
  proc.kill('SIGINT');
});
