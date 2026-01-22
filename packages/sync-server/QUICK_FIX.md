# 快速修复：tsx 命令未找到

## 问题
运行 `npm run dev` 时出现 `tsx: command not found` 错误。

## 解决方案

### 方案1：使用 npx（推荐，无需安装）
```bash
npm run dev
```
现在脚本已更新为使用 `npx tsx`，会自动下载并运行。

### 方案2：安装依赖
如果 npx 也失败，手动安装依赖：
```bash
cd packages/sync-server
npm install
```

### 方案3：使用 pnpm（如果已安装）
```bash
cd packages/sync-server
pnpm install
pnpm dev
```

## 当前状态
- ✅ 已更新 `package.json` 脚本使用 `npx tsx`
- ✅ 后台服务已启动（如果 npx 可用）

## 验证
检查服务是否运行：
```bash
curl http://localhost:3001/health
```

应该返回：
```json
{"status":"ok","clients":0}
```
