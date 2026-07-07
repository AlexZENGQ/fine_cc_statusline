# cc-statusline

A beautiful, cross-platform [Claude Code](https://docs.anthropic.com/en/docs/claude-code) statusline with proxy model name resolution.

Shows: **Project** | **Model** (real backend name) | **Context bar** | **Git branch**

## Install

### Option 1: GitHub (recommended, no npm account needed)

```bash
npm install -g github:YOUR_USERNAME/cc-statusline
```

### Option 2: Clone locally

```bash
git clone https://github.com/YOUR_USERNAME/cc-statusline.git
cd cc-statusline
node install.js
```

### Option 3: One-liner

```bash
npx github:YOUR_USERNAME/cc-statusline
```

## After install

Restart Claude Code or open a new terminal. The statusline will appear at the bottom of your terminal.

## How it resolves real model names

If you use a proxy (e.g., [ccswitch](https://github.com/...) to route Claude Code to DeepSeek/Kimi/LongCat/Zhipu), the statusline reads these environment variables from your `~/.claude/settings.json`:

```json
{
  "env": {
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "claude-haiku-4-5",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL_NAME": "deepseek-v4-pro",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "claude-sonnet-4-6",
    "ANTHROPIC_DEFAULT_SONNET_MODEL_NAME": "longcat-flash",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "claude-opus-4-8",
    "ANTHROPIC_DEFAULT_OPUS_MODEL_NAME": "kimi-k2"
  }
}
```

The script maps each Claude slot to its real backend display name.

## Requirements

- [Node.js](https://nodejs.org) >= 14
- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) installed
- Git (for branch display)

## License

MIT
