#!/usr/bin/env node
const { execSync } = require('child_process');
const path = require('path');

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    const parts = [];

    // Project name — basename of current dir
    const dir = data.workspace?.current_dir || data.cwd || '';
    if (dir) parts.push(formatSegment(path.basename(dir), 36, 1)); // cyan bold

    parts.push(' ' + dim('│') + ' ');

    // Model name — resolve actual backend model
    const modelId = data.model?.id || '';
    const actualModel = resolveActualModel(modelId) || data.model?.display_name || '--';
    parts.push(formatSegment(actualModel, 35, 1)); // magenta bold

    parts.push(' ' + dim('│') + ' ');

    // Context usage bar
    const pct = data.context_window?.used_percentage;
    if (pct != null) {
      const bars = renderBar(pct, 10);
      const color = pct > 85 ? 31 : pct > 60 ? 33 : 32; // red / yellow / green
      parts.push(formatSegment(`${bars} ${Math.round(pct)}%`, color, 1));
    } else {
      parts.push(dim('--%'));
    }

    parts.push(' ' + dim('│') + ' ');

    // Git branch
    const branch = getBranch(dir);
    parts.push(formatSegment(branch || '--', 33, 1)); // yellow bold

    console.log(parts.join(''));
  } catch {
    // Silent fail — statusline goes blank on error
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
  // Map Claude model slots to actual backend models via env vars
  const mapping = {};
  if (env.ANTHROPIC_DEFAULT_HAIKU_MODEL && env.ANTHROPIC_DEFAULT_HAIKU_MODEL_NAME) {
    mapping[env.ANTHROPIC_DEFAULT_HAIKU_MODEL] = env.ANTHROPIC_DEFAULT_HAIKU_MODEL_NAME;
  }
  if (env.ANTHROPIC_DEFAULT_SONNET_MODEL && env.ANTHROPIC_DEFAULT_SONNET_MODEL_NAME) {
    mapping[env.ANTHROPIC_DEFAULT_SONNET_MODEL] = env.ANTHROPIC_DEFAULT_SONNET_MODEL_NAME;
  }
  if (env.ANTHROPIC_DEFAULT_OPUS_MODEL && env.ANTHROPIC_DEFAULT_OPUS_MODEL_NAME) {
    mapping[env.ANTHROPIC_DEFAULT_OPUS_MODEL] = env.ANTHROPIC_DEFAULT_OPUS_MODEL_NAME;
  }
  if (env.ANTHROPIC_DEFAULT_FABLE_MODEL && env.ANTHROPIC_DEFAULT_FABLE_MODEL_NAME) {
    mapping[env.ANTHROPIC_DEFAULT_FABLE_MODEL] = env.ANTHROPIC_DEFAULT_FABLE_MODEL_NAME;
  }
  return mapping[modelId] || null;
}

function dim(text) {
  return `\x1b[2m${text}\x1b[0m`;
}

function renderBar(pct, segments) {
  const filled = Math.round((pct / 100) * segments);
  const empty = segments - filled;
  return '█'.repeat(filled) + '░'.repeat(empty);
}

function getBranch(cwd) {
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', {
      cwd,
      encoding: 'utf-8',
      timeout: 2000,
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}
