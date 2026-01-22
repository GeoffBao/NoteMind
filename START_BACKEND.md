# 启动后端服务器

## 问题
如果看到 `Failed to fetch` 错误，说明后端服务器没有运行。

## 快速启动

### 方法1：使用 npm
```bash
cd packages/sync-server
npm install  # 如果还没安装依赖
npm run dev
```

### 方法2：使用 pnpm（推荐）
```bash
cd packages/sync-server
pnpm install  # 如果还没安装依赖
pnpm dev
```

## 验证
启动成功后，你应该看到：
```
Sync server running on port 3001
WebSocket server ready at ws://localhost:3001
Database initialized
```

## 测试连接
打开浏览器访问：`http://localhost:3001/health`

应该返回：
```json
{"status":"ok","clients":0}
```

## 注意事项
- 后端服务器必须运行在端口 3001
- 前端运行在端口 3000
- 两个服务需要同时运行
