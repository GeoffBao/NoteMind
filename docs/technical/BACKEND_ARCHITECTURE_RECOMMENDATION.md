# 后端API架构建议

## 📊 当前架构分析

### 现有技术栈
- **本地数据库**: SQLite (better-sqlite3)
- **同步机制**: CRDT (cr-sqlite) + WebSocket
- **架构理念**: 本地优先 (Local-First)
- **后端服务**: Express + TypeScript

### 核心需求
1. **本地优先**: 数据主要存储在本地，离线可用
2. **实时同步**: 多设备实时同步
3. **CRDT支持**: 冲突自动解决
4. **可选云端备份**: 数据安全备份

---

## 🎯 方案对比

### 方案1: Supabase（推荐用于快速开发）

#### ✅ 优势
- **PostgreSQL**: 强大的关系型数据库，支持JSONB
- **Realtime订阅**: 内置实时数据同步（基于PostgreSQL变更）
- **REST API**: 自动生成，无需手写
- **认证系统**: 内置用户认证和权限管理
- **存储服务**: 支持文件上传（图片、PDF等）
- **Edge Functions**: 可运行服务器端逻辑
- **免费额度**: 500MB数据库，2GB带宽/月

#### ⚠️ 劣势
- **不符合本地优先**: 数据在云端，需要网络
- **CRDT支持**: 需要自己实现，Supabase不原生支持
- **成本**: 超出免费额度后需要付费
- **锁定风险**: 依赖Supabase服务

#### 💡 适用场景
- 快速MVP开发
- 需要用户认证和多租户
- 需要文件存储
- 团队协作功能

---

### 方案2: 自建Node.js + PostgreSQL（推荐用于生产）

#### ✅ 优势
- **完全控制**: 数据、代码、部署完全自主
- **本地优先**: 可以设计为本地SQLite + 云端PostgreSQL同步
- **CRDT支持**: 可以集成cr-sqlite或自定义实现
- **灵活性**: 可以按需扩展功能
- **成本可控**: 自建服务器成本可控

#### ⚠️ 劣势
- **开发成本**: 需要自己实现认证、权限、API
- **运维成本**: 需要维护服务器、数据库、备份
- **开发周期**: 比使用Supabase慢

#### 💡 适用场景
- 生产环境
- 需要完全控制数据
- 有运维能力
- 长期维护

---

### 方案3: 混合方案（推荐用于当前阶段）

#### 架构设计
```
┌─────────────────┐
│   Web App       │
│  (React)        │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐  ┌─▼──────┐
│SQLite │  │Express │
│本地   │  │API服务 │
└───┬───┘  └─┬──────┘
    │        │
    │    ┌───▼────────┐
    │    │PostgreSQL  │
    │    │(Supabase)  │
    │    │或自建      │
    └────┴────────────┘
```

#### ✅ 优势
- **本地优先**: 主要数据在本地SQLite
- **云端备份**: PostgreSQL作为同步层和备份
- **实时同步**: WebSocket + PostgreSQL变更通知
- **灵活性**: 可以切换不同的云端方案

#### 实现方式
1. **本地**: SQLite存储，CRDT处理冲突
2. **同步**: 定期/实时同步到PostgreSQL
3. **云端**: Supabase或自建PostgreSQL作为同步中心

---

## 🏆 推荐方案

### 阶段1: MVP阶段（当前）

**使用**: **Express + SQLite + WebSocket（当前方案）**

**理由**:
- ✅ 已实现基础架构
- ✅ 本地优先，离线可用
- ✅ 开发速度快
- ✅ 无需外部依赖

**下一步**:
- 完善CRDT实现（使用cr-sqlite）
- 实现真实的数据库操作（替换模拟数据）
- 优化WebSocket同步逻辑

---

### 阶段2: 添加云端同步（3-6个月后）

**使用**: **混合方案 - SQLite + Supabase**

**架构**:
```
本地SQLite (主存储)
    ↓ 同步
Supabase PostgreSQL (备份+多设备同步)
    ↓ 实时订阅
其他设备
```

**实现步骤**:
1. 在Supabase创建PostgreSQL数据库
2. 实现SQLite → PostgreSQL同步服务
3. 使用Supabase Realtime订阅变更
4. 实现双向同步（本地 ↔ 云端）

**优势**:
- 保持本地优先
- 获得云端备份和多设备同步
- 利用Supabase的Realtime功能
- 可以逐步迁移，不影响现有功能

---

### 阶段3: 生产环境（长期）

**选择1**: 继续使用Supabase（如果满意）
- 适合：个人使用或小团队
- 成本：免费额度 + 按需付费

**选择2**: 自建PostgreSQL服务器
- 适合：需要完全控制、大团队
- 成本：服务器成本（$5-50/月）

---

## 📋 具体实施建议

### 如果选择Supabase

#### 1. 数据库设计
```sql
-- 在Supabase中创建表（与SQLite schema对应）
CREATE TABLE blocks (
  id TEXT PRIMARY KEY,
  content TEXT NOT NULL,
  type TEXT NOT NULL,
  parent_id TEXT,
  page_id TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL,
  device_id TEXT, -- 用于CRDT
  vector_id TEXT -- 用于冲突解决
);

-- 启用Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE blocks;
ALTER PUBLICATION supabase_realtime ADD TABLE pages;
-- ... 其他表
```

#### 2. 同步服务实现
```typescript
// packages/sync-server/src/sync/supabase-sync.ts
import { createClient } from '@supabase/supabase-js';

export class SupabaseSync {
  private supabase;
  private localDb: NoteMindDatabase;

  constructor(supabaseUrl: string, supabaseKey: string) {
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  // 本地 → 云端同步
  async syncToCloud() {
    const pendingOps = this.localDb.getPendingOperations();
    for (const op of pendingOps) {
      await this.supabase.from(op.table).upsert({
        id: op.rowId,
        ...op.data,
        updated_at: new Date().toISOString(),
      });
    }
  }

  // 云端 → 本地同步
  async syncFromCloud() {
    const { data } = await this.supabase
      .from('blocks')
      .select('*')
      .order('updated_at', { ascending: false })
      .limit(100);

    for (const row of data) {
      this.localDb.applyRemoteChange(row);
    }
  }

  // 实时订阅
  subscribeToChanges() {
    this.supabase
      .channel('db-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'blocks' },
        (payload) => {
          this.handleRemoteChange(payload);
        }
      )
      .subscribe();
  }
}
```

#### 3. 环境变量
```env
# Supabase配置
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-key # 仅服务端使用
```

---

### 如果选择自建PostgreSQL

#### 1. 技术栈
- **数据库**: PostgreSQL 14+
- **ORM**: Prisma 或 Drizzle ORM
- **迁移工具**: Prisma Migrate
- **连接池**: pgBouncer

#### 2. 项目结构
```
packages/
├── sync-server/
│   ├── src/
│   │   ├── db/
│   │   │   ├── prisma/
│   │   │   │   └── schema.prisma
│   │   │   └── client.ts
│   │   ├── sync/
│   │   │   └── sync-service.ts
│   │   └── routes/
└── database/  # 本地SQLite
```

#### 3. Prisma Schema示例
```prisma
// schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Block {
  id          String   @id
  content     String
  type        String
  parentId    String?  @map("parent_id")
  pageId      String   @map("page_id")
  orderIndex  Int      @map("order_index")
  metadata    Json?
  createdAt   DateTime @map("created_at") @default(now())
  updatedAt   DateTime @map("updated_at") @updatedAt
  deviceId    String?  @map("device_id")
  
  @@map("blocks")
  @@index([pageId])
  @@index([parentId])
}
```

---

## 💰 成本对比

### Supabase
- **免费**: 500MB数据库，2GB带宽/月
- **Pro ($25/月)**: 8GB数据库，50GB带宽/月
- **Team ($599/月)**: 无限数据库，无限带宽

### 自建PostgreSQL
- **VPS (DigitalOcean)**: $6-12/月（基础配置）
- **Managed DB (AWS RDS)**: $15-50/月
- **完全控制**: 无额外限制

---

## 🎯 最终建议

### 当前阶段（MVP）
✅ **继续使用当前方案**（Express + SQLite + WebSocket）
- 快速迭代
- 无需外部依赖
- 本地优先已实现

### 下一步（添加云端同步）
✅ **推荐Supabase**
- 快速集成（1-2周）
- 免费额度足够个人使用
- Realtime功能强大
- 可以保持本地优先架构

### 实施步骤

1. **完善本地SQLite功能**（当前）
   - 实现真实数据库操作
   - 完善CRDT逻辑

2. **添加Supabase作为同步层**（1-2周后）
   - 创建Supabase项目
   - 实现双向同步服务
   - 测试多设备同步

3. **优化和监控**（持续）
   - 监控同步性能
   - 优化冲突解决
   - 添加错误处理

---

## 📚 参考资源

- [Supabase文档](https://supabase.com/docs)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)
- [cr-sqlite文档](https://github.com/vlcn-io/cr-sqlite)
- [Local-First架构](https://www.inkandswitch.com/local-first/)

---

## 🔧 快速开始Supabase

### 1. 创建Supabase项目
```bash
# 访问 https://supabase.com
# 创建新项目
# 获取 URL 和 API Key
```

### 2. 安装依赖
```bash
cd packages/sync-server
pnpm add @supabase/supabase-js
```

### 3. 配置环境变量
```env
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=xxx
```

### 4. 实现同步服务
（参考上面的代码示例）

---

**总结**: 对于当前阶段，建议继续使用SQLite + WebSocket。当需要多设备同步时，添加Supabase作为同步层，保持本地优先架构。
