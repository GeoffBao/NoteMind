# SQLite 数据库实现

## ✅ 已完成

### 1. 数据库连接
- ✅ 创建了 `packages/sync-server/src/db.ts` 数据库单例管理
- ✅ 数据库文件存储在 `~/.notemind/notemind.db`
- ✅ 自动创建目录结构
- ✅ 优雅关闭处理

### 2. 数据库操作方法
在 `packages/database/src/database.ts` 中添加了以下方法：

#### Content Cards (Library)
- `createContentCard()` - 创建内容卡片
- `getContentCard()` - 获取单个卡片
- `getContentCards()` - 获取卡片列表（支持status过滤、分页）
- `updateContentCardStatus()` - 更新卡片状态

#### RSS Feeds
- `createRssFeed()` - 创建RSS订阅
- `getRssFeed()` - 获取单个订阅
- `getAllRssFeeds()` - 获取所有订阅

#### Sources & Highlights
- `createSource()` - 创建内容源
- `getSource()` - 获取源
- `createHighlight()` - 创建高亮
- `getHighlightsBySource()` - 获取源的所有高亮

#### Daily Review
- `createDailyReview()` - 创建每日回顾
- `getDailyReview()` - 获取单个回顾
- `getDailyReviewsByDate()` - 获取某日的所有回顾
- `updateDailyReview()` - 更新回顾（支持SM-2算法）

#### User Stats
- `getUserStats()` - 获取用户统计
- `updateUserStats()` - 更新统计（包括连续天数）

#### AI Summary
- `createAISummary()` - 创建AI摘要
- `getAISummary()` - 获取摘要

### 3. API路由更新
所有API路由已从模拟数据切换到真实数据库：

#### `/api/library/*`
- ✅ `GET /content` - 从数据库查询内容卡片
- ✅ `GET /rss-feeds` - 从数据库查询RSS订阅
- ✅ `POST /rss-feeds` - 保存RSS订阅到数据库
- ✅ `PUT /content/:id/status` - 更新卡片状态

#### `/api/reader/*`
- ✅ `GET /article/:id` - 从数据库查询文章和高亮
- ✅ `GET /article/:id/summary` - 从数据库查询AI摘要
- ✅ `POST /article/:id/highlight` - 保存高亮到数据库
- ✅ `POST /article/:id/export` - 导出到Journal（创建Page和Blocks）

#### `/api/daily-review/*`
- ✅ `GET /today` - 从数据库查询今日回顾
- ✅ `GET /stats` - 从数据库查询用户统计
- ✅ `POST /:id/action` - 更新回顾状态，实现SM-2算法

### 4. 种子数据
- ✅ 创建了 `packages/sync-server/src/routes/seed.ts`
- ✅ 自动在开发环境初始化示例数据
- ✅ 包含：Source、ContentCard、Highlight、DailyReview、RSS Feed

## 📝 使用说明

### 启动服务

```bash
cd packages/sync-server
npm run dev
```

数据库会自动初始化，并在首次运行时填充示例数据。

### 数据库位置

默认位置：`~/.notemind/notemind.db`

可以通过环境变量自定义：
```bash
DATABASE_PATH=/path/to/custom.db npm run dev
```

### 数据持久化

所有数据现在都保存在SQLite数据库中，包括：
- 内容卡片和状态
- RSS订阅
- 文章和高亮
- 每日回顾记录
- 用户统计

## 🔄 下一步：Supabase同步（可选）

当前实现是纯本地SQLite。如果需要多设备同步，可以：

1. 安装Supabase客户端
2. 创建同步服务层
3. 实现双向同步逻辑

详见 `BACKEND_IMPLEMENTATION_PLAN.md`

## ⚠️ 注意事项

1. **数据库文件位置**：确保 `~/.notemind/` 目录有写入权限
2. **并发访问**：SQLite支持WAL模式，可以处理多个读连接
3. **数据备份**：定期备份 `~/.notemind/notemind.db` 文件
4. **迁移**：如果需要迁移数据，可以直接复制数据库文件
