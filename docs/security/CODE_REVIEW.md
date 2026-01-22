# NoteMind 代码审查报告

**审查日期**: 2024年
**审查范围**: 全项目代码审查
**审查重点**: 安全漏洞、架构设计、代码质量

---

## 🔴 严重安全问题（Critical）

### 1. XSS漏洞 - dangerouslySetInnerHTML

**位置**: `packages/web/src/components/blocks/BlockItem.tsx:91`

**问题**:
```tsx
<div
  className="prose prose-sm max-w-none"
  dangerouslySetInnerHTML={{ __html: block.content }}
/>
```

**风险**: 直接渲染用户输入的HTML内容，存在严重的XSS攻击风险。恶意用户可以通过注入JavaScript代码窃取数据或执行恶意操作。

**整改方案**:
```tsx
// 方案1: 使用DOMPurify进行HTML清理
import DOMPurify from 'dompurify';

<div
  className="prose prose-sm max-w-none"
  dangerouslySetInnerHTML={{ 
    __html: DOMPurify.sanitize(block.content, {
      ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'a', 'code', 'pre'],
      ALLOWED_ATTR: ['href', 'title']
    })
  }}
/>

// 方案2: 使用TipTap的JSON格式存储，避免HTML
// 推荐：将block.content改为JSON格式，使用TipTap的fromJSON渲染
```

**优先级**: P0 - 立即修复

---

### 2. API密钥暴露在前端代码

**位置**: 
- `packages/web/src/services/ai.ts`
- `packages/web/src/pages/AI.tsx`
- `packages/web/src/components/ai/AIChat.tsx`

**问题**:
```typescript
apiKey: import.meta.env.VITE_OPENAI_API_KEY
```

**风险**: 
- Vite环境变量会打包到前端代码中，任何人都可以通过浏览器开发者工具查看
- API密钥泄露会导致费用滥用和账户安全风险

**整改方案**:
```typescript
// 1. 创建后端API代理服务
// packages/sync-server/src/routes/ai.ts
app.post('/api/ai/chat', async (req, res) => {
  const { prompt, model } = req.body;
  // 在后端使用API密钥，前端只发送请求
  const apiKey = process.env.OPENAI_API_KEY; // 服务器端环境变量
  // ... 调用AI服务
});

// 2. 前端改为调用后端API
// packages/web/src/services/ai.ts
private async chatOpenAI(prompt: AIPrompt): Promise<string> {
  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, model: 'openai' })
  });
  // ...
}
```

**优先级**: P0 - 立即修复

---

### 3. WebSocket服务缺少认证和授权

**位置**: `packages/sync-server/src/index.ts`

**问题**:
- WebSocket连接无需认证，任何人都可以连接
- 没有设备ID验证机制
- 可以伪造deviceId进行数据注入
- 缺少速率限制，容易受到DoS攻击

**整改方案**:
```typescript
// 1. 添加JWT认证
import jwt from 'jsonwebtoken';

wss.on('connection', (ws: WebSocket, req) => {
  // 从查询参数或headers获取token
  const token = new URL(req.url!, 'http://localhost').searchParams.get('token');
  
  if (!token) {
    ws.close(1008, 'Unauthorized');
    return;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    // 验证通过后继续处理
  } catch (error) {
    ws.close(1008, 'Invalid token');
    return;
  }
  
  // ... 原有逻辑
});

// 2. 添加速率限制
import rateLimit from 'express-rate-limit';

const wsRateLimit = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(deviceId: string): boolean {
  const now = Date.now();
  const limit = wsRateLimit.get(deviceId);
  
  if (!limit || now > limit.resetTime) {
    wsRateLimit.set(deviceId, { count: 1, resetTime: now + 60000 });
    return true;
  }
  
  if (limit.count >= 100) { // 每分钟100条消息
    return false;
  }
  
  limit.count++;
  return true;
}
```

**优先级**: P0 - 立即修复

---

### 4. SQL注入风险（虽然使用了参数化查询，但存在动态SQL拼接）

**位置**: `packages/database/src/database.ts:96-127`

**问题**:
```typescript
this.db
  .prepare(`UPDATE blocks SET ${setClauses.join(', ')} WHERE id = ?`)
  .run(...values);
```

虽然使用了参数化查询，但动态拼接SET子句仍然存在风险。如果`updates`对象包含恶意字段名，可能导致SQL注入。

**整改方案**:
```typescript
// 使用白名单验证字段名
const ALLOWED_FIELDS = ['content', 'type', 'parent_id', 'order_index', 'metadata'];

updateBlock(id: string, updates: Partial<Block>): Block {
  const setClauses: string[] = [];
  const values: any[] = [];

  Object.entries(updates).forEach(([key, value]) => {
    // 验证字段名
    const dbField = this.mapToDbField(key);
    if (!ALLOWED_FIELDS.includes(dbField)) {
      throw new Error(`Invalid field: ${key}`);
    }
    
    setClauses.push(`${dbField} = ?`);
    values.push(value);
  });

  setClauses.push('updated_at = ?');
  values.push(Date.now());
  values.push(id);

  this.db
    .prepare(`UPDATE blocks SET ${setClauses.join(', ')} WHERE id = ?`)
    .run(...values);

  return this.getBlock(id)!;
}

private mapToDbField(key: string): string {
  const mapping: Record<string, string> = {
    content: 'content',
    type: 'type',
    parentId: 'parent_id',
    order: 'order_index',
    metadata: 'metadata'
  };
  return mapping[key] || key;
}
```

**优先级**: P1 - 高优先级

---

## 🟠 高风险问题（High）

### 5. 缺少输入验证和清理

**位置**: 多处

**问题**:
- `packages/web/src/services/ai.ts`: 用户输入直接发送到AI API，没有长度限制和内容验证
- `packages/database/src/database.ts`: 创建Block/Page时没有验证内容长度和格式
- `packages/web/src/components/ai/AIChat.tsx`: 用户输入没有验证

**整改方案**:
```typescript
// 1. 创建输入验证工具
// packages/shared/src/utils/validation.ts
export function validateBlockContent(content: string): { valid: boolean; error?: string } {
  if (!content || content.trim().length === 0) {
    return { valid: false, error: '内容不能为空' };
  }
  
  if (content.length > 100000) { // 100KB限制
    return { valid: false, error: '内容过长' };
  }
  
  // 检查是否有潜在的XSS代码
  if (/<script|javascript:|onerror=/i.test(content)) {
    return { valid: false, error: '内容包含不安全代码' };
  }
  
  return { valid: true };
}

// 2. 在数据库操作前验证
createBlock(block: Omit<Block, 'id' | 'createdAt' | 'updatedAt'> & { id: string }): Block {
  const validation = validateBlockContent(block.content);
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  // ... 原有逻辑
}

// 3. AI输入验证
async chat(prompt: AIPrompt): Promise<string> {
  if (prompt.user.length > 10000) {
    throw new Error('输入内容过长');
  }
  // ... 原有逻辑
}
```

**优先级**: P1 - 高优先级

---

### 6. WebSocket消息缺少大小限制

**位置**: `packages/sync-server/src/index.ts:22`

**问题**:
```typescript
ws.on('message', (message: string) => {
  const data = JSON.parse(message.toString());
  // ...
});
```

没有限制消息大小，恶意客户端可以发送超大消息导致内存溢出。

**整改方案**:
```typescript
const MAX_MESSAGE_SIZE = 1024 * 1024; // 1MB

ws.on('message', (message: Buffer) => {
  if (message.length > MAX_MESSAGE_SIZE) {
    ws.close(1009, 'Message too large');
    return;
  }
  
  try {
    const data = JSON.parse(message.toString());
    // ...
  } catch (error) {
    ws.close(1007, 'Invalid JSON');
    return;
  }
});
```

**优先级**: P1 - 高优先级

---

### 7. 同步服务缺少操作验证

**位置**: `packages/sync-server/src/index.ts:99-108`

**问题**:
```typescript
function validateOperation(operation: CRDTOperation): boolean {
  return (
    operation.id &&
    operation.type &&
    operation.table &&
    operation.rowId &&
    operation.timestamp &&
    operation.deviceId
  );
}
```

验证过于简单，没有检查：
- 操作类型是否合法
- 表名是否在白名单中
- 时间戳是否合理（不能是未来时间）
- 数据格式是否正确

**整改方案**:
```typescript
const ALLOWED_TABLES = ['blocks', 'pages', 'links', 'tags'];
const ALLOWED_OPERATIONS = ['insert', 'update', 'delete'];
const MAX_TIMESTAMP_DRIFT = 60000; // 允许1分钟的时间差

function validateOperation(operation: CRDTOperation): boolean {
  // 基础字段检查
  if (!operation.id || !operation.type || !operation.table || 
      !operation.rowId || !operation.timestamp || !operation.deviceId) {
    return false;
  }
  
  // 操作类型检查
  if (!ALLOWED_OPERATIONS.includes(operation.type)) {
    return false;
  }
  
  // 表名白名单检查
  if (!ALLOWED_TABLES.includes(operation.table)) {
    return false;
  }
  
  // 时间戳合理性检查
  const now = Date.now();
  if (operation.timestamp > now + MAX_TIMESTAMP_DRIFT) {
    return false; // 未来时间戳
  }
  
  if (operation.timestamp < now - 86400000 * 30) { // 30天前
    return false; // 太旧的操作
  }
  
  // ID格式检查（防止注入）
  if (!/^[a-zA-Z0-9_-]+$/.test(operation.id)) {
    return false;
  }
  
  return true;
}
```

**优先级**: P1 - 高优先级

---

## 🟡 中风险问题（Medium）

### 8. 缺少错误处理和日志记录

**位置**: 多处

**问题**:
- 错误信息直接暴露给用户（如`packages/web/src/services/ai.ts:79`）
- 没有结构化日志记录
- 生产环境错误信息过于详细

**整改方案**:
```typescript
// 1. 创建错误处理工具
// packages/shared/src/utils/errors.ts
export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500,
    public isOperational: boolean = true
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

// 2. 统一错误处理
// packages/web/src/services/ai.ts
private async chatOpenAI(prompt: AIPrompt): Promise<string> {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      // ...
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      logger.error('OpenAI API error', { 
        status: response.status, 
        error: errorData 
      });
      throw new AppError(
        'AI服务暂时不可用，请稍后重试',
        'AI_SERVICE_ERROR',
        503
      );
    }
    // ...
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }
    logger.error('Unexpected error in chatOpenAI', { error });
    throw new AppError('服务异常，请稍后重试', 'INTERNAL_ERROR', 500);
  }
}

// 3. 添加日志库（如winston或pino）
```

**优先级**: P2 - 中优先级

---

### 9. 数据库连接缺少连接池和超时设置

**位置**: `packages/database/src/database.ts`

**问题**:
- 使用better-sqlite3但没有连接池管理
- 没有查询超时设置
- 长时间运行的查询可能阻塞数据库

**整改方案**:
```typescript
export class NoteMindDatabase {
  private db: Database.Database;
  private queryTimeout: number = 5000; // 5秒超时

  constructor(dbPath: string = ':memory:') {
    this.db = new Database(dbPath, {
      timeout: 5000, // 连接超时
    });
    this.db.pragma('journal_mode = WAL');
    this.db.pragma('foreign_keys = ON');
    this.db.pragma('busy_timeout = 5000'); // 等待锁的超时时间
    this.initializeSchema();
  }

  // 添加带超时的查询包装
  private executeWithTimeout<T>(fn: () => T): T {
    const startTime = Date.now();
    try {
      const result = fn();
      const duration = Date.now() - startTime;
      if (duration > 1000) {
        logger.warn('Slow query detected', { duration });
      }
      return result;
    } catch (error) {
      if (Date.now() - startTime > this.queryTimeout) {
        throw new Error('Query timeout');
      }
      throw error;
    }
  }

  getBlock(id: string): Block | null {
    return this.executeWithTimeout(() => {
      const row = this.db
        .prepare('SELECT * FROM blocks WHERE id = ?')
        .get(id) as any;
      // ...
    });
  }
}
```

**优先级**: P2 - 中优先级

---

### 10. 前端状态管理混乱

**位置**: `packages/web/src/hooks/useDatabase.ts`

**问题**:
- 使用内存存储，数据不会持久化
- 多个组件可能创建多个实例，状态不同步
- 没有使用状态管理库（如Zustand，虽然已安装但未使用）

**整改方案**:
```typescript
// 1. 创建Zustand store
// packages/web/src/stores/database.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Block, Page, Link } from '@notemind/shared';

interface DatabaseStore {
  pages: Page[];
  blocks: Block[];
  links: Link[];
  // ... actions
}

export const useDatabaseStore = create<DatabaseStore>()(
  persist(
    (set, get) => ({
      pages: [],
      blocks: [],
      links: [],
      createPage: (page) => {
        const newPage = { ...page, createdAt: new Date(), updatedAt: new Date() };
        set((state) => ({ pages: [...state.pages, newPage] }));
        return newPage;
      },
      // ...
    }),
    {
      name: 'notemind-database',
      // 可选：使用IndexedDB持久化
    }
  )
);

// 2. 替换useDatabase hook
```

**优先级**: P2 - 中优先级

---

## 🟢 架构设计问题

### 11. CRDT实现不完整

**位置**: `packages/database/src/crdt.ts`

**问题**:
- CRDT功能只是框架，没有实际实现
- `applyOperation`方法中的`handleInsert`、`handleUpdate`、`handleDelete`都是空实现
- `getPendingOperations`返回空数组

**整改方案**:
```typescript
// 1. 实现操作日志表
// 在schema.sql中添加
CREATE TABLE IF NOT EXISTS crdt_operations (
  id TEXT PRIMARY KEY,
  operation_id TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL,
  table_name TEXT NOT NULL,
  row_id TEXT NOT NULL,
  data TEXT, -- JSON
  timestamp INTEGER NOT NULL,
  device_id TEXT NOT NULL,
  synced INTEGER DEFAULT 0, -- 0=未同步, 1=已同步
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_crdt_operations_synced 
  ON crdt_operations(synced, timestamp);

// 2. 实现CRDT合并逻辑
applyOperation(operation: CRDTOperation): void {
  // 检查操作是否已存在（幂等性）
  const existing = this.db
    .prepare('SELECT * FROM crdt_operations WHERE operation_id = ?')
    .get(operation.id);
  
  if (existing) {
    return; // 已处理，跳过
  }
  
  // 保存操作到日志
  this.db
    .prepare(`
      INSERT INTO crdt_operations 
      (id, operation_id, type, table_name, row_id, data, timestamp, device_id, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      this.generateId(),
      operation.id,
      operation.type,
      operation.table,
      operation.rowId,
      JSON.stringify(operation.data),
      operation.timestamp,
      operation.deviceId,
      Date.now()
    );
  
  // 应用操作到实际表
  switch (operation.type) {
    case 'insert':
      this.handleInsert(operation);
      break;
    // ...
  }
}

getPendingOperations(since?: number): CRDTOperation[] {
  const query = since
    ? 'SELECT * FROM crdt_operations WHERE synced = 0 AND timestamp > ? ORDER BY timestamp'
    : 'SELECT * FROM crdt_operations WHERE synced = 0 ORDER BY timestamp';
  
  const rows = this.db.prepare(query).all(since || 0) as any[];
  
  return rows.map(row => ({
    id: row.operation_id,
    type: row.type as any,
    table: row.table_name,
    rowId: row.row_id,
    data: row.data ? JSON.parse(row.data) : undefined,
    timestamp: row.timestamp,
    deviceId: row.device_id,
  }));
}
```

**优先级**: P2 - 中优先级

---

### 12. 缺少API版本控制

**位置**: `packages/sync-server/src/index.ts`

**问题**:
- HTTP API没有版本控制
- 未来API变更会导致客户端不兼容

**整改方案**:
```typescript
// 添加版本路由
app.use('/api/v1', apiV1Router);

// 或使用header版本控制
app.use((req, res, next) => {
  const apiVersion = req.headers['api-version'] || 'v1';
  req.apiVersion = apiVersion;
  next();
});
```

**优先级**: P3 - 低优先级

---

### 13. 缺少数据库迁移系统

**位置**: 数据库初始化

**问题**:
- 直接执行schema.sql，没有版本管理
- 无法处理数据库结构升级

**整改方案**:
```typescript
// 1. 创建迁移系统
// packages/database/src/migrations/index.ts
export interface Migration {
  version: number;
  up: (db: Database.Database) => void;
  down: (db: Database.Database) => void;
}

const migrations: Migration[] = [
  {
    version: 1,
    up: (db) => {
      db.exec(/* initial schema */);
    },
    down: (db) => {
      // rollback
    }
  },
  // ...
];

export function migrate(db: Database.Database) {
  const currentVersion = db
    .prepare('PRAGMA user_version')
    .get() as { user_version: number };
  
  migrations
    .filter(m => m.version > currentVersion.user_version)
    .forEach(migration => {
      migration.up(db);
      db.prepare(`PRAGMA user_version = ${migration.version}`).run();
    });
}
```

**优先级**: P2 - 中优先级

---

## 📋 代码质量问题

### 14. TypeScript类型不严格

**问题**:
- 多处使用`any`类型
- 缺少严格的类型检查

**整改方案**:
```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true
  }
}
```

**优先级**: P3 - 低优先级

---

### 15. 缺少单元测试覆盖

**问题**:
- 关键业务逻辑缺少测试
- 安全相关功能没有测试

**整改方案**:
- 为数据库操作添加测试
- 为输入验证添加测试
- 为CRDT同步添加测试

**优先级**: P2 - 中优先级

---

## 🔧 性能优化建议

### 16. 数据库查询优化

**问题**:
- `getAllPages`没有分页
- 缺少查询缓存

**整改方案**:
```typescript
getAllPages(limit?: number, offset?: number): Page[] {
  const query = limit 
    ? 'SELECT * FROM pages ORDER BY updated_at DESC LIMIT ? OFFSET ?'
    : 'SELECT * FROM pages ORDER BY updated_at DESC';
  
  const rows = limit
    ? this.db.prepare(query).all(limit, offset || 0) as any[]
    : this.db.prepare(query).all() as any[];
  // ...
}
```

---

### 17. WebSocket消息批处理

**问题**:
- 每个操作单独发送，效率低

**整改方案**:
```typescript
// 批量发送操作
private operationBuffer: CRDTOperation[] = [];
private flushTimer: NodeJS.Timeout | null = null;

private bufferOperation(operation: CRDTOperation) {
  this.operationBuffer.push(operation);
  
  if (this.operationBuffer.length >= 10) {
    this.flushOperations();
  } else if (!this.flushTimer) {
    this.flushTimer = setTimeout(() => {
      this.flushOperations();
    }, 100); // 100ms批处理窗口
  }
}

private flushOperations() {
  if (this.operationBuffer.length > 0) {
    this.send({
      type: 'sync',
      operations: [...this.operationBuffer]
    });
    this.operationBuffer = [];
  }
  if (this.flushTimer) {
    clearTimeout(this.flushTimer);
    this.flushTimer = null;
  }
}
```

---

## 📝 总结

### 优先级排序

**P0 - 立即修复（1-3周内）**:
1. XSS漏洞修复
2. API密钥安全
3. WebSocket认证

**P1 - 高优先级（1个月内）**:
4. SQL注入防护
5. 输入验证
6. WebSocket消息限制
7. 操作验证加强

**P2 - 中优先级（2-3个月内）**:
8. 错误处理
9. 数据库连接管理
10. 状态管理重构
11. CRDT完整实现
12. 数据库迁移系统
13. 测试覆盖

**P3 - 低优先级（按需）**:
14. TypeScript严格模式
15. API版本控制
16. 性能优化

---

## 🎯 建议的执行计划

### 第一阶段（紧急修复 - 2周）
1. 修复XSS漏洞（使用DOMPurify）
2. 将API密钥移到后端
3. 添加WebSocket基础认证

### 第二阶段（安全加固 - 1个月）
4. 完善输入验证
5. 加强SQL注入防护
6. 添加WebSocket速率限制
7. 完善操作验证

### 第三阶段（架构优化 - 2-3个月）
8. 实现完整的CRDT
9. 重构状态管理
10. 添加数据库迁移
11. 完善错误处理和日志

---

**审查人**: AI Code Reviewer
**建议审查周期**: 每季度一次