# 后端API文档

## 概述

NoteMind后端API服务基于Express + TypeScript，提供RESTful API和WebSocket实时同步功能。

## 启动服务

```bash
# 进入sync-server目录
cd packages/sync-server

# 安装依赖
pnpm install
# 或
npm install

# 启动开发服务器
pnpm dev
# 或
npm run dev
```

服务默认运行在 `http://localhost:3001`

## API端点

### Library API (`/api/library`)

#### GET `/api/library/content`
获取内容列表

**查询参数:**
- `status` (可选): `inbox` | `later` | `archive`，默认 `inbox`
- `limit` (可选): 每页数量，默认 50
- `offset` (可选): 偏移量，默认 0

**响应:**
```json
{
  "success": true,
  "data": [
    {
      "id": "content-1",
      "sourceId": "source-1",
      "title": "文章标题",
      "excerpt": "摘要...",
      "imageUrl": "图片URL",
      "sourceType": "medium",
      "readTime": 8,
      "status": "inbox",
      "createdAt": 1234567890,
      "updatedAt": 1234567890
    }
  ],
  "pagination": {
    "total": 100,
    "limit": 50,
    "offset": 0
  }
}
```

#### GET `/api/library/rss-feeds`
获取RSS订阅列表

#### POST `/api/library/rss-feeds`
添加RSS订阅

**请求体:**
```json
{
  "name": "The Verge",
  "url": "https://www.theverge.com/rss/index.xml",
  "iconColor": "orange"
}
```

#### PUT `/api/library/content/:id/status`
更新内容状态

**请求体:**
```json
{
  "status": "later" // inbox | later | archive
}
```

### Reader API (`/api/reader`)

#### GET `/api/reader/article/:id`
获取文章详情

**响应:**
```json
{
  "success": true,
  "data": {
    "id": "article-1",
    "sourceId": "source-1",
    "title": "文章标题",
    "author": "作者名",
    "date": "May 12, 2024",
    "content": "文章内容...",
    "highlights": [
      {
        "id": "h1",
        "text": "高亮文本",
        "position": 100
      }
    ],
    "url": "https://example.com/article",
    "readTime": 8,
    "sourceType": "medium"
  }
}
```

#### GET `/api/reader/article/:id/summary`
获取AI摘要

#### POST `/api/reader/article/:id/highlight`
创建高亮

**请求体:**
```json
{
  "text": "高亮文本",
  "position": 100,
  "note": "可选备注"
}
```

#### POST `/api/reader/article/:id/export`
导出到Journal

**请求体:**
```json
{
  "pageId": "page-1", // 可选
  "includeHighlights": true,
  "includeSummary": true
}
```

### Daily Review API (`/api/daily-review`)

#### GET `/api/daily-review/today`
获取今日回顾

**响应:**
```json
{
  "success": true,
  "data": {
    "reviews": [
      {
        "id": "review-1",
        "highlightId": "highlight-1",
        "highlight": {
          "id": "highlight-1",
          "text": "高亮文本",
          "source": {
            "id": "source-1",
            "title": "书籍标题",
            "author": "作者",
            "chapter": "章节",
            "coverImage": "封面URL"
          }
        },
        "reviewDate": "2024-01-18",
        "status": "pending",
        "repetitionCount": 0,
        "intervalDays": 1
      }
    ],
    "progress": {
      "current": 3,
      "total": 5,
      "percentage": 60
    }
  }
}
```

#### GET `/api/daily-review/stats`
获取用户统计

**响应:**
```json
{
  "success": true,
  "data": {
    "totalHighlights": 1248,
    "totalHighlightsChange": 12,
    "currentStreak": 15,
    "lastReviewDate": "2024-01-18"
  }
}
```

#### POST `/api/daily-review/:id/action`
执行回顾操作

**请求体:**
```json
{
  "action": "keep_in_rotation" // discard | add_to_journal | keep_in_rotation
}
```

## WebSocket API

WebSocket服务器运行在 `ws://localhost:3001`

### 消息类型

#### `register`
客户端注册

```json
{
  "type": "register",
  "deviceId": "device-123",
  "lastSyncTime": 1234567890
}
```

#### `sync`
同步操作

```json
{
  "type": "sync",
  "operations": [
    {
      "id": "op-1",
      "type": "insert",
      "table": "blocks",
      "rowId": "block-1",
      "timestamp": 1234567890,
      "deviceId": "device-123",
      "data": {}
    }
  ]
}
```

#### `ping`
心跳检测

```json
{
  "type": "ping"
}
```

## 数据库Schema扩展

新增表：

- `rss_feeds`: RSS订阅源
- `content_cards`: 内容卡片（Library视图）
- `daily_reviews`: 每日回顾（间隔重复）
- `user_stats`: 用户统计
- `ai_summaries`: AI生成的摘要

详见 `packages/database/src/schema.sql`

## 环境变量

创建 `packages/sync-server/.env`:

```env
PORT=3001
NODE_ENV=development
```

## 开发说明

- 使用 `tsx` 进行开发，支持热重载
- API路由位于 `src/routes/` 目录
- 当前使用模拟数据，后续需要连接真实数据库
