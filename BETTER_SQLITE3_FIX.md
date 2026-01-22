# better-sqlite3 编译问题解决方案

## 问题
Node.js 24.7.0 + better-sqlite3 + 路径包含空格（"Claude Code"）导致编译失败。

## 解决方案（选择其一）

### 方案 1：使用 Node.js 20 LTS（推荐）

```bash
# 安装 nvm（如果还没有）
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# 重新加载 shell 配置
source ~/.zshrc  # 或 ~/.bash_profile

# 安装并使用 Node.js 20
nvm install 20
nvm use 20

# 重新安装依赖
cd /Users/admin/Documents/Claude\ Code/NoteMind
pnpm install

# 启动服务器
cd packages/sync-server
pnpm dev
```

### 方案 2：将项目移动到没有空格的路径

```bash
# 移动到新路径
mv "/Users/admin/Documents/Claude Code/NoteMind" "/Users/admin/Documents/ClaudeCode/NoteMind"

# 重新安装依赖
cd /Users/admin/Documents/ClaudeCode/NoteMind
pnpm install

# 启动服务器
cd packages/sync-server
pnpm dev
```

### 方案 3：使用预编译的二进制文件（如果可用）

等待 better-sqlite3 发布支持 Node.js 24 的预编译版本。

## 当前状态
- ✅ 已修复 binding.gyp 使用 C++20
- ✅ 已创建自动修复脚本（packages/database/scripts/fix-better-sqlite3.js）
- ❌ 编译失败：路径中的空格导致 make 脚本无法正确处理

## 推荐
**使用方案 1（Node.js 20 LTS）**，这是最稳定和可靠的解决方案。
