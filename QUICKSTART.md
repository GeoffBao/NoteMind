# NoteMind 快速开始指南

## 已完成功能

### ✅ 核心功能

1. **项目初始化**
   - Monorepo结构（pnpm workspaces）
   - React 18 + TypeScript + Tailwind CSS + Vite
   - 共享类型定义包

2. **编辑器系统**
   - TipTap块编辑器（ProseMirror）
   - CodeMirror 6 Markdown编辑器
   - 双模式切换（块编辑/Markdown）

3. **块系统**
   - 嵌套块支持
   - 拖拽排序
   - 块引用功能
   - 统一数据模型

4. **数据库设计**
   - SQLite schema完整设计
   - Block、Page、Link、Tag等核心表
   - 索引优化

5. **同步机制**
   - CRDT框架（cr-sqlite接口）
   - WebSocket实时同步服务
   - 多设备支持架构

6. **Logseq功能**
   - 页面系统
   - 双向链接 `[[]]`
   - 块引用 `(())`
   - 维基风格UI

7. **知识图谱**
   - 基于双向链接自动生成
   - react-force-graph可视化
   - 节点交互和搜索

8. **内容采集**
   - 浏览器插件框架
   - RSS订阅管理
   - 稍后读功能

9. **AI集成**
   - 多模型支持（OpenAI/Claude/Ollama）
   - 对话问答
   - 内容总结
   - 标签生成

## 安装和运行

### 前置要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
# 启动Web App
pnpm dev

# 或直接进入web包
cd packages/web
pnpm dev
```

### 启动同步服务（可选）

```bash
cd packages/sync-server
pnpm dev
```

## 环境变量配置

创建 `packages/web/.env.local`:

```env
VITE_OPENAI_API_KEY=your_openai_api_key
VITE_CLAUDE_API_KEY=your_claude_api_key
```

## 项目结构

```
notemind/
├── packages/
│   ├── web/              # Web App (React + Vite)
│   ├── shared/           # 共享类型定义
│   ├── database/         # SQLite数据库层
│   └── sync-server/      # WebSocket同步服务
├── extensions/
│   └── browser/          # 浏览器插件
└── docs/                 # 文档
```

## 功能页面

- `/` - 首页
- `/editor` - 双模式编辑器
- `/blocks` - 块系统演示
- `/logseq` - Logseq风格编辑器
- `/graph` - 知识图谱
- `/readwise` - 阅读管理
- `/ai` - AI增强功能

## 下一步开发

1. **完善数据库集成**
   - 连接SQLite到前端
   - 实现CRUD操作

2. **完善同步功能**
   - 集成cr-sqlite
   - 实现WebSocket客户端

3. **白板功能**
   - Canvas白板编辑器
   - 块引用到白板

4. **移动端**
   - iOS Share Extension
   - 语音转文字

5. **Mac App**
   - Electron/Tauri封装
   - 系统集成

## 技术栈

- **前端**: React 18, TypeScript, Tailwind CSS, Vite
- **编辑器**: TipTap, CodeMirror 6
- **数据**: SQLite, CRDT
- **同步**: WebSocket
- **可视化**: react-force-graph, D3.js
- **AI**: OpenAI API, Claude API, Ollama

## 注意事项

- AI功能需要配置API密钥
- 数据库功能需要进一步集成到前端
- 浏览器插件需要手动加载到Chrome/Edge
- 同步服务需要单独启动
