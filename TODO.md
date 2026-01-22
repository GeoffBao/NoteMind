# 待办事项清单

## 当前状态
- ✅ 项目已移动到新路径：`/Users/admin/Documents/ClaudeCode/NoteMind`（无空格）
- ✅ pnpm 已安装
- ✅ 依赖已安装
- ✅ better-sqlite3 修复脚本已更新为 ESM 格式
- ✅ database 包已配置为 ESM 模块
- ✅ 修复了 ESM 导入路径（添加 .js 扩展名）
- ✅ 已切换到 Node.js 20 LTS
- ✅ better-sqlite3 已成功编译
- ✅ 后端服务器已在端口 3001 上运行

## 待办事项

### 1. 重新编译 better-sqlite3
```bash
cd /Users/admin/Documents/ClaudeCode/NoteMind

# 方法1：使用 pnpm rebuild
pnpm rebuild better-sqlite3

# 方法2：如果方法1失败，手动编译
cd node_modules/.pnpm/better-sqlite3@9.6.0/node_modules/better-sqlite3
rm -rf build
npx node-gyp configure
npx node-gyp build --release
```

### 2. 验证 better-sqlite3 是否可用
```bash
cd /Users/admin/Documents/ClaudeCode/NoteMind
node -e "try { const db = require('better-sqlite3'); console.log('✓ better-sqlite3 loaded successfully'); } catch(e) { console.log('✗ Error:', e.message); }"
```

### 3. 如果编译仍然失败，使用 Node.js 20 LTS
```bash
# 加载 nvm（如果已安装）
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# 安装并使用 Node.js 20
nvm install 20
nvm use 20

# 重新安装依赖
cd /Users/admin/Documents/ClaudeCode/NoteMind
pnpm install
```

### 4. 启动后端服务器
```bash
cd /Users/admin/Documents/ClaudeCode/NoteMind/packages/sync-server
pnpm dev
```

### 5. 验证服务器是否运行
```bash
# 在另一个终端窗口
curl http://localhost:3001/health
# 应该返回：{"status":"ok","clients":0}
```

### 6. 测试 Journals 模块
- 打开浏览器访问：`http://localhost:3000/journals/daily/2026-01-22`
- 应该能正常加载日记内容，不再显示 "Failed to fetch" 错误

## 注意事项

1. **Node.js 24.7.0 的问题**：
   - better-sqlite3 9.6.0 与 Node.js 24 不兼容
   - Node.js 24 移除了 `v8::CopyablePersistentTraits` 和 `v8::AccessorGetterCallback` 等 API
   - 即使修复了 C++20 配置，better-sqlite3 的源代码也需要更新才能支持 Node.js 24
   - **建议：切换到 Node.js 20 LTS**

2. **如果使用 Node.js 20 LTS**：
   - better-sqlite3 应该能正常编译，无需修改 binding.gyp
   - 这是最稳定的方案
   - better-sqlite3 官方支持 Node.js 20 LTS

3. **检查修复脚本是否存在**：
   ```bash
   ls -la /Users/admin/Documents/ClaudeCode/NoteMind/packages/database/scripts/fix-better-sqlite3.js
   ```
   如果不存在，需要重新创建（参考之前的代码）

## 预期结果

完成后应该能够：
- ✅ better-sqlite3 成功编译并可以导入
- ✅ 后端服务器在端口 3001 上运行
- ✅ 前端可以正常连接到后端
- ✅ Journals 模块可以正常显示内容
