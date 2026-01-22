# 安全漏洞修复清单

## 🔴 紧急修复（本周完成）

### 1. XSS漏洞修复
**文件**: `packages/web/src/components/blocks/BlockItem.tsx`
**工作量**: 2小时
**负责人**: 前端开发

**步骤**:
```bash
# 1. 安装DOMPurify
cd packages/web
pnpm add dompurify
pnpm add -D @types/dompurify

# 2. 修改BlockItem.tsx
# 见 [CODE_REVIEW.md](./CODE_REVIEW.md) 中的整改方案
```

---

### 2. API密钥安全
**文件**: 
- `packages/sync-server/src/routes/ai.ts` (新建)
- `packages/web/src/services/ai.ts` (修改)

**工作量**: 4小时
**负责人**: 全栈开发

**步骤**:
```bash
# 1. 创建后端AI路由
mkdir -p packages/sync-server/src/routes
# 创建ai.ts文件，实现API代理

# 2. 修改前端服务
# 将API调用改为调用后端 /api/ai/chat

# 3. 环境变量迁移
# 从 packages/web/.env.local 移到 packages/sync-server/.env
```

---

### 3. WebSocket认证
**文件**: `packages/sync-server/src/index.ts`
**工作量**: 6小时
**负责人**: 后端开发

**步骤**:
```bash
# 1. 安装JWT库
cd packages/sync-server
pnpm add jsonwebtoken
pnpm add -D @types/jsonwebtoken

# 2. 实现token验证
# 见 [CODE_REVIEW.md](./CODE_REVIEW.md) 中的整改方案

# 3. 添加速率限制
pnpm add express-rate-limit
```

---

## 🟠 高优先级（本月完成）

### 4. SQL注入防护加强
**文件**: `packages/database/src/database.ts`
**工作量**: 3小时
**负责人**: 后端开发

### 5. 输入验证系统
**文件**: `packages/shared/src/utils/validation.ts` (新建)
**工作量**: 8小时
**负责人**: 全栈开发

### 6. WebSocket消息大小限制
**文件**: `packages/sync-server/src/index.ts`
**工作量**: 1小时
**负责人**: 后端开发

### 7. 操作验证加强
**文件**: `packages/sync-server/src/index.ts`
**工作量**: 4小时
**负责人**: 后端开发

---

## 📋 快速检查清单

- [ ] 安装DOMPurify并修复XSS
- [ ] 创建后端AI代理服务
- [ ] 移除前端API密钥引用
- [ ] 实现WebSocket JWT认证
- [ ] 添加WebSocket速率限制
- [ ] 加强SQL字段名验证
- [ ] 创建输入验证工具
- [ ] 添加消息大小限制
- [ ] 完善操作验证逻辑
- [ ] 更新.env.example文件
- [ ] 更新部署文档

---

## 🧪 测试要求

每个修复都需要：
1. 单元测试
2. 安全测试（特别是XSS和注入）
3. 集成测试

---

## 📚 参考文档

详细技术方案见: [CODE_REVIEW.md](./CODE_REVIEW.md)