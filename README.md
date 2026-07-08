# 🎯 CC Statusline

> A beautiful, cross-platform Claude Code statusline that **reveals your real model name**.

[English](#english) | [中文](#中文)

---

## English

### ✨ What is this?

Tired of seeing "claude-haiku-4-5" in your statusline when you're actually running DeepSeek or Kimi behind a proxy?

**CC Statusline** reads your proxy environment variables and displays the **actual backend model name** — so you always know which AI is really thinking.

### 🚀 Features

- **🔍 Real model resolution** — Maps Claude slots to DeepSeek / Kimu / LongCat / Zhipu / Kimi-k2 / whatever you proxy
- **📊 Live context bar** — Color-coded usage (green → yellow → red) with percentage
- **🌿 Git branch** — Auto-detects current branch
- **📁 Project name** — Shows current directory
- **🖥️ Cross-platform** — macOS, Linux, Windows
- **⚡ Zero dependencies** — Pure Node.js, no npm packages required at runtime
- **🎨 ANSI colored** — Works in any modern terminal

### 📦 Install

#### Option 1: Global install (recommended)

```bash
npm install -g github:AlexZENGQ/fine_cc_statusline
node ~/.claude/cc-statusline/install.js
```

#### Option 2: One-liner

```bash
npx github:AlexZENGQ/fine_cc_statusline
```

#### Option 3: Manual clone

```bash
git clone https://github.com/AlexZENGQ/fine_cc_statusline.git
cd fine_cc_statusline
node install.js
```

### ⚙️ How it works

Running `install.js` does two things:

1. **Copies a small runtime wrapper** into `~/.claude/scripts/cc-statusline/` (a single stable location). Your actual project folder is never referenced again.
2. **Writes `~/.claude/settings.json`** with:

```json
{
  "statusLine": {
    "type": "command",
    "command": "node /home/you/.claude/scripts/cc-statusline/statusline.mjs"
  }
}
```

On every render, the wrapper receives `cwd` from Claude Code's stdin JSON, then **auto-discovers this project** (by matching `package.json` name + git `repository.url`) and runs `statusline.js` from wherever the project currently lives.

**Consequences:**

- ✅ **Cross-user / cross-path out of the box.** Anyone who clones this project into any directory and runs `node install.js` gets a working statusline.
- ✅ **Rename or move the project freely.** If you rename a directory or move the repo, the next Claude Code session finds the new location automatically — no reinstall needed.
- ⚠ **Changing `package.json#name` or `#repository` "rebrands" it.** The wrapper uses those fields as a fingerprint. Change them and it will treat the fork as a different project; rerun `install.js` in it to register a new wrapper.
- ⚠ **Deleting the project** obviously ends auto-start, as expected.

Restart Claude Code or open a new terminal after install.

### 🔧 Model name resolution

Add these env vars in your `~/.claude/settings.json`:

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

Now your statusline shows **deepseek-v4-pro** instead of **claude-haiku-4-5**.

### 📋 Statusline format

```
my-project │ deepseek-v4-pro │ ██████░░░░ 62% │ main
   ↑              ↑                  ↑             ↑
 Project      Real model        Context bar    Git branch
```

### 📝 License

MIT

---

## 中文

### ✨ 这是什么？

状态栏里显示的是 `claude-haiku-4-5`，但你实际跑的却是 DeepSeek 或 Kimi？

**CC Statusline** 读取你的代理环境变量，**显示真实模型名** — 让你永远知道现在到底是哪个 AI 在思考。

### 🚀 特性

- **🔍 真实模型解析** — 把 Claude 槽位映射到 DeepSeek / Kimi / LongCat / Zhipu / 任何代理模型
- **📊 实时上下文条** — 颜色编码（绿 → 黄 → 红）+ 百分比
- **🌿 Git 分支** — 自动检测当前分支
- **📁 项目名** — 显示当前目录
- **🖥️ 跨平台** — macOS、Linux、Windows 全支持
- **⚡ 零依赖** — 纯 Node.js，运行时无需任何 npm 包
- **🎨 ANSI 彩色** — 任何现代终端都能用

### 📦 安装

#### 方式一：全局安装（推荐）

```bash
npm install -g github:AlexZENGQ/fine_cc_statusline
node ~/.claude/cc-statusline/install.js
```

#### 方式二：一行搞定

```bash
npx github:AlexZENGQ/fine_cc_statusline
```

#### 方式三：手动克隆

```bash
git clone https://github.com/AlexZENGQ/fine_cc_statusline.git
cd fine_cc_statusline
node install.js
```

### ⚙️ 工作方式

运行 `install.js` 会做两件事：

1. **把一个小运行时 wrapper 拷贝到 `~/.claude/scripts/cc-statusline/`**（一个稳定的固定路径）。此后你的项目文件夹本身不再被引用。
2. **写入 `~/.claude/settings.json`**：

```json
{
  "statusLine": {
    "type": "command",
    "command": "node /home/you/.claude/scripts/cc-statusline/statusline.mjs"
  }
}
```

每次状态栏渲染时，wrapper 从 Claude Code 的 stdin JSON 里拿到 `cwd`，然后**自动发现本项目**（通过匹配 `package.json` 的 `name` + git `repository.url`），再从项目当前实际位置运行 `statusline.js`。

**这意味着：**

- ✅ **跨人、跨路径开箱即用。** 无论谁把项目 clone 到哪个目录，都只需 `node install.js`。
- ✅ **项目改名、搬家无需重装。** 下次 Claude Code 会话就能自动发现新位置。
- ⚠ **改动 `package.json#name` 或 `#repository` 等于"换指纹"。** 改动后被 wrapper 视为不同项目；在新 fork 里再跑一次 `install.js` 即可注册新的 wrapper。
- ⚠ **删除项目** 当然就停了，符合预期。

安装后重启 Claude Code 或打开新终端即可。

### 🔧 模型名解析

在 `~/.claude/settings.json` 里添加以下环境变量：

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

现在状态栏就会显示 **deepseek-v4-pro** 而不是 **claude-haiku-4-5**。

### 📋 状态栏格式

```
my-project │ deepseek-v4-pro │ ██████░░░░ 62% │ main
   ↑              ↑                  ↑             ↑
 项目名称      真实模型名         上下文进度条    Git 分支
```

### 📝 许可证

MIT
