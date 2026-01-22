# 测试快速开始

## 🚀 快速运行测试

### 1. 安装测试依赖

```bash
pnpm install
```

### 2. 运行所有测试

```bash
# 运行所有单元测试
pnpm test

# 运行 E2E 测试
pnpm test:e2e

# 运行所有测试（单元 + E2E）
pnpm test:all
```

### 3. 运行特定包的测试

```bash
# Web 包测试
cd packages/web && pnpm test

# Database 包测试
cd packages/database && pnpm test

# Sync-server 包测试
cd packages/sync-server && pnpm test
```

### 4. 带 UI 的测试

```bash
# Vitest UI
pnpm test:ui

# Playwright UI
pnpm test:e2e:ui
```

### 5. 生成覆盖率报告

```bash
pnpm test:coverage
```

报告会生成在 `packages/*/coverage/` 目录下。

## 📝 编写新测试

### 单元测试示例

```typescript
// packages/web/src/utils/example.test.ts
import { describe, it, expect } from 'vitest';
import { myFunction } from './example';

describe('myFunction', () => {
  it('应该返回正确的结果', () => {
    expect(myFunction('input')).toBe('expected output');
  });
});
```

### 组件测试示例

```typescript
// packages/web/src/components/Example.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/test-utils';
import { Example } from './Example';

describe('Example Component', () => {
  it('应该正确渲染', () => {
    render(<Example />);
    expect(screen.getByText('Example')).toBeInTheDocument();
  });
});
```

### E2E 测试示例

```typescript
// e2e/example.spec.ts
import { test, expect } from '@playwright/test';

test('应该能够完成某个流程', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading')).toBeVisible();
});
```

## 🐛 调试测试

### Vitest 调试

```bash
# 运行单个测试文件
pnpm test example.test.ts

# 运行匹配的测试
pnpm test -t "测试名称"

# Watch 模式
pnpm test:watch
```

### Playwright 调试

```bash
# 打开 UI 模式（推荐）
pnpm test:e2e:ui

# 运行单个测试文件
pnpm test:e2e example.spec.ts

# 调试模式
pnpm test:e2e --debug
```

## 📚 更多信息

详细测试指南请查看 [TESTING.md](./TESTING.md)
人工测试清单请查看 [MANUAL_TESTING.md](./MANUAL_TESTING.md)
