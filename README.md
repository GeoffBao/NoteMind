# NoteMind - 五合一知识管理平台

整合 Heptabase、Tana、YouMind、Logseq、Readwise 五大工具核心功能的一体化知识管理平台。

## 🚀 快速开始

### 前置要求

- Node.js >= 18.0.0
- **推荐**: pnpm >= 8.0.0
- **备选**: npm

### 安装

#### ✅ 方式 1: 使用 pnpm（强烈推荐）

```bash
# 1. 安装 pnpm
brew install pnpm  # macOS
# 或
npm install -g pnpm

# 2. 安装依赖
pnpm install

# 3. 启动开发服务器
pnpm dev
```

#### ⚠️ 方式 2: 使用 npm

由于项目使用 monorepo，npm 需要分别安装各包：

```bash
# 1. 安装 shared 包
cd packages/shared && npm install && cd ../..

# 2. 安装 web 包
cd packages/web && npm install && cd ../..

# 3. 安装 database 包
cd packages/database && npm install && cd ../..

# 4. 安装 sync-server 包
cd packages/sync-server && npm install && cd ../..

# 5. 启动开发服务器
cd packages/web && npm run dev
```

**注意**: 不要直接在根目录运行 `npm install`

详细安装说明请查看 [docs/user/INSTALL.md](./docs/user/INSTALL.md)

## 技术栈

- **前端**: React 18 + TypeScript + Tailwind CSS + Vite
- **编辑器**: TipTap (ProseMirror) + CodeMirror 6
- **数据层**: SQLite + cr-sqlite (CRDT) + WebSocket
- **状态管理**: Zustand + React Query
- **UI组件**: shadcn/ui

## 项目结构

```
notemind/
├── packages/
│   ├── web/           # Web App
│   ├── shared/        # 共享类型和工具
│   ├── database/      # SQLite + CRDT逻辑
│   └── sync-server/   # WebSocket同步服务
├── extensions/        # 浏览器插件等
└── docs/             # 文档（已分类整理）
```

## 功能模块

- **Heptabase**: 白板可视化、知识图谱
- **Tana**: 快速捕获、AI自动分类
- **YouMind**: AI分析、内容采集、创作
- **Logseq**: Markdown编辑、双向链接、查询
- **Readwise**: 阅读管理、高亮、RSS

## 开发

```bash
# 启动开发服务器（pnpm）
pnpm dev

# 启动开发服务器（npm）
cd packages/web && npm run dev

# 构建
pnpm build
```

## 环境变量

在 `packages/web/.env.local` 中配置：

```env
VITE_OPENAI_API_KEY=your_key
VITE_CLAUDE_API_KEY=your_key
```

## 功能页面

- `/` - 首页
- `/editor` - 双模式编辑器
- `/blocks` - 块系统演示
- `/logseq` - Logseq风格编辑器
- `/graph` - 知识图谱
- `/readwise` - 阅读管理
- `/ai` - AI增强功能

## 📚 文档

所有文档已按类型分类整理，请查看 [docs/README.md](./docs/README.md) 了解文档结构。

### 快速链接

- [用户文档](./docs/user/) - 安装、使用指南
- [技术文档](./docs/technical/) - 开发、测试文档
- [设计文档](./docs/design/) - UI/UX设计
- [安全文档](./docs/security/) - 安全相关
- [产品文档](./docs/product/) - 产品需求

### ⚠️ 研发任务

需要研发团队处理的文档已单独列出，请查看 [docs/DEVELOPMENT_TASKS.md](./docs/DEVELOPMENT_TASKS.md)
