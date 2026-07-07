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

The script auto-writes this into your `~/.claude/settings.json`:

```json
{
  "statusLine": {
    "type": "command",
    "command": "node /path/to/statusline.js"
  }
}
```

Restart Claude Code or open a new terminal. Done.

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

脚本会自动把配置写入 `~/.claude/settings.json`：

```json
{
  "statusLine": {
    "type": "command",
    "command": "node /path/to/statusline.js"
  }
}
```

重启 Claude Code 或开个新终端，完成。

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
