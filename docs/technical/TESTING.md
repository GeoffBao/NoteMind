# NoteMind 测试指南

## 📋 测试策略

本项目采用多层次的测试策略，确保代码质量和功能稳定性。

### 测试金字塔

```
        /\
       /E2E\        ← E2E 测试（少量，覆盖关键流程）
      /------\
     /Integration\  ← 集成测试（中等，测试模块协作）
    /------------\
   /   Unit Tests  \ ← 单元测试（大量，测试单个函数/组件）
  /----------------\
```

## 🧪 测试类型

### 1. 单元测试 (Unit Tests)

**位置**: `packages/*/src/**/*.test.ts` 或 `*.test.tsx`

**工具**: Vitest

**覆盖范围**:
- 工具函数 (`utils/`, `lib/`)
- 业务逻辑
- 数据转换
- 数据库操作

**运行**:
```bash
# 运行所有单元测试
pnpm test

# 运行特定包的测试
cd packages/web && pnpm test

# 带 UI 界面
pnpm test:ui

# 生成覆盖率报告
pnpm test:coverage
```

### 2. 组件测试 (Component Tests)

**位置**: `packages/web/src/components/**/*.test.tsx`

**工具**: Vitest + React Testing Library

**覆盖范围**:
- React 组件渲染
- 用户交互
- 组件状态
- Props 传递

**示例**:
```typescript
import { render, screen } from '@/test/test-utils';
import { Button } from './button';

test('按钮应该正确渲染', () => {
  render(<Button>点击</Button>);
  expect(screen.getByRole('button')).toBeInTheDocument();
});
```

### 3. 集成测试 (Integration Tests)

**位置**: `packages/*/src/**/*.integration.test.ts`

**工具**: Vitest

**覆盖范围**:
- 数据库操作流程
- WebSocket 通信
- API 集成
- 多模块协作

### 4. E2E 测试 (End-to-End Tests)

**位置**: `e2e/*.spec.ts`

**工具**: Playwright

**覆盖范围**:
- 关键用户流程
- 页面导航
- 表单提交
- 数据同步

**运行**:
```bash
# 运行所有 E2E 测试
pnpm test:e2e

# 带 UI 界面
pnpm test:e2e:ui

# 特定浏览器
pnpm test:e2e --project=chromium
```

## 📝 测试清单

### 功能测试清单

#### 编辑器功能
- [ ] 块编辑器创建和编辑
- [ ] Markdown 编辑器创建和编辑
- [ ] 双模式切换
- [ ] 文本格式化（粗体、斜体等）
- [ ] 块拖拽排序
- [ ] 块引用功能
- [ ] 双向链接 `[[]]`
- [ ] 块引用 `(())`

#### 数据管理
- [ ] 创建块
- [ ] 更新块
- [ ] 删除块
- [ ] 查询块
- [ ] 块关系建立
- [ ] 标签管理
- [ ] 页面管理

#### 同步功能
- [ ] WebSocket 连接
- [ ] 数据推送
- [ ] 数据拉取
- [ ] 冲突解决
- [ ] 离线支持

#### 知识图谱
- [ ] 图谱生成
- [ ] 节点交互
- [ ] 搜索功能
- [ ] 布局算法

#### AI 功能
- [ ] AI 对话
- [ ] 内容总结
- [ ] 标签生成
- [ ] 多模型切换

### 非功能测试清单

#### 性能测试
- [ ] 大量数据加载性能
- [ ] 编辑器响应速度
- [ ] 图谱渲染性能
- [ ] 数据库查询性能

#### 兼容性测试
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] 移动端浏览器

#### 安全测试
- [ ] XSS 防护
- [ ] SQL 注入防护
- [ ] API 密钥安全
- [ ] 数据加密

## 🔧 测试工具配置

### Vitest 配置

每个包都有自己的 `vitest.config.ts`:
- `packages/web/vitest.config.ts` - 前端测试
- `packages/database/vitest.config.ts` - 数据库测试
- `packages/sync-server/vitest.config.ts` - 服务端测试

### Playwright 配置

根目录 `playwright.config.ts` 配置 E2E 测试。

## 📊 覆盖率目标

- **单元测试**: > 80%
- **组件测试**: > 70%
- **集成测试**: > 60%
- **E2E 测试**: 覆盖所有关键流程

## 🚀 CI/CD 集成

测试会在以下情况自动运行:
- Pull Request 创建/更新
- 代码推送到主分支
- 手动触发

## 📖 编写测试的最佳实践

### 1. 测试命名
```typescript
// ✅ 好的命名
describe('Button 组件', () => {
  it('应该在点击时调用 onClick 回调', () => {});
  it('应该在禁用时阻止点击', () => {});
});

// ❌ 不好的命名
describe('Button', () => {
  it('test 1', () => {});
  it('works', () => {});
});
```

### 2. 测试结构 (AAA 模式)
```typescript
it('应该能够创建块', () => {
  // Arrange (准备)
  const block = { id: '1', content: '测试' };
  
  // Act (执行)
  const result = createBlock(block);
  
  // Assert (断言)
  expect(result).toBeDefined();
  expect(result.id).toBe('1');
});
```

### 3. 测试隔离
- 每个测试应该独立运行
- 使用 `beforeEach`/`afterEach` 清理状态
- 避免测试之间的依赖

### 4. Mock 外部依赖
```typescript
import { vi } from 'vitest';

// Mock API 调用
vi.mock('@/services/ai', () => ({
  chatWithAI: vi.fn().mockResolvedValue({ response: 'test' }),
}));
```

## 🐛 调试测试

### Vitest
```bash
# 运行单个测试文件
pnpm test button.test.tsx

# 运行特定测试
pnpm test -t "应该渲染按钮"

# 调试模式
pnpm test --inspect-brk
```

### Playwright
```bash
# 调试模式（会打开浏览器）
pnpm test:e2e:ui

# 运行单个测试
pnpm test:e2e example.spec.ts

# 慢速模式（便于观察）
pnpm test:e2e --slowMo=1000
```

## 📚 参考资源

- [Vitest 文档](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright 文档](https://playwright.dev/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
