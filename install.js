#!/usr/bin/env node
import { fileURLToPath } from 'url';
import { resolve, dirname, join, basename } from 'path';
import {
  readFileSync,
  writeFileSync,
  existsSync,
  mkdirSync,
  copyFileSync,
  renameSync,
} from 'fs';
import { urlRepositoryIdentity } from './scripts/_lib.mjs';
import process from 'process';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

const INSTALL_DIR = join(
  process.env.HOME || process.env.USERPROFILE,
  '.claude',
  'scripts',
  'cc-statusline'
);
const SETTINGS_PATH = join(
  process.env.HOME || process.env.USERPROFILE,
  '.claude',
  'settings.json'
);

console.log('\n=== cc-statusline installer ===\n');

if (!existsSync(SETTINGS_PATH)) {
  console.error('ERROR: ~/.claude/settings.json not found.');
  console.error('       Install Claude Code first, then rerun this installer.\n');
  process.exit(1);
}

const pkgPath = resolve(__dirname, 'package.json');
if (!existsSync(pkgPath)) {
  console.error('ERROR: package.json missing in', __dirname);
  process.exit(1);
}
const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
const identity = {
  name: pkg.name || null,
  repositoryUrl: urlRepositoryIdentity(pkg) || null,
  scriptName: 'statusline.js',
  installedFrom: __dirname,
  version: pkg.version || null,
};
if (!identity.name && !identity.repositoryUrl) {
  console.error(
    'ERROR: package.json needs "name" or "repository.url" so the wrapper can find this project later.'
  );
  process.exit(1);
}

mkdirSync(INSTALL_DIR, { recursive: true });
for (const f of ['statusline.mjs', '_lib.mjs']) {
  const src = resolve(__dirname, 'scripts', f);
  if (!existsSync(src)) {
    console.error('ERROR', src, 'missing.');
    process.exit(1);
  }
  copyFileSync(src, resolve(INSTALL_DIR, f));
}
writeFileSync(
  resolve(INSTALL_DIR, 'identity.json'),
  JSON.stringify(identity, null, 2) + '\n'
);
console.log('installed wrapper to:', INSTALL_DIR);

let settings;
try {
  settings = JSON.parse(readFileSync(SETTINGS_PATH, 'utf-8'));
} catch (e) {
  console.error('ERROR: failed to parse settings.json:', e.message);
  process.exit(1);
}

const newCommand = `node ${resolve(INSTALL_DIR, 'statusline.mjs')}`;
const prev = settings.statusLine?.command || null;
if (prev && prev !== newCommand) {
  const bak = SETTINGS_PATH + `.bak.${Date.now()}`;
  try {
    renameSync(SETTINGS_PATH, bak);
    writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2) + '\n');
    console.log('backed up old settings.json to', basename(bak));
  } catch (e) {
    console.error('WARN: could not back up settings.json:', e.message);
  }
}

settings.statusLine = { type: 'command', command: newCommand };
try {
  writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2) + '\n');
  console.log('updated statusLine in', SETTINGS_PATH);
} catch (e) {
  console.error('ERROR: failed to write settings.json:', e.message);
  process.exit(1);
}

console.log('\nDone. Restart Claude Code to see the statusline.\n');
console.log(
  'Note: project can be renamed/moved freely. The wrapper detects it from $cwd.\n'
);
