# 前后端一体化快速启动指南

## 概述

NoteMind现在是一个完整的前后端一体化应用：
- **前端**: React + Vite (端口 3000)
- **后端**: Express + TypeScript (端口 3001)

## 快速启动

### 1. 安装依赖

```bash
# 在项目根目录
pnpm install

# 或使用npm（需要分别安装）
cd packages/shared && npm install && cd ../..
cd packages/web && npm install && cd ../..
cd packages/sync-server && npm install && cd ../..
```

### 2. 启动后端服务

```bash
# 终端1：启动后端API服务
cd packages/sync-server
pnpm dev
# 或
npm run dev
```

后端服务将在 `http://localhost:3001` 启动

### 3. 启动前端服务

```bash
# 终端2：启动前端开发服务器
cd packages/web
pnpm dev
# 或
npm run dev
```

前端服务将在 `http://localhost:3000` 启动

### 4. 访问应用

打开浏览器访问 `http://localhost:3000`

## 功能页面

- `/` - 首页
- `/library` - Library视图（Readwise Reader风格）
- `/daily-review` - 每日回顾（间隔重复）
- `/logseq` - Logseq风格编辑器
- `/graph` - 知识图谱

## API端点

后端API运行在 `http://localhost:3001`

### Library API
- `GET /api/library/content` - 获取内容列表
- `GET /api/library/rss-feeds` - 获取RSS订阅
- `POST /api/library/rss-feeds` - 添加RSS订阅
- `PUT /api/library/content/:id/status` - 更新内容状态

### Reader API
- `GET /api/reader/article/:id` - 获取文章详情
- `GET /api/reader/article/:id/summary` - 获取AI摘要
- `POST /api/reader/article/:id/highlight` - 创建高亮
- `POST /api/reader/article/:id/export` - 导出到Journal

### Daily Review API
- `GET /api/daily-review/today` - 获取今日回顾
- `GET /api/daily-review/stats` - 获取用户统计
- `POST /api/daily-review/:id/action` - 执行回顾操作

## 环境变量

### 前端 (`packages/web/.env.local`)

```env
VITE_API_BASE_URL=http://localhost:3001
```

### 后端 (`packages/sync-server/.env`)

```env
PORT=3001
NODE_ENV=development
```

## 开发说明

### 当前状态

- ✅ 后端API服务已实现（使用模拟数据）
- ✅ 前端Library页面已实现
- ✅ 前端Daily Review页面已实现
- ✅ API客户端服务已创建
- ✅ 前后端集成完成

### 待完成

- [ ] 连接真实数据库（SQLite）
- [ ] 实现RSS订阅解析
- [ ] 实现AI摘要生成
- [ ] 实现间隔重复算法（SM-2）
- [ ] 实现高亮功能
- [ ] 实现导出到Journal功能

## 故障排查

### 后端无法启动

1. 检查端口3001是否被占用
2. 确认已安装所有依赖：`cd packages/sync-server && pnpm install`
3. 检查TypeScript编译错误：`pnpm type-check`

### 前端无法连接后端

1. 确认后端服务正在运行
2. 检查 `VITE_API_BASE_URL` 环境变量
3. 查看浏览器控制台的网络请求

### CORS错误

后端已配置CORS，允许所有来源。如果仍有问题，检查 `packages/sync-server/src/index.ts` 中的CORS配置。

## 下一步

1. 实现数据库连接（使用 `@notemind/database` 包）
2. 替换模拟数据为真实数据库查询
3. 实现RSS订阅解析和内容抓取
4. 集成AI服务（OpenAI/Claude）生成摘要
5. 实现完整的间隔重复算法
