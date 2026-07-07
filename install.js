#!/usr/bin/env node
import { fileURLToPath } from 'url';
import { resolve, join } from 'path';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import process from 'process';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const scriptPath = resolve(__dirname, 'statusline.js');

const statusLineConfig = {
  type: 'command',
  command: `node "${scriptPath}"`
};

const settingsPath = join(
  process.env.HOME || process.env.USERPROFILE,
  '.claude', 'settings.json'
);

console.log('\n=== CC Statusline Installer ===\n');

if (!existsSync(settingsPath)) {
  console.log('❌ ~/.claude/settings.json not found.');
  console.log('   Claude Code not detected. Install Claude Code first.\n');
  process.exit(1);
}

let settings;
try {
  settings = JSON.parse(readFileSync(settingsPath, 'utf-8'));
} catch (e) {
  console.log('❌ Failed to parse settings.json:', e.message);
  process.exit(1);
}

settings.statusLine = statusLineConfig;

try {
  writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + '\n');
  print(settingsPath);
  console.log('\n✅ Done. Restart Claude Code (or open new terminal) to see the statusline.\n');
} catch (e) {
  console.log('❌ Failed to write settings:', e.message);
  process.exit(1);
}

function print(...args) {
  process.stdout.write(args.join(''));
}
