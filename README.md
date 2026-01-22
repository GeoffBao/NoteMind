# NoteMind - 五合一知识管理平台

整合 Heptabase、Tana、YouMind、Logseq、Readwise 五大工具核心功能的一体化知识管理平台。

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
└── extensions/        # 浏览器插件等
```

## 开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建
pnpm build
```

## 功能模块

- **Heptabase**: 白板可视化、知识图谱
- **Tana**: 快速捕获、AI自动分类
- **YouMind**: AI分析、内容采集、创作
- **Logseq**: Markdown编辑、双向链接、查询
- **Readwise**: 阅读管理、高亮、RSS
