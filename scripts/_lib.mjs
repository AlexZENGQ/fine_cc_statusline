import { writeFileSync, renameSync, mkdirSync, readFileSync } from 'fs';
import { tmpdir } from 'os';
import { join, dirname } from 'path';
import { createHash } from 'crypto';

export function atomicWriteJSON(path, payload) {
  const dir = dirname(path);
  mkdirSync(dir, { recursive: true });
  const tmp = join(
    tmpdir(),
    `cc-sl-${createHash('sha1').update(path).digest('hex').slice(0, 12)}.json`
  );
  writeFileSync(tmp, JSON.stringify(payload, null, 2) + '\n');
  renameSync(tmp, path);
}

export function readJSONSafe(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf-8'));
  } catch {
    return null;
  }
}

export function urlRepositoryIdentity(pkg) {
  const raw = pkg.repository;
  const url = typeof raw === 'string' ? raw : raw?.url;
  if (!url) return null;
  return url
    .replace(/^git\+/, '')
    .replace(/\.git$/i, '')
    .replace(/^git@([^:]+):/i, 'https://$1/')
    .replace(/^https?:\/\//i, '')
    .toLowerCase();
}
