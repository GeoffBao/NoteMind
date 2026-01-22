# NoteMind 安装指南

## ⚠️ 重要提示

由于项目使用 monorepo 结构，**强烈推荐使用 pnpm**。如果无法安装 pnpm，可以按照下面的 npm 方式安装。

## 安装 pnpm（推荐）

### macOS/Linux
```bash
# 使用 Homebrew（最简单）
brew install pnpm

# 或使用 npm
npm install -g pnpm

# 或使用 Corepack (Node.js 16.13+)
corepack enable
corepack prepare pnpm@latest --activate
```

### Windows
```bash
# 使用 npm
npm install -g pnpm

# 或使用 PowerShell
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

## 安装项目依赖

### ✅ 方式 1: 使用 pnpm（推荐）

```bash
# 在项目根目录
pnpm install

# 启动开发服务器
pnpm dev
```

### ⚠️ 方式 2: 使用 npm（需要手动安装）

由于 npm 对 monorepo 的支持有限，需要分别安装各个包：

```bash
# 1. 安装 shared 包（基础包，无依赖）
cd packages/shared
npm install
cd ../..

# 2. 安装 web 包（依赖 shared）
cd packages/web
npm install
cd ../..

# 3. 安装 database 包（依赖 shared）
cd packages/database
npm install
cd ../..

# 4. 安装 sync-server 包
cd packages/sync-server
npm install
cd ../..
```

**注意**: 不要直接在根目录运行 `npm install`，这会导致 workspace 解析错误。

## 启动项目

### 使用 pnpm
```bash
# 在项目根目录
pnpm dev

# 或进入 web 包
cd packages/web
pnpm dev
```

### 使用 npm
```bash
# 进入 web 包
cd packages/web
npm run dev
```

开发服务器将在 http://localhost:3000 启动

## 环境变量配置

1. 创建环境变量文件：
```bash
cd packages/web
touch .env.local
```

2. 编辑 `.env.local`，填入你的 API 密钥：
```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_CLAUDE_API_KEY=your_claude_api_key_here
```

## 启动同步服务（可选）

```bash
cd packages/sync-server
pnpm dev
# 或
npm run dev
```

## 常见问题

### ❌ pnpm 命令未找到

**解决方案 1**: 安装 pnpm
```bash
brew install pnpm  # macOS
# 或
npm install -g pnpm
```

**解决方案 2**: 使用 npm（按上述步骤手动安装各包）

### ❌ npm install 报错 "workspace:*"

这是因为根目录有 workspaces 配置。**不要**在根目录运行 `npm install`，而是：
1. 进入 `packages/shared` 目录运行 `npm install`
2. 然后进入其他包目录分别安装

### ❌ 权限错误

- macOS: 使用 Homebrew 安装 pnpm（推荐）
- 或使用 npm，不需要全局安装

### ❌ 网络问题

使用国内镜像：
```bash
npm config set registry https://registry.npmmirror.com
pnpm config set registry https://registry.npmmirror.com
```

## 验证安装

安装完成后，运行：

```bash
cd packages/web
npm run dev
# 或
pnpm dev
```

如果看到：
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
```

说明安装成功！🎉
