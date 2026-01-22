# 后端实现计划

## 🎯 推荐方案：混合架构（本地优先 + Supabase同步层）

### 架构设计

```
┌─────────────────────────────────────┐
│         Web App (React)             │
│  - Library, Daily Review, Logseq    │
└──────────────┬──────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
┌───▼──────┐      ┌────────▼────────┐
│ SQLite   │      │  Express API    │
│ (本地)   │◄────►│  (同步服务)     │
│          │      └────────┬─────────┘
│ CRDT     │               │
│ 冲突解决 │          ┌─────▼──────┐
└──────────┘          │ Supabase   │
                      │ PostgreSQL │
                      │ Realtime   │
                      └────────────┘
                            │
                      ┌─────▼──────┐
                      │ 其他设备    │
                      │ (同步)      │
                      └────────────┘
```

## 📋 实施步骤

### Phase 1: 完善本地SQLite（当前阶段）

**目标**: 让现有功能使用真实数据库

**任务**:
1. ✅ 连接SQLite数据库到前端
2. ✅ 实现真实CRUD操作
3. ✅ 替换所有模拟数据
4. ✅ 实现基础CRDT逻辑

**时间**: 1-2周

---

### Phase 2: 添加Supabase同步层（推荐）

**目标**: 实现多设备同步和云端备份

#### 2.1 设置Supabase

```bash
# 1. 创建Supabase项目
# 访问 https://supabase.com
# 创建新项目，获取URL和API Key

# 2. 安装依赖
cd packages/sync-server
pnpm add @supabase/supabase-js
pnpm add -D @types/node
```

#### 2.2 数据库迁移

在Supabase中创建与SQLite对应的表结构：

```sql
-- 使用Supabase SQL Editor创建表
-- 参考 packages/database/src/schema.sql
-- 添加device_id和vector_id字段用于CRDT
```

#### 2.3 实现同步服务

创建 `packages/sync-server/src/sync/supabase-sync.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';
import { NoteMindDatabase } from '@notemind/database';

export class SupabaseSyncService {
  private supabase;
  private localDb: NoteMindDatabase;
  private deviceId: string;

  constructor(
    supabaseUrl: string,
    supabaseKey: string,
    localDb: NoteMindDatabase,
    deviceId: string
  ) {
    this.supabase = createClient(supabaseUrl, supabaseKey);
    this.localDb = localDb;
    this.deviceId = deviceId;
  }

  // 本地 → 云端同步
  async pushChanges() {
    const pendingOps = this.localDb.getPendingOperations();
    // 批量同步到Supabase
  }

  // 云端 → 本地同步
  async pullChanges() {
    // 从Supabase拉取变更
    // 应用CRDT合并逻辑
  }

  // 实时订阅
  subscribe() {
    // 订阅Supabase Realtime变更
  }
}
```

#### 2.4 集成到现有API

更新 `packages/sync-server/src/routes/library.ts`:

```typescript
import { NoteMindDatabase } from '@notemind/database';
import { SupabaseSyncService } from '../sync/supabase-sync';

// 初始化
const db = new NoteMindDatabase('./data/notemind.db');
const syncService = new SupabaseSyncService(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!,
  db,
  'device-1'
);

// 在API中使用真实数据库
router.get('/content', async (req, res) => {
  const cards = await db.getContentCards({ status: req.query.status });
  res.json({ success: true, data: cards });
});
```

**时间**: 2-3周

---

### Phase 3: 优化和扩展（后续）

- 实现增量同步
- 优化冲突解决
- 添加同步状态UI
- 实现选择性同步

---

## 🔄 Supabase vs 自建PostgreSQL

### 选择Supabase的理由

1. **快速开发**: 1-2周即可集成
2. **免费额度**: 个人使用足够
3. **Realtime**: 内置实时同步
4. **维护成本低**: 无需运维数据库

### 选择自建PostgreSQL的理由

1. **完全控制**: 数据、代码完全自主
2. **成本可控**: 长期使用可能更便宜
3. **无锁定**: 不依赖第三方服务
4. **定制化**: 可以深度定制

---

## 💡 我的建议

### 当前阶段：继续使用SQLite + WebSocket

**理由**:
- ✅ 已实现基础架构
- ✅ 本地优先，离线可用
- ✅ 无需外部依赖
- ✅ 开发速度快

### 下一步：添加Supabase作为同步层

**理由**:
- ✅ 快速集成（1-2周）
- ✅ 免费额度足够
- ✅ 保持本地优先架构
- ✅ 获得多设备同步能力

### 实施优先级

1. **P0**: 完善本地SQLite功能（替换模拟数据）
2. **P1**: 实现基础CRDT逻辑
3. **P2**: 添加Supabase同步层
4. **P3**: 优化同步性能和冲突解决

---

## 📝 环境变量配置

### 开发环境（仅本地）
```env
# .env.local
DATABASE_PATH=./data/notemind.db
SYNC_MODE=local
```

### 生产环境（本地 + Supabase）
```env
# .env.production
DATABASE_PATH=./data/notemind.db
SYNC_MODE=hybrid
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_KEY=xxx # 仅服务端
```

---

## 🚀 快速开始Supabase

### 1. 创建项目
访问 https://supabase.com，创建新项目

### 2. 获取凭证
- Project URL: `https://xxx.supabase.co`
- API Key (anon): 在Settings > API中获取

### 3. 创建表结构
在Supabase SQL Editor中执行：

```sql
-- 复制 packages/database/src/schema.sql
-- 添加device_id和vector_id字段
-- 启用Realtime订阅
```

### 4. 安装和配置
```bash
cd packages/sync-server
pnpm add @supabase/supabase-js

# 创建 .env
echo "SUPABASE_URL=xxx" >> .env
echo "SUPABASE_ANON_KEY=xxx" >> .env
```

### 5. 实现同步服务
（参考上面的代码示例）

---

## 📊 成本估算

### Supabase免费方案
- 数据库: 500MB（约10万条记录）
- 带宽: 2GB/月
- 存储: 1GB
- **适合**: 个人使用，MVP阶段

### Supabase Pro ($25/月)
- 数据库: 8GB
- 带宽: 50GB/月
- 存储: 100GB
- **适合**: 小团队，生产环境

### 自建PostgreSQL
- VPS: $6-12/月（DigitalOcean）
- 数据库: 无限
- 带宽: 按VPS配置
- **适合**: 需要完全控制

---

## 🎯 最终建议

**当前**: 继续使用SQLite + WebSocket，完善本地功能

**3个月后**: 添加Supabase作为同步层，实现多设备同步

**长期**: 根据使用情况决定是否迁移到自建PostgreSQL
