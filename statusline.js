#!/usr/bin/env node
import { execSync } from 'child_process';
import { basename } from 'path';
import process from 'process';

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    const parts = [];

    const dir = data.workspace?.current_dir || data.cwd || '';
    if (dir) parts.push(formatSegment(basename(dir), 36, 1));
    parts.push(' ' + dim('│') + ' ');

    const modelId = data.model?.id || '';
    const actualModel = resolveActualModel(modelId) || data.model?.display_name || '--';
    parts.push(formatSegment(actualModel, 35, 1));
    parts.push(' ' + dim('│') + ' ');

    const pct = data.context_window?.used_percentage;
    if (pct != null) {
      const bars = renderBar(pct, 10);
      const color = pct > 85 ? 31 : pct > 60 ? 33 : 32;
      parts.push(formatSegment(`${bars} ${Math.round(pct)}%`, color, 1));
    } else {
      parts.push(dim('--%'));
    }
    parts.push(' ' + dim('│') + ' ');

    const branch = getBranch(dir);
    parts.push(formatSegment(branch || '--', 33, 1));

    console.log(parts.join(''));
  } catch {
    // silent fail
  }
});

function formatSegment(text, color, bold) {
  const codes = [];
  if (bold) codes.push('1');
  codes.push(String(color));
  return `\x1b[${codes.join(';')}m${text}\x1b[0m`;
}

function resolveActualModel(modelId) {
  const env = process.env;
  const mapping = {};
  for (const slot of ['HAIKU', 'SONNET', 'OPUS', 'FABLE']) {
    const model = env[`ANTHROPIC_DEFAULT_${slot}_MODEL`];
    const name = env[`ANTHROPIC_DEFAULT_${slot}_MODEL_NAME`];
    if (model && name) mapping[model] = name;
  }
  return mapping[modelId] || null;
}

function dim(text) {
  return `\x1b[2m${text}\x1b[0m`;
}

function renderBar(pct, segments) {
  const filled = Math.round((pct / 100) * segments);
  return '█'.repeat(filled) + '░'.repeat(segments - filled);
}

function getBranch(cwd) {
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', {
      cwd, encoding: 'utf-8', timeout: 2000,
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}
