#!/usr/bin/env node
import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';
import { resolve, dirname, join } from 'path';
import { existsSync, readdirSync } from 'fs';
import { readJSONSafe, atomicWriteJSON } from './_lib.mjs';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  run(raw).catch(() => process.exit(1));
});

const sessionSeen = new Set();

async function run(rawInput) {
  let data;
  try {
    data = JSON.parse(rawInput);
  } catch {
    return;
  }

  const sessionId = data.session_id || 'default';
  const cwd =
    data.workspace?.current_dir || data.workspace_directories?.[0] || data.cwd || '';
  const id = readJSONSafe(join(__dirname, 'identity.json')) || {};
  const scriptName = id.scriptName || 'statusline.js';

  let projectRoot = readCacheProjectRoot({ scriptName });

  if (!projectRoot) {
    if (!sessionSeen.has(sessionId)) {
      sessionSeen.add(sessionId);
      projectRoot = detect({
        cwd,
        expectedName: id.name,
        expectedRepoUrl: id.repositoryUrl,
      });
      if (projectRoot) {
        atomicWriteJSON(cachePath(), { projectRoot, name: id.name || null });
      }
    }
  }

  if (!projectRoot) {
    process.exit(1);
    return;
  }

  const child = spawnSync(
    process.execPath,
    [resolve(projectRoot, scriptName)],
    { input: rawInput, encoding: 'utf-8', cwd: projectRoot }
  );
  if (child.status !== 0) {
    process.exit(child.status || 1);
    return;
  }
  process.stdout.write(child.stdout || '');
}

function cachePath() {
  return join(__dirname, '.cache.json');
}

function readCacheProjectRoot({ scriptName }) {
  const cache = readJSONSafe(cachePath());
  if (!cache?.projectRoot) return null;
  return existsSync(resolve(cache.projectRoot, scriptName))
    ? cache.projectRoot
    : null;
}

function detect({ cwd, expectedName, expectedRepoUrl }) {
  const home = process.env.HOME || process.env.USERPROFILE;
  const starts = [cwd, home].filter(Boolean);
  for (const base of starts) {
    const hit = searchUp(resolve(base), expectedName, expectedRepoUrl, 6);
    if (hit) return hit;
  }
  if (expectedName && home) {
    const hit = scanChildren(home, expectedName, expectedRepoUrl, 3);
    if (hit) return hit;
  }
  return null;
}

function searchUp(start, expectedName, expectedRepoUrl, maxDepth) {
  let dir = resolve(start);
  for (let i = 0; i <= maxDepth; i++) {
    if (isProjectRoot(dir, expectedName, expectedRepoUrl)) return dir;
    const parent = dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}

function scanChildren(root, expectedName, expectedRepoUrl, depth) {
  let level = [resolve(root)];
  for (let d = 0; d < depth; d++) {
    const next = [];
    for (const p of level) {
      let entries;
      try {
        entries = readdirSync(p, { withFileTypes: true });
      } catch {
        continue;
      }
      for (const ent of entries) {
        if (!ent.isDirectory()) continue;
        if (
          ent.name === 'node_modules' ||
          ent.name === '.git' ||
          ent.name.startsWith('.')
        )
          continue;
        const full = join(p, ent.name);
        if (isProjectRoot(full, expectedName, expectedRepoUrl)) return full;
        next.push(full);
      }
    }
    level = next;
  }
  return null;
}

function isProjectRoot(dir, expectedName, expectedRepoUrl) {
  if (!existsSync(join(dir, 'statusline.js'))) return false;
  if (!existsSync(join(dir, 'install.js'))) return false;
  if (!expectedName && !expectedRepoUrl) return dir;
  const pkg = readJSONSafe(join(dir, 'package.json'));
  if (!pkg) return false;
  if (expectedName && pkg.name && pkg.name !== expectedName) return false;
  if (expectedRepoUrl) {
    const rawRepo =
      typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url;
    if (!rawRepo) return false;
    if (normalizeRepoUrl(rawRepo) !== expectedRepoUrl) return false;
  }
  return dir;
}

function normalizeRepoUrl(url) {
  return url
    .replace(/^git\+/, '')
    .replace(/\.git$/i, '')
    .replace(/^git@([^:]+):/i, 'https://$1/')
    .replace(/^https?:\/\//i, '')
    .toLowerCase();
}
